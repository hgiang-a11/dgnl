"""
Tải Video – máy chủ cho ứng dụng tải video từ link.

Chạy:  python app.py   (hoặc dùng run.bat / run.sh)
Sau đó mở http://127.0.0.1:8000 trên trình duyệt.

Luồng xử lý:
  1. Bấm "Tải": giao diện gửi link -> POST /api/analyze. yt-dlp chỉ đọc thông tin
     (tiêu đề, ảnh bìa, các định dạng video/âm thanh) và lưu vào downloads/<item>/info.json.
     Chưa tải tệp nào.
  2. Giao diện phát xem trước qua /api/items/<id>/preview/<định dạng> (máy chủ chuyển tiếp
     luồng video từ trang gốc) và hiện danh sách tệp để chọn.
  3. Bấm "Tải về": mỗi tệp đã chọn thành một "lượt tải" (POST /api/jobs) dùng lại info.json,
     giao diện hỏi tiến độ qua GET /api/jobs/<id>, xong thì tải tệp qua /download.
"""

from __future__ import annotations

import json
import mimetypes
import os
import re
import shutil
import socket
import subprocess
import threading
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import uuid
import webbrowser
from pathlib import Path

import yt_dlp
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
DOWNLOAD_DIR = Path(os.environ.get("DOWNLOAD_DIR", BASE_DIR / "downloads"))
COOKIE_FILE = BASE_DIR / "cookies.txt"

HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "8000"))
JOB_TTL = int(os.environ.get("JOB_TTL", 2 * 60 * 60))  # giữ tệp 2 giờ rồi tự xóa
MAX_PARALLEL = int(os.environ.get("MAX_PARALLEL", 3))

KINDS = ("video", "video_only", "audio", "thumbnail")
AUDIO_FORMATS = ("mp3", "m4a")

PLATFORM_NAMES = {
    "youtube": "YouTube", "youtubetab": "YouTube", "facebook": "Facebook", "instagram": "Instagram",
    "tiktok": "TikTok", "twitter": "X (Twitter)", "vimeo": "Vimeo", "reddit": "Reddit",
    "dailymotion": "Dailymotion", "soundcloud": "SoundCloud", "twitch": "Twitch",
    "bilibili": "Bilibili", "pinterest": "Pinterest", "threads": "Threads", "linkedin": "LinkedIn",
    "zingmp3": "Zing MP3", "nhaccuatui": "NhacCuaTui",
}

# Các trường của mỗi định dạng gửi cho giao diện (giao diện tự tính danh sách chất lượng và dung lượng).
FORMAT_KEYS = ("format_id", "ext", "protocol", "vcodec", "acodec", "width", "height", "fps",
               "tbr", "abr", "vbr", "filesize", "filesize_approx", "format_note")


# ---------------------------------------------------------------------------
# Công cụ phụ: ffmpeg (ghép hình + tiếng, đổi sang MP3) và Deno (cần cho YouTube)
# ---------------------------------------------------------------------------

def find_ffmpeg() -> str | None:
    """Ưu tiên ffmpeg đã cài trên máy, nếu không có thì dùng bản đi kèm imageio-ffmpeg."""
    if shutil.which("ffmpeg"):
        return None  # yt-dlp tự tìm được
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


def find_js_runtimes() -> dict:
    """YouTube cần một trình chạy JavaScript; bật mọi loại yt-dlp hỗ trợ, kèm Deno cài qua pip."""
    runtimes: dict = {"deno": {}, "node": {}, "bun": {}, "quickjs": {}}
    if not shutil.which("deno"):
        try:
            import deno

            runtimes["deno"] = {"path": deno.find_deno_bin()}
        except Exception:
            pass
    return runtimes


FFMPEG_LOCATION = find_ffmpeg()
HAS_FFMPEG = bool(FFMPEG_LOCATION or shutil.which("ffmpeg"))
JS_RUNTIMES = find_js_runtimes()


# ---------------------------------------------------------------------------
# Tiện ích
# ---------------------------------------------------------------------------

ANSI_RE = re.compile(r"\x1b\[[0-9;]*m")


class FriendlyError(Exception):
    """Lỗi đã có sẵn câu giải thích dễ hiểu."""

    def __init__(self, friendly: str, detail: str = ""):
        super().__init__(detail or friendly)
        self.friendly = friendly


def clean_error(msg: str) -> str:
    msg = ANSI_RE.sub("", str(msg or "")).strip()
    msg = re.sub(r"^ERROR:\s*", "", msg)
    msg = re.sub(r"^\[[^\]]+\]\s*", "", msg)  # bỏ tiền tố [youtube] ...
    msg = re.sub(r"^[\w-]{6,}:\s*", "", msg)  # bỏ mã video ở đầu
    return msg.split("\n")[0][:300]


def friendly_error(raw: str) -> str:
    """Đổi lỗi kỹ thuật của yt-dlp thành câu dễ hiểu."""
    m = raw.lower()
    rules = [
        (("unsupported url",), "Link này chưa được hỗ trợ hoặc trang không chứa video."),
        (("not a bot", "confirm you"), "YouTube đang yêu cầu xác minh bạn không phải máy. Hãy thử lại sau ít phút, "
                                       "hoặc dùng tệp cookies.txt (xem README)."),
        (("private", "login", "log in", "sign in", "cookies", "registered users", "authentication"),
         "Video riêng tư hoặc cần đăng nhập mới xem được. Bạn có thể dùng tệp cookies.txt (xem README)."),
        (("age-restricted", "age restricted", "confirm your age", "inappropriate"),
         "Video giới hạn độ tuổi, cần đăng nhập. Hãy dùng tệp cookies.txt (xem README)."),
        (("unavailable", "removed", "deleted", "does not exist", "no longer available", "404"),
         "Video không tồn tại, đã bị xóa hoặc bị chặn ở khu vực của bạn."),
        (("no video", "no media", "there's no video", "no formats"), "Không tìm thấy video nào trong link này."),
        (("requested format",), "Không có chất lượng phù hợp. Hãy chọn chất lượng khác rồi thử lại."),
        (("geo", "country", "region"), "Video bị chặn ở khu vực của bạn."),
        (("timed out", "getaddrinfo", "unable to download webpage", "connection", "network", "resolve"),
         "Không kết nối được tới trang video. Hãy kiểm tra mạng rồi thử lại."),
        (("ffmpeg",), "Thiếu ffmpeg để xử lý video. Hãy chạy lại bằng run.bat / run.sh để cài tự động."),
    ]
    for keys, text in rules:
        if any(k in m for k in keys):
            return text
    return "Không tải được video. Hãy kiểm tra lại link hoặc thử chất lượng khác."


def safe_filename(name: str, ext: str) -> str:
    name = unicodedata.normalize("NFC", name or "video")
    name = re.sub(r'[\\/:*?"<>|\x00-\x1f]+', " ", name)
    name = re.sub(r"\s+", " ", name).strip(" .") or "video"
    return f"{name[:120].rstrip()}.{ext}"


def content_disposition(kind: str, filename: str) -> str:
    plain = filename.replace("đ", "d").replace("Đ", "D")
    ascii_name = unicodedata.normalize("NFKD", plain).encode("ascii", "ignore").decode()
    ascii_name = re.sub(r'[^A-Za-z0-9 ._()-]+', "", ascii_name).strip() or "video"
    quoted = urllib.parse.quote(filename, safe="")
    return f'{kind}; filename="{ascii_name}"; filename*=UTF-8\'\'{quoted}'


def normalize_url(url: str) -> str:
    url = (url or "").strip()
    match = re.search(r"https?://\S+", url)  # lấy link nếu người dùng dán cả đoạn chữ
    if match:
        url = match.group(0)
    elif not re.match(r"^[a-z][a-z0-9+.-]*://", url, re.I):
        url = "https://" + url
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("http", "https") or "." not in (parsed.hostname or ""):
        raise HTTPException(400, "Link không hợp lệ. Hãy dán link bắt đầu bằng http:// hoặc https://")
    return url


def platform_name(info: dict) -> str:
    key = (info.get("extractor_key") or info.get("extractor") or "").lower().split(":")[0]
    if key in PLATFORM_NAMES:
        return PLATFORM_NAMES[key]
    for k, v in PLATFORM_NAMES.items():
        if key.startswith(k):
            return v
    host = urllib.parse.urlparse(info.get("webpage_url") or "").hostname or ""
    return host.removeprefix("www.") or "Trang web"


def cookie_header(cookies: str | None) -> str | None:
    """Đổi trường "cookies" của yt-dlp (dạng Set-Cookie nối bằng '; ') thành header Cookie."""
    if not cookies:
        return None
    pairs = []
    for part in cookies.split(";"):
        part = part.strip()
        if "=" not in part:
            continue
        key, value = part.split("=", 1)
        if key.strip().lower() in ("domain", "path", "expires", "version", "max-age", "comment"):
            continue
        pairs.append(f"{key.strip()}={value.strip()}")
    return "; ".join(pairs) or None


def probe_media(path: Path) -> dict:
    """Đọc độ phân giải và thời lượng của tệp bằng ffmpeg (không cần ffprobe)."""
    exe = FFMPEG_LOCATION or shutil.which("ffmpeg")
    if not exe:
        return {}
    try:
        out = subprocess.run([exe, "-hide_banner", "-i", str(path)], capture_output=True,
                             text=True, encoding="utf-8", errors="replace", timeout=20).stderr
    except Exception:
        return {}
    result: dict = {}
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", out)
    if m:
        result["duration"] = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
    m = re.search(r"Stream #.*?Video:.*?[\s,](\d{2,5})x(\d{2,5})[\s,\[]", out)
    if m:
        result["width"], result["height"] = int(m[1]), int(m[2])
    return result


class QuietLogger:
    def debug(self, msg):
        pass

    def info(self, msg):
        pass

    def warning(self, msg):
        pass

    def error(self, msg):
        pass


def base_options() -> dict:
    opts = {
        "quiet": True,
        "no_warnings": True,
        "noprogress": True,
        "logger": QuietLogger(),
        "noplaylist": True,
        "playlist_items": "1",
        "socket_timeout": 30,
        "retries": 5,
        "fragment_retries": 10,
        "concurrent_fragment_downloads": 4,
        "overwrites": True,
        "js_runtimes": JS_RUNTIMES,
    }
    if FFMPEG_LOCATION:
        opts["ffmpeg_location"] = FFMPEG_LOCATION
    if COOKIE_FILE.is_file():
        opts["cookiefile"] = str(COOKIE_FILE)
    return opts


# ---------------------------------------------------------------------------
# Bước 1: phân tích link (chưa tải gì)
# ---------------------------------------------------------------------------

class Item:
    def __init__(self, url: str):
        self.id = uuid.uuid4().hex
        self.url = url
        self.dir = DOWNLOAD_DIR / "items" / self.id
        self.info_path = self.dir / "info.json"
        self.info: dict = {}
        self.created = time.time()
        self.lock = threading.Lock()
        self.thumb_path: Path | None = None
        self.thumb_type = "image/jpeg"

    @property
    def title(self) -> str:
        return self.info.get("title") or self.info.get("fulltitle") or "Video"

    def format(self, format_id: str) -> dict | None:
        for f in self.info.get("formats") or [self.info]:
            if str(f.get("format_id")) == format_id:
                return f
        return None

    def summary(self) -> dict:
        info = self.info
        upload = info.get("upload_date") or ""
        return {
            "title": self.title,
            "uploader": info.get("uploader") or info.get("channel") or info.get("creator") or info.get("uploader_id"),
            "duration": info.get("duration"),
            "platform": platform_name(info),
            "webpage_url": info.get("webpage_url") or self.url,
            "view_count": info.get("view_count"),
            "upload_date": f"{upload[6:8]}/{upload[4:6]}/{upload[:4]}" if len(upload) == 8 else None,
            "has_thumbnail": bool(info.get("thumbnail")),
            "width": info.get("width"),
            "height": info.get("height"),
        }

    def thumbnail_info(self) -> dict | None:
        url = self.info.get("thumbnail")
        if not url:
            return None
        thumbs = [t for t in self.info.get("thumbnails") or [] if t.get("url")]
        match = next((t for t in thumbs if t.get("url") == url), thumbs[-1] if thumbs else {})
        return {"width": match.get("width"), "height": match.get("height")}

    def to_dict(self) -> dict:
        formats = [
            {k: f.get(k) for k in FORMAT_KEYS}
            for f in self.info.get("formats") or [self.info]
            if f.get("ext") != "mhtml" and f.get("protocol") != "mhtml"
        ]
        return {
            "id": self.id,
            "url": self.url,
            "info": self.summary(),
            "thumbnail": self.thumbnail_info(),
            "formats": formats,
        }


def analyze(url: str) -> Item:
    item = Item(url)
    with ANALYZE_SLOTS:
        with yt_dlp.YoutubeDL(base_options()) as ydl:
            info = ydl.extract_info(url, download=False)
            if info.get("_type") in ("playlist", "multi_video"):
                entries = [e for e in (info.get("entries") or []) if e]
                if not entries:
                    raise FriendlyError("Không tìm thấy video nào trong link này.", "no video found")
                info = entries[0]
            if info.get("is_live"):
                raise FriendlyError("Không hỗ trợ tải video đang phát trực tiếp. "
                                    "Hãy thử lại khi buổi phát đã kết thúc.", "live")
            info = ydl.sanitize_info(info)
    item.info = info
    item.dir.mkdir(parents=True, exist_ok=True)
    item.info_path.write_text(json.dumps(info, ensure_ascii=False), encoding="utf-8")
    return item


# ---------------------------------------------------------------------------
# Bước 2: tải từng tệp người dùng chọn
# ---------------------------------------------------------------------------

class Cancelled(Exception):
    pass


class Job:
    def __init__(self, item: Item, kind: str, quality: str, audio: str):
        self.id = uuid.uuid4().hex
        self.item = item
        self.kind = kind
        self.quality = quality
        self.audio = audio
        self.dir = DOWNLOAD_DIR / "jobs" / self.id
        self.state = "queued"  # queued | downloading | processing | done | error | cancelled
        self.message = "Đang chờ đến lượt…"
        self.error: str | None = None
        self.error_detail: str | None = None
        self.progress = 0.0
        self.speed: float | None = None
        self.eta: int | None = None
        self.downloaded = 0
        self.total: int | None = None
        self.file: Path | None = None
        self.file_info: dict | None = None
        self.final_path: str | None = None
        self.cancelled = False
        self.created = time.time()
        self._parts: dict[str, list] = {}  # mã định dạng -> [đã tải, tổng]
        self._expected: dict[str, int | None] = {}

    # ----- tiến độ -----
    def on_progress(self, d: dict):
        if self.cancelled:
            raise Cancelled()
        info = d.get("info_dict") or {}
        if not self._expected and info.get("requested_formats"):
            self._expected = {
                str(f.get("format_id") or i): (f.get("filesize") or f.get("filesize_approx"))
                for i, f in enumerate(info["requested_formats"])
            }
        fid = str(info.get("format_id") or d.get("filename") or "0")
        status = d.get("status")
        if self.state == "queued":
            self.state = "downloading"
            self.message = "Đang tải…"
        if status == "downloading":
            done = d.get("downloaded_bytes") or 0
            total = d.get("total_bytes") or d.get("total_bytes_estimate")
            self._parts[fid] = [done, total]
            self.speed = d.get("speed")
            self.eta = d.get("eta")
        elif status == "finished":
            done = d.get("total_bytes") or d.get("downloaded_bytes") or self._parts.get(fid, [0])[0]
            self._parts[fid] = [done, done]
            self.speed = None
            self.eta = None
        self._recompute()

    def _recompute(self):
        keys = list(self._expected) or list(self._parts)
        for k in self._parts:
            if k not in keys:
                keys.append(k)
        downloaded = sum(p[0] or 0 for p in self._parts.values())
        totals = []
        for k in keys:
            part = self._parts.get(k)
            totals.append(part[1] if part and part[1] else self._expected.get(k))
        if totals and all(totals):
            total = sum(totals)
            pct = downloaded / total if total else 0
        else:  # chưa biết dung lượng: chia đều theo từng tệp
            fracs = [(p[0] / p[1]) if p[1] else 0 for p in self._parts.values()]
            pct = sum(fracs) / max(len(keys), 1)
            total = sum(t for t in totals if t) or None
        self.downloaded = downloaded
        self.total = total
        self.progress = max(self.progress, min(pct * 100, 99.0))

    def on_postprocess(self, d: dict):
        if self.cancelled:
            raise Cancelled()
        if d.get("status") != "started":
            return
        pp = d.get("postprocessor") or ""
        if pp in ("MoveFiles", "Metadata"):
            return
        self.state = "processing"
        self.speed = self.eta = None
        self.message = {
            "Merger": "Đang ghép hình ảnh và âm thanh…",
            "ExtractAudio": "Đang chuyển định dạng âm thanh…",
            "CopyStream": "Đang bỏ phần âm thanh…",
            "ThumbnailsConvertor": "Đang chuyển ảnh sang JPG…",
        }.get(pp, "Đang hoàn thiện tệp…")

    def on_finished(self, filename: str):
        self.final_path = filename

    # ----- tùy chọn yt-dlp cho từng loại tệp -----
    def ydl_options(self) -> dict:
        opts = base_options()
        opts.update({
            "outtmpl": "media.%(ext)s",
            "paths": {"home": str(self.dir), "temp": str(self.dir)},
            "progress_hooks": [self.on_progress],
            "postprocessor_hooks": [self.on_postprocess],
            "post_hooks": [self.on_finished],
            "updatetime": False,
        })
        res = f"res:{self.quality}" if self.quality.isdigit() else "res"
        if self.kind == "video":
            # Độ phân giải đã chọn, ưu tiên H.264 + AAC để MP4 mở được ở mọi nơi.
            opts["format_sort"] = [res, "fps", "vcodec:h264", "acodec:aac"]
            if HAS_FFMPEG:
                opts["format"] = "bv*+ba/b"
                opts["merge_output_format"] = "mp4/mkv"
                opts["postprocessors"] = [{"key": "FFmpegVideoRemuxer", "preferedformat": "flv>mp4/ts>mp4"}]
            else:
                opts["format"] = "b/bv*+ba"
        elif self.kind == "video_only":
            # Lấy luồng chỉ có hình; nếu trang không có thì lấy bản có tiếng rồi bỏ tiếng đi.
            opts["format_sort"] = [res, "fps", "vcodec:h264"]
            opts["format"] = "bv/b"
            if HAS_FFMPEG:
                opts["postprocessors"] = [{"key": "FFmpegCopyStream", "when": "post_process"}]
                opts["postprocessor_args"] = {"copystream": ["-an"]}
        elif self.kind == "audio":
            if self.audio == "m4a":
                opts["format"] = "ba[acodec^=mp4a]/ba/b"
                codec, quality = "m4a", "0"
            else:
                opts["format"] = "ba/b"
                codec, quality = "mp3", "192"
            if HAS_FFMPEG:
                opts["postprocessors"] = [
                    {"key": "FFmpegExtractAudio", "preferredcodec": codec, "preferredquality": quality}
                ]
        else:  # thumbnail
            opts["skip_download"] = True
            opts["writethumbnail"] = True
            if HAS_FFMPEG:
                opts["postprocessors"] = [{"key": "FFmpegThumbnailsConvertor", "format": "jpg", "when": "before_dl"}]
        return opts

    # ----- chạy -----
    def run(self):
        with SLOTS:
            if self.cancelled:
                return
            try:
                self._run()
            except Exception as exc:  # noqa: BLE001
                if self.cancelled or isinstance(exc, Cancelled) or isinstance(
                        getattr(exc, "exc_info", [None, None])[1], Cancelled):
                    self.state = "cancelled"
                    self.message = "Đã hủy"
                    shutil.rmtree(self.dir, ignore_errors=True)
                    return
                raw = clean_error(getattr(exc, "msg", None) or str(exc))
                self.error = getattr(exc, "friendly", None) or friendly_error(raw)
                self.error_detail = raw
                self.state = "error"
                self.message = self.error
                print(f"[lỗi] {self.item.url} ({self.kind})\n        {raw}")

    def _run(self):
        self.dir.mkdir(parents=True, exist_ok=True)
        self.state = "downloading"
        self.message = "Đang tải…"
        with yt_dlp.YoutubeDL(self.ydl_options()) as ydl:
            # Dùng lại thông tin đã phân tích, không phải đọc lại trang video.
            ydl.download_with_info_file(str(self.item.info_path))
        if self.cancelled:
            raise Cancelled()
        self._locate_file()
        self.progress = 100.0
        self.state = "done"
        self.message = "Hoàn tất"

    def _locate_file(self):
        path = Path(self.final_path) if self.final_path and Path(self.final_path).is_file() else None
        if not path:
            skip = (".part", ".ytdl", ".json", ".temp")
            files = [p for p in self.dir.iterdir() if p.is_file() and not p.name.endswith(skip)]
            if self.kind == "thumbnail":
                files = [p for p in files if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
            if not files:
                raise FriendlyError("Không tạo được tệp. Hãy thử lại hoặc chọn loại tệp khác.",
                                    "no media file produced")
            path = max(files, key=lambda p: p.stat().st_size)
        ext = path.suffix.lstrip(".").lower() or "mp4"
        if self.kind != "thumbnail" and ext in ("jpg", "jpeg", "png", "webp", "gif", "html", "htm", "txt"):
            raise FriendlyError("Link này là ảnh hoặc trang thường, không chứa video.", f"not a video file (.{ext})")
        is_image = self.kind == "thumbnail"
        is_audio = self.kind == "audio" or ext in ("mp3", "m4a", "opus", "ogg", "wav", "aac", "flac")
        width = height = None
        if not is_audio and not is_image:
            probed = probe_media(path)
            width, height = probed.get("width"), probed.get("height")
        suffix = {"video_only": " (không tiếng)", "thumbnail": " (ảnh bìa)"}.get(self.kind, "")
        size = path.stat().st_size
        self.file = path
        self.downloaded = size
        self.total = size
        self.file_info = {
            "ext": ext,
            "size": size,
            "kind": self.kind,
            "is_audio": is_audio,
            "is_image": is_image,
            "width": width,
            "height": height,
            "mime": mimetypes.guess_type(path.name)[0] or ("audio/mpeg" if is_audio else "video/mp4"),
            "filename": safe_filename(self.item.title + suffix, ext),
        }

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "item": self.item.id,
            "kind": self.kind,
            "quality": self.quality,
            "audio": self.audio,
            "state": self.state,
            "message": self.message,
            "progress": round(self.progress, 1),
            "speed": self.speed,
            "eta": self.eta,
            "downloaded": self.downloaded,
            "total": self.total,
            "file": self.file_info,
            "error": self.error,
            "error_detail": self.error_detail,
        }


ITEMS: dict[str, Item] = {}
JOBS: dict[str, Job] = {}
STORE_LOCK = threading.Lock()
SLOTS = threading.BoundedSemaphore(MAX_PARALLEL)
ANALYZE_SLOTS = threading.BoundedSemaphore(MAX_PARALLEL)


def get_item(item_id: str) -> Item:
    item = ITEMS.get(item_id)
    if not item:
        raise HTTPException(404, "Thông tin video đã hết hạn. Hãy bấm Tải lại.")
    return item


def get_job(job_id: str) -> Job:
    job = JOBS.get(job_id)
    if not job:
        raise HTTPException(404, "Không tìm thấy lượt tải này (có thể đã hết hạn).")
    return job


def cleanup_loop():
    while True:
        time.sleep(300)
        now = time.time()
        with STORE_LOCK:
            old_jobs = [j for j in JOBS.values() if now - j.created > JOB_TTL]
            for j in old_jobs:
                j.cancelled = True
                JOBS.pop(j.id, None)
            old_items = [i for i in ITEMS.values() if now - i.created > JOB_TTL]
            for i in old_items:
                ITEMS.pop(i.id, None)
        for x in [*old_jobs, *old_items]:
            shutil.rmtree(x.dir, ignore_errors=True)


# ---------------------------------------------------------------------------
# Giao diện lập trình (API)
# ---------------------------------------------------------------------------

app = FastAPI(title="Tải Video", docs_url="/api/docs", redoc_url=None)


class AnalyzeRequest(BaseModel):
    url: str


class JobRequest(BaseModel):
    item: str
    kind: str = "video"
    quality: str = "best"
    audio: str = "mp3"


@app.get("/api/health")
def health():
    return {
        "ok": True,
        "yt_dlp": yt_dlp.version.__version__,
        "ffmpeg": HAS_FFMPEG,
        "cookies": COOKIE_FILE.is_file(),
    }


@app.post("/api/analyze")
def analyze_url(req: AnalyzeRequest):
    url = normalize_url(req.url)
    try:
        item = analyze(url)
    except Exception as exc:  # noqa: BLE001
        raw = clean_error(getattr(exc, "msg", None) or str(exc))
        friendly = getattr(exc, "friendly", None) or friendly_error(raw)
        print(f"[lỗi] {url}\n        {raw}")
        return JSONResponse({"detail": friendly, "error_detail": raw}, status_code=422)
    with STORE_LOCK:
        ITEMS[item.id] = item
    return item.to_dict()


@app.get("/api/items/{item_id}/thumbnail")
def item_thumbnail(item_id: str):
    """Tải ảnh bìa qua máy chủ, vì nhiều trang (Instagram, Facebook) chặn nhúng ảnh trực tiếp."""
    item = get_item(item_id)
    with item.lock:
        if not item.thumb_path:
            url = item.info.get("thumbnail")
            if not url:
                raise HTTPException(404, "Không có ảnh bìa.")
            headers = {"User-Agent": (item.info.get("http_headers") or {}).get("User-Agent") or "Mozilla/5.0",
                       "Accept": "image/avif,image/webp,image/*,*/*;q=0.8"}
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=15) as resp:
                    data = resp.read(8 * 1024 * 1024)
                    ctype = resp.headers.get_content_type()
            except Exception:
                raise HTTPException(502, "Không tải được ảnh bìa.")
            path = item.dir / "thumb"
            path.write_bytes(data)
            item.thumb_path = path
            item.thumb_type = ctype if ctype.startswith("image/") else "image/jpeg"
    return FileResponse(item.thumb_path, media_type=item.thumb_type,
                        headers={"Cache-Control": "private, max-age=3600"})


@app.get("/api/items/{item_id}/preview/{format_id}")
def item_preview(item_id: str, format_id: str, request: Request):
    """Phát xem trước: chuyển tiếp luồng video từ trang gốc (hỗ trợ tua) mà không lưu tệp."""
    item = get_item(item_id)
    fmt = item.format(format_id)
    if not fmt or not fmt.get("url") or fmt.get("protocol") not in ("http", "https"):
        raise HTTPException(404, "Không xem trước được định dạng này.")
    headers = {k: v for k, v in (fmt.get("http_headers") or {}).items() if k.lower() != "cookie"}
    headers["Accept-Encoding"] = "identity"
    cookie = cookie_header(fmt.get("cookies") or item.info.get("cookies"))
    if cookie:
        headers["Cookie"] = cookie
    if request.headers.get("range"):
        headers["Range"] = request.headers["range"]
    try:
        resp = urllib.request.urlopen(urllib.request.Request(fmt["url"], headers=headers), timeout=20)
    except urllib.error.HTTPError as e:
        if e.code == 416:
            return Response(status_code=416)
        raise HTTPException(502, "Trang gốc từ chối phát xem trước.")
    except Exception:
        raise HTTPException(502, "Không kết nối được tới trang gốc.")

    ctype = resp.headers.get_content_type()
    if not ctype.startswith(("video/", "audio/")):
        ctype = {"webm": "video/webm", "mp4": "video/mp4", "m4a": "audio/mp4"}.get(fmt.get("ext"), "video/mp4")
    out_headers = {"Cache-Control": "no-store"}
    for h in ("Content-Length", "Content-Range", "Accept-Ranges"):
        if resp.headers.get(h):
            out_headers[h] = resp.headers[h]

    def stream():
        try:
            while True:
                chunk = resp.read(64 * 1024)
                if not chunk:
                    break
                yield chunk
        finally:
            resp.close()

    return StreamingResponse(stream(), status_code=resp.status, media_type=ctype, headers=out_headers)


@app.post("/api/jobs")
def create_job(req: JobRequest):
    item = get_item(req.item)
    if req.kind not in KINDS:
        raise HTTPException(400, "Loại tệp không hợp lệ.")
    if req.kind == "thumbnail" and not item.info.get("thumbnail"):
        raise HTTPException(400, "Video này không có ảnh bìa.")
    quality = req.quality if req.quality.isdigit() else "best"
    audio = req.audio if req.audio in AUDIO_FORMATS else "mp3"
    job = Job(item, req.kind, quality, audio)
    with STORE_LOCK:
        JOBS[job.id] = job
    threading.Thread(target=job.run, daemon=True, name=f"job-{job.id[:8]}").start()
    return job.to_dict()


@app.get("/api/jobs/{job_id}")
def job_status(job_id: str):
    return get_job(job_id).to_dict()


@app.delete("/api/jobs/{job_id}")
def cancel_job(job_id: str):
    job = get_job(job_id)
    job.cancelled = True
    if job.state in ("done", "error", "queued"):
        with STORE_LOCK:
            JOBS.pop(job.id, None)
        shutil.rmtree(job.dir, ignore_errors=True)
    return {"ok": True}


def _ready_file(job_id: str) -> Job:
    job = get_job(job_id)
    if job.state != "done" or not job.file or not job.file.is_file():
        raise HTTPException(409, "Tệp chưa sẵn sàng.")
    return job


@app.get("/api/jobs/{job_id}/media")
def job_media(job_id: str):
    """Phát tệp đã tải (hỗ trợ tua nhờ Range request)."""
    job = _ready_file(job_id)
    fi = job.file_info
    return FileResponse(job.file, media_type=fi["mime"],
                        headers={"Content-Disposition": content_disposition("inline", fi["filename"]),
                                 "Cache-Control": "private, max-age=3600"})


@app.get("/api/jobs/{job_id}/download")
def job_download(job_id: str):
    job = _ready_file(job_id)
    fi = job.file_info
    return FileResponse(job.file, media_type="application/octet-stream",
                        headers={"Content-Disposition": content_disposition("attachment", fi["filename"])})


app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")


# ---------------------------------------------------------------------------
# Khởi động
# ---------------------------------------------------------------------------

def free_port(host: str, start: int) -> int:
    for port in range(start, start + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind((host, port))
                return port
            except OSError:
                continue
    return start


def main():
    import uvicorn

    shutil.rmtree(DOWNLOAD_DIR, ignore_errors=True)
    DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)
    threading.Thread(target=cleanup_loop, daemon=True).start()

    port = free_port(HOST, PORT)
    shown_host = "127.0.0.1" if HOST in ("0.0.0.0", "::") else HOST
    url = f"http://{shown_host}:{port}"
    print("=" * 56)
    print("  TẢI VIDEO đang chạy tại:", url)
    print("  yt-dlp", yt_dlp.version.__version__, "| ffmpeg:", "có" if HAS_FFMPEG else "KHÔNG")
    print("  Đóng cửa sổ này (hoặc bấm Ctrl+C) để tắt ứng dụng.")
    print("=" * 56)
    if not os.environ.get("NO_BROWSER"):
        threading.Timer(1.2, lambda: webbrowser.open(url)).start()
    uvicorn.run(app, host=HOST, port=port, log_level="warning")


if __name__ == "__main__":
    main()
