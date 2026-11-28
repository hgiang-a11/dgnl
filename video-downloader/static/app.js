/* Tải Video – mã giao diện (dùng chung cho bản máy tính và ứng dụng Android) */
(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const els = {
    form: $("#form"), url: $("#url"), submit: $("#submitBtn"), paste: $("#pasteBtn"), clear: $("#clearBtn"),
    detected: $("#detected"), hint: $("#formHint"), result: $("#result"),
    stage: $("#stage"), stageBg: $("#stageBg"), stageMsg: $("#stageMsg"), stageSub: $("#stageSub"),
    stageTag: $("#stageTag"), player: $("#player"),
    badge: $("#platformBadge"), meta: $("#metaText"), title: $("#title"), uploader: $("#uploader"),
    errorBox: $("#errorBox"), errorText: $("#errorText"), errorDetails: $("#errorDetails"), errorDetail: $("#errorDetail"),
    picker: $("#picker"), opts: $("#opts"),
    download: $("#downloadBtn"), selText: $("#selText"),
    retry: $("#retryBtn"), copy: $("#copyBtn"), again: $("#newBtn"),
    theme: $("#themeBtn"), toast: $("#toast"), engine: $("#engine"),
  };

  // Khi chạy trong ứng dụng Android, phần mã gốc (Kotlin) cung cấp window.TaiVideoApp.
  const NATIVE = window.TaiVideoApp || null;
  const IS_APP = !!NATIVE;
  if (IS_APP) document.documentElement.classList.add("is-app");

  /* ---------- Nhận diện nền tảng từ link ---------- */
  const PLATFORMS = [
    { re: /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/, name: "YouTube", icon: "p-youtube" },
    { re: /(^|\.)(facebook\.com|fb\.watch|fb\.com)$/, name: "Facebook", icon: "p-facebook" },
    { re: /(^|\.)instagram\.com$/, name: "Instagram", icon: "p-instagram" },
    { re: /(^|\.)tiktok\.com$/, name: "TikTok", icon: "p-tiktok" },
    { re: /(^|\.)(x\.com|twitter\.com)$/, name: "X (Twitter)", icon: "p-x" },
    { re: /(^|\.)vimeo\.com$/, name: "Vimeo", icon: "p-vimeo" },
    { re: /(^|\.)(reddit\.com|redd\.it)$/, name: "Reddit", icon: "p-reddit" },
    { re: /(^|\.)twitch\.tv$/, name: "Twitch", icon: "p-twitch" },
    { re: /(^|\.)soundcloud\.com$/, name: "SoundCloud", icon: "p-soundcloud" },
    { re: /(^|\.)(dailymotion\.com|dai\.ly)$/, name: "Dailymotion", icon: "p-dailymotion" },
  ];

  function extractUrl(text) {
    text = (text || "").trim();
    const m = text.match(/https?:\/\/\S+/i);
    return m ? m[0] : text;
  }

  function hostOf(text) {
    let u = extractUrl(text);
    if (!u) return "";
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(u)) u = "https://" + u;
    try { return new URL(u).hostname.toLowerCase(); } catch { return ""; }
  }

  function detectPlatform(text) {
    const host = hostOf(text);
    if (!host) return null;
    const p = PLATFORMS.find((x) => x.re.test(host));
    return p || (host.includes(".") ? { name: host.replace(/^www\./, ""), icon: "i-globe", generic: true } : null);
  }

  let lastIcon = "";
  function updateDetected() {
    const value = els.url.value;
    els.clear.hidden = !value;
    const p = detectPlatform(value);
    const icon = p ? p.icon : "i-link";
    if (icon !== lastIcon) {
      els.detected.innerHTML = `<svg><use href="#${icon}"/></svg>`;
      els.detected.title = p ? p.name : "Nền tảng";
      if (p && !p.generic) {
        els.detected.classList.remove("pop");
        void els.detected.offsetWidth;
        els.detected.classList.add("pop");
      }
      lastIcon = icon;
    }
    if (els.hint.classList.contains("error")) setHint();
  }

  function setHint(text, isError) {
    els.hint.classList.toggle("error", !!isError);
    els.hint.innerHTML = text || 'Mẹo: nhấn <kbd>Ctrl</kbd> + <kbd>V</kbd> để dán, rồi <kbd>Enter</kbd> để tải.';
    els.hint.style.display = isError ? "block" : "";
  }

  /* ---------- Định dạng số ---------- */
  function fmtBytes(n) {
    if (!n && n !== 0) return "";
    const u = ["B", "KB", "MB", "GB", "TB"];
    let i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return `${n.toFixed(n < 10 && i > 0 ? 1 : 0)} ${u[i]}`;
  }
  function fmtDuration(s) {
    if (!s && s !== 0) return "";
    s = Math.round(s);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const pad = (x) => String(x).padStart(2, "0");
    return h ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
  }
  function fmtEta(s) {
    if (s == null || !isFinite(s)) return "";
    s = Math.max(0, Math.round(s));
    if (s < 60) return `còn ${s} giây`;
    const m = Math.floor(s / 60);
    if (m < 60) return `còn ${m} phút`;
    return `còn ${Math.floor(m / 60)} giờ ${m % 60} phút`;
  }
  function fmtCount(n) {
    if (n == null) return "";
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(".0", "") + " tỷ";
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".0", "") + " triệu";
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(".0", "") + " nghìn";
    return String(n);
  }
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Thông báo nhỏ ---------- */
  let toastTimer;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2800);
  }

  /* ---------- Gọi máy chủ ---------- */
  async function api(path, opts = {}) {
    let res;
    try {
      res = await fetch(path, { headers: { "Content-Type": "application/json" }, ...opts });
    } catch {
      throw new Error(IS_APP
        ? "Ứng dụng vừa bị hệ thống tạm dừng. Hãy đóng hẳn ứng dụng rồi mở lại."
        : "Không kết nối được tới ứng dụng. Hãy chắc chắn cửa sổ chạy run.bat / run.sh vẫn đang mở.");
    }
    let data = null;
    try { data = await res.json(); } catch { /* bỏ qua */ }
    if (!res.ok) {
      const d = data && data.detail;
      const err = new Error(typeof d === "string" ? d : "Máy chủ gặp lỗi, hãy thử lại.");
      err.detail = data && data.error_detail;
      throw err;
    }
    return data;
  }

  /* ---------- Đọc danh sách định dạng (video / âm thanh) do yt-dlp tìm được ---------- */
  const AUDIO_EXT = new Set(["m4a", "mp3", "opus", "ogg", "oga", "wav", "aac", "flac", "weba", "mka"]);
  const known = (v) => v != null && v !== "none";
  function hasV(f) {
    if (f.vcodec === "none") return false;
    if (known(f.vcodec) || f.height || f.width) return true;
    if (known(f.acodec)) return false; // chỉ biết mã âm thanh, không có kích thước: tệp âm thanh
    return !AUDIO_EXT.has(f.ext);
  }
  const hasA = (f) => f.acodec !== "none"; // không rõ thì coi như có tiếng
  const pOf = (f) => (f.width && f.height ? Math.min(f.width, f.height) : f.height || null);
  const isH264 = (f) => /^(avc|h264)/i.test(f.vcodec || "");
  const isAac = (f) => /^(mp4a|aac)/i.test(f.acodec || "");
  const rankVideo = (a, b) => (b.fps || 0) - (a.fps || 0) || isH264(b) - isH264(a) || (b.tbr || 0) - (a.tbr || 0);
  function sizeOf(f, dur) {
    if (!f) return null;
    const s = f.filesize || f.filesize_approx;
    if (s) return s;
    const br = f.tbr || (f.vbr || 0) + (f.abr || 0);
    return br && dur ? br * 125 * dur : null; // kbit/s -> byte
  }
  function bestAudio(fmts) {
    return fmts.filter((f) => !hasV(f) && hasA(f))
      .sort((a, b) => isAac(b) - isAac(a) || (b.abr || b.tbr || 0) - (a.abr || a.tbr || 0))[0] || null;
  }
  const pLabel = (p) => (p >= 2160 ? "2160p (4K)" : p >= 1440 ? "1440p (2K)" : `${p}p`);

  /** Tạo các lựa chọn: video có tiếng, video không tiếng, âm thanh, ảnh bìa. */
  function buildOptions(it) {
    const fmts = it.formats || [];
    const dur = it.info.duration;
    const vids = fmts.filter(hasV);
    const audioBest = bestAudio(fmts);
    const heights = [...new Set(vids.map(pOf).filter(Boolean))].sort((a, b) => b - a);
    let video = null, videoOnly = null, def = "best";

    if (vids.length && heights.length) {
      def = String(heights.find((p) => p <= 1080) || heights[heights.length - 1]);
      video = heights.map((p) => {
        const best = vids.filter((f) => pOf(f) === p).sort(rankVideo)[0];
        let size = sizeOf(best, dur);
        if (size && !hasA(best)) size = audioBest ? (sizeOf(audioBest, dur) == null ? null : size + sizeOf(audioBest, dur)) : size;
        return { value: String(p), label: pLabel(p), size, ext: "MP4" };
      });
      videoOnly = heights.map((p) => {
        const at = vids.filter((f) => pOf(f) === p).sort(rankVideo);
        const best = at.find((f) => !hasA(f)) || at[0];
        return { value: String(p), label: pLabel(p), size: sizeOf(best, dur), ext: best.ext === "webm" ? "WEBM" : "MP4" };
      });
    } else if (vids.length) {
      const best = vids.slice().sort(rankVideo)[0];
      video = [{ value: "best", label: "Gốc", size: sizeOf(best, dur), ext: "MP4" }];
      videoOnly = [{ value: "best", label: "Gốc", size: sizeOf(best, dur), ext: "MP4" }];
    }
    const audio = fmts.some(hasA) ? [
      { value: "mp3", label: "MP3", size: dur ? dur * 24000 : null, ext: "MP3" },
      { value: "m4a", label: "M4A", size: sizeOf(audioBest, dur), ext: "M4A" },
    ] : null;
    const thumbnail = it.info.has_thumbnail ? { width: it.thumbnail && it.thumbnail.width, height: it.thumbnail && it.thumbnail.height } : null;
    return { video, videoOnly, audio, thumbnail, def };
  }

  /** Chọn định dạng để xem trước: luồng http có cả hình và tiếng, khoảng 720p trở xuống. */
  function pickPreview(it) {
    const fmts = it.formats || [];
    const http = (f) => f.protocol === "http" || f.protocol === "https";
    const order = (list) => list.slice().sort((a, b) => {
      const pa = pOf(a) || 480, pb = pOf(b) || 480;
      const ua = pa <= 720, ub = pb <= 720;
      if (ua !== ub) return ub - ua;
      if (pa !== pb) return ua ? pb - pa : pa - pb;
      return (b.ext === "mp4") - (a.ext === "mp4");
    });
    const vids = fmts.filter((f) => http(f) && hasV(f) && !["flv", "3gp", "f4v"].includes(f.ext));
    const withAudio = order(vids.filter(hasA));
    if (withAudio.length) return { format: withAudio[0] };
    if (vids.length) return { format: order(vids)[0], silent: true };
    const auds = fmts.filter((f) => http(f) && !hasV(f) && hasA(f)).sort((a, b) => (b.abr || 0) - (a.abr || 0));
    if (auds.length) return { format: auds[0], audioOnly: true };
    return null;
  }

  /* ---------- Trạng thái ---------- */
  let item = null;          // thông tin video đã phân tích
  let analyzeSeq = 0;       // để bỏ qua kết quả cũ nếu người dùng dán link mới
  let rows = [];            // các dòng lựa chọn tệp
  let previewOk = false;
  const activeJobs = new Map(); // mã lượt tải -> dòng
  let pollTimer = null;
  let slowTimer = null;

  function setBusy(busy) {
    els.submit.disabled = busy;
    els.submit.classList.toggle("loading", busy);
    els.submit.querySelector(".btn-label").textContent = busy ? "Đang tải" : "Tải";
  }

  function setTag(text) {
    els.stageTag.textContent = text || "";
    els.stageTag.hidden = !text;
  }

  function cancelActiveJobs() {
    for (const id of activeJobs.keys()) api(`/api/jobs/${id}`, { method: "DELETE" }).catch(() => {});
    activeJobs.clear();
    clearTimeout(pollTimer);
    pollTimer = null;
  }

  function resetResult() {
    cancelActiveJobs();
    item = null;
    rows = [];
    previewOk = false;
    clearTimeout(slowTimer);
    els.stage.className = "stage";
    els.stageBg.classList.remove("on");
    els.stageBg.style.backgroundImage = "";
    els.player.innerHTML = "";
    setTag("");
    els.stageMsg.textContent = "Đang tải thông tin video…";
    els.stageSub.textContent = "Lấy ảnh bìa, video và âm thanh";
    els.badge.innerHTML = `<svg><use href="#i-globe"/></svg><span>Đang nhận diện…</span>`;
    els.meta.textContent = "";
    els.title.innerHTML = '<span class="skeleton" style="width:72%"></span>';
    els.uploader.innerHTML = '<span class="skeleton" style="width:34%"></span>';
    els.uploader.hidden = false;
    els.errorBox.hidden = true;
    els.picker.hidden = true;
    els.opts.innerHTML = "";
    els.download.hidden = true;
    els.retry.hidden = true;
    els.copy.hidden = true;
    els.again.hidden = true;
  }

  /* ---------- Bước 1: bấm "Tải" -> chỉ đọc thông tin, xem trước ---------- */
  async function start(e) {
    if (e) e.preventDefault();
    const url = extractUrl(els.url.value);
    if (!url) {
      els.form.classList.remove("shake"); void els.form.offsetWidth; els.form.classList.add("shake");
      setHint("Hãy dán link video vào ô trên trước nhé.", true);
      els.url.focus();
      return;
    }
    if (!hostOf(url).includes(".")) {
      setHint("Link chưa đúng. Hãy sao chép lại link từ nút Chia sẻ của video.", true);
      return;
    }
    els.url.value = url;
    updateDetected();
    setHint();

    const seq = ++analyzeSeq;
    resetResult();
    els.result.hidden = false;
    setBusy(true);
    requestAnimationFrame(() => els.result.scrollIntoView({ behavior: "smooth", block: "start" }));
    slowTimer = setTimeout(() => {
      if (seq === analyzeSeq) els.stageSub.textContent = "Video dài hoặc lần đầu mở có thể mất thêm vài giây…";
    }, 6000);

    try {
      const it = await api("/api/analyze", { method: "POST", body: JSON.stringify({ url }) });
      if (seq !== analyzeSeq) return;
      item = it;
      renderItem(it);
    } catch (err) {
      if (seq !== analyzeSeq) return;
      renderError(err.message, err.detail, url);
    } finally {
      if (seq === analyzeSeq) { setBusy(false); clearTimeout(slowTimer); }
    }
  }

  const thumbUrl = (it) => `/api/items/${it.id}/thumbnail`;

  function renderItem(it) {
    const info = it.info;
    const p = PLATFORMS.find((x) => x.name === info.platform);
    els.badge.innerHTML = `<svg><use href="#${p ? p.icon : "i-globe"}"/></svg><span>${esc(info.platform)}</span>`;
    els.title.textContent = info.title || "Video";
    els.title.title = info.title || "";
    const by = [info.uploader, info.upload_date].filter(Boolean).join(" · ");
    els.uploader.textContent = by;
    els.uploader.hidden = !by;
    const meta = [];
    if (info.duration) meta.push(fmtDuration(info.duration));
    if (info.view_count) meta.push(`${fmtCount(info.view_count)} lượt xem`);
    els.meta.textContent = meta.join(" · ");

    if (info.has_thumbnail) {
      const img = new Image();
      img.onload = () => {
        if (item !== it) return;
        els.stageBg.style.backgroundImage = `url("${thumbUrl(it)}")`;
        els.stageBg.classList.add("on");
        els.stage.classList.add("has-bg");
      };
      img.src = thumbUrl(it);
    }
    renderPreview(it);
    renderOptions(it);
    els.picker.hidden = false;
    els.download.hidden = false;
    els.copy.hidden = false;
    els.again.hidden = false;
  }

  function showStill(it, message) {
    previewOk = false;
    els.player.innerHTML = it.info.has_thumbnail
      ? `<img class="stage-still" src="${thumbUrl(it)}" alt="">`
      : `<div class="audio-player"><div class="audio-cover"><svg><use href="#i-film"/></svg></div></div>`;
    setTag(message);
  }

  function renderPreview(it) {
    const pv = pickPreview(it);
    const poster = it.info.has_thumbnail ? thumbUrl(it) : "";
    els.stage.classList.add("ready");
    if (!pv) {
      showStill(it, "Không xem trước được video này – bạn vẫn tải về được");
      return;
    }
    const src = `/api/items/${it.id}/preview/${encodeURIComponent(pv.format.format_id)}`;
    previewOk = true;
    if (pv.audioOnly) {
      els.player.innerHTML = `
        <div class="audio-player">
          ${poster ? `<img class="audio-cover" src="${poster}" alt="">` : `<div class="audio-cover"><svg><use href="#i-music"/></svg></div>`}
          <audio controls preload="metadata" src="${src}"></audio>
        </div>`;
      setTag("Chỉ có âm thanh");
      return;
    }
    els.player.innerHTML = `<video controls playsinline preload="metadata" ${poster ? `poster="${poster}"` : ""} src="${src}"></video>`;
    els.player.querySelector("video").addEventListener("error", () => {
      if (item === it) showStill(it, "Không xem trước được video này – bạn vẫn tải về được");
    }, { once: true });
    setTag(pv.silent ? "Xem trước không có tiếng" : "");
  }

  function renderError(message, detail, url) {
    els.stage.classList.add("error");
    els.stageMsg.textContent = "Không tải được video";
    els.stageSub.textContent = "";
    els.errorText.textContent = message || "Đã có lỗi xảy ra.";
    els.errorDetail.textContent = detail || "";
    els.errorDetails.hidden = !detail;
    els.errorBox.hidden = false;
    els.title.textContent = "Không đọc được video";
    els.uploader.textContent = url || "";
    els.badge.innerHTML = `<svg><use href="#i-alert"/></svg><span>Lỗi</span>`;
    els.retry.hidden = false;
    els.again.hidden = false;
  }

  /* ---------- Bước 2: chọn tệp ---------- */
  const KIND_INFO = {
    video: { icon: "i-film", name: "Video có tiếng" },
    video_only: { icon: "i-film-mute", name: "Video không tiếng" },
    audio: { icon: "i-music", name: "Chỉ âm thanh" },
    thumbnail: { icon: "i-image", name: "Ảnh bìa" },
  };

  function renderOptions(it) {
    const o = buildOptions(it);
    els.opts.innerHTML = "";
    rows = [];
    if (o.video) addRow("video", o.video, o.def, true);
    if (o.videoOnly) addRow("video_only", o.videoOnly, o.def, false);
    if (o.audio) addRow("audio", o.audio, "mp3", !o.video);
    if (o.thumbnail) {
      const dims = o.thumbnail.width && o.thumbnail.height ? ` · ${o.thumbnail.width}×${o.thumbnail.height}` : "";
      addRow("thumbnail", null, null, false, `JPG${dims}`);
    }
    updateSelection();
  }

  function addRow(kind, choices, def, checked, fixedSub) {
    const k = KIND_INFO[kind];
    const el = document.createElement("div");
    el.className = "opt";
    el.dataset.kind = kind;
    const select = choices ? `
      <div class="opt-side">
        <label class="select"><span class="sr-only">Chọn chất lượng</span>
          <select class="opt-q">${choices.map((c) => `<option value="${esc(c.value)}">${esc(c.label)}${c.size ? " · " + fmtBytes(c.size) : ""}</option>`).join("")}</select>
          <svg class="select-chev"><use href="#i-chev"/></svg>
        </label>
      </div>` : "";
    el.innerHTML = `
      <div class="opt-row">
        <label class="opt-head">
          <input type="checkbox" class="opt-check">
          <span class="opt-box"><svg><use href="#i-check"/></svg></span>
          <span class="opt-ico"><svg><use href="#${k.icon}"/></svg></span>
          <span class="opt-main"><span class="opt-name">${k.name}</span><span class="opt-sub"></span></span>
        </label>
        ${select}
      </div>
      <div class="opt-status" hidden>
        <div class="opt-bar"><i></i></div>
        <div class="opt-line"><span class="opt-msg"></span><span class="opt-btns"></span></div>
      </div>`;
    const row = {
      kind, el, choices, fixedSub, state: "idle", jobId: null,
      check: el.querySelector(".opt-check"), select: el.querySelector(".opt-q"),
      sub: el.querySelector(".opt-sub"), status: el.querySelector(".opt-status"),
      bar: el.querySelector(".opt-bar"), barFill: el.querySelector(".opt-bar i"),
      msg: el.querySelector(".opt-msg"), btns: el.querySelector(".opt-btns"),
    };
    if (row.select && def && choices.some((c) => c.value === def)) row.select.value = def;
    row.check.checked = checked;
    el.classList.toggle("checked", checked);
    row.check.addEventListener("change", () => { el.classList.toggle("checked", row.check.checked); updateSelection(); });
    if (row.select) {
      row.select.addEventListener("change", () => {
        if (row.state === "done" || row.state === "failed") setRowIdle(row);
        if (!row.check.checked) { row.check.checked = true; el.classList.add("checked"); }
        updateRowSub(row);
        updateSelection();
      });
    }
    updateRowSub(row);
    els.opts.appendChild(el);
    rows.push(row);
  }

  const currentChoice = (row) => (row.choices ? row.choices.find((c) => c.value === row.select.value) : null);

  function updateRowSub(row) {
    if (row.fixedSub) { row.sub.textContent = row.fixedSub; return; }
    const c = currentChoice(row);
    // Ô chọn đã ghi dung lượng; dòng phụ chỉ ghi định dạng tệp (và dung lượng nếu chỉ có một lựa chọn).
    row.sub.textContent = c ? `${c.ext}${c.size && row.choices.length === 1 ? " · khoảng " + fmtBytes(c.size) : ""}` : "";
  }

  function updateSelection() {
    const chosen = rows.filter((r) => r.check.checked && r.state !== "running");
    const sizes = chosen.map((r) => (currentChoice(r) || {}).size || 0);
    const total = sizes.reduce((a, b) => a + b, 0);
    els.selText.textContent = chosen.length
      ? `${chosen.length} tệp đã chọn${total ? " · khoảng " + fmtBytes(total) : ""}`
      : (activeJobs.size ? "Đang tải…" : "Chưa chọn tệp");
    els.download.disabled = !chosen.length;
  }

  /* ---------- Bước 3: bấm "Tải về" ---------- */
  function setRowIdle(row) {
    row.state = "idle";
    row.jobId = null;
    row.el.classList.remove("busy", "done", "failed");
    row.status.hidden = true;
    row.check.disabled = false;
    if (row.select) row.select.disabled = false;
  }

  function setRowRunning(row, message, pct) {
    row.state = "running";
    row.el.classList.add("busy");
    row.el.classList.remove("done", "failed");
    row.check.disabled = true;
    if (row.select) row.select.disabled = true;
    row.status.hidden = false;
    row.bar.classList.toggle("indeterminate", pct == null);
    row.barFill.style.width = pct == null ? "" : `${pct}%`;
    row.msg.textContent = message;
    if (!row.btns.querySelector(".cancel")) {
      row.btns.innerHTML = `<button type="button" class="mini-btn cancel"><svg><use href="#i-x"/></svg>Hủy</button>`;
      row.btns.querySelector(".cancel").addEventListener("click", () => cancelRow(row));
    }
  }

  function setRowFailed(row, message) {
    row.state = "failed";
    row.el.classList.remove("busy", "done");
    row.el.classList.add("failed");
    row.check.disabled = false;
    if (row.select) row.select.disabled = false;
    row.status.hidden = false;
    row.msg.textContent = message;
    row.btns.innerHTML = `<button type="button" class="mini-btn"><svg><use href="#i-refresh"/></svg>Thử lại</button>`;
    row.btns.querySelector("button").addEventListener("click", () => startRow(row));
  }

  function setRowDone(row, job) {
    const f = job.file || {};
    row.state = "done";
    row.el.classList.remove("busy", "failed");
    row.el.classList.add("done");
    row.check.disabled = false;
    row.check.checked = false;
    row.el.classList.remove("checked");
    if (row.select) row.select.disabled = false;
    row.status.hidden = false;
    const q = f.is_image || f.is_audio ? "" : (f.width && f.height ? ` · ${Math.min(f.width, f.height)}p` : "");
    row.msg.textContent = `✓ Đã tải xong · ${(f.ext || "").toUpperCase()}${q} · ${fmtBytes(f.size)}`;
    row.btns.innerHTML = `
      <button type="button" class="mini-btn save"><svg><use href="#i-download"/></svg>${IS_APP ? "Lưu lại" : "Tải lại"}</button>
      ${IS_APP ? `<button type="button" class="mini-btn share"><svg><use href="#i-share"/></svg>Chia sẻ</button>` : ""}`;
    row.btns.querySelector(".save").addEventListener("click", () => saveFile(job));
    const share = row.btns.querySelector(".share");
    if (share) share.addEventListener("click", () => NATIVE.share(job.id));
    saveFile(job, true);
    // Nếu không xem trước được từ trang gốc, phát luôn tệp vừa tải.
    if (!previewOk && (row.kind === "video" || row.kind === "video_only")) {
      previewOk = true;
      els.player.innerHTML = `<video controls playsinline preload="metadata" src="/api/jobs/${job.id}/media"></video>`;
      setTag("");
    }
  }

  function saveFile(job, auto) {
    if (IS_APP) {
      NATIVE.save(job.id);
      return;
    }
    const a = document.createElement("a");
    a.href = `/api/jobs/${job.id}/download`;
    a.download = (job.file && job.file.filename) || "";
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (auto) toast(`Đã tải xong ${KIND_INFO[job.kind].name.toLowerCase()} – đang lưu vào thư mục Tải xuống`);
  }

  function downloadSelected() {
    if (!item) return;
    const chosen = rows.filter((r) => r.check.checked && r.state !== "running");
    if (!chosen.length) return;
    if (IS_APP) { try { NATIVE.onDownloadStarted(); } catch {} }
    chosen.forEach(startRow);
  }

  async function startRow(row) {
    const it = item;
    setRowRunning(row, "Đang chuẩn bị…", null);
    updateSelection();
    const body = {
      item: it.id,
      kind: row.kind,
      quality: row.kind === "video" || row.kind === "video_only" ? row.select.value : "best",
      audio: row.kind === "audio" ? row.select.value : "mp3",
    };
    try {
      const job = await api("/api/jobs", { method: "POST", body: JSON.stringify(body) });
      if (item !== it) return;
      row.jobId = job.id;
      activeJobs.set(job.id, row);
      renderJob(row, job);
      schedulePoll();
    } catch (err) {
      if (item === it) setRowFailed(row, err.message);
    }
    updateSelection();
  }

  async function cancelRow(row) {
    const id = row.jobId;
    activeJobs.delete(id);
    setRowIdle(row);
    updateSelection();
    if (id) { try { await api(`/api/jobs/${id}`, { method: "DELETE" }); } catch {} }
  }

  function renderJob(row, j) {
    const pct = j.progress || 0;
    switch (j.state) {
      case "queued":
        setRowRunning(row, j.message || "Đang chờ đến lượt…", null);
        break;
      case "downloading": {
        const parts = [`Đang tải ${Math.floor(pct)}%`];
        if (j.total) parts.push(`${fmtBytes(j.downloaded)} / ${fmtBytes(j.total)}`);
        if (j.speed) parts.push(`${fmtBytes(j.speed)}/s`);
        const eta = fmtEta(j.eta);
        if (eta) parts.push(eta);
        setRowRunning(row, parts.join(" · "), pct || null);
        break;
      }
      case "processing":
        setRowRunning(row, j.message || "Đang hoàn thiện tệp…", 99);
        break;
      case "done":
        activeJobs.delete(j.id);
        setRowDone(row, j);
        break;
      case "error":
        activeJobs.delete(j.id);
        setRowFailed(row, j.error || "Không tải được tệp này.");
        break;
      case "cancelled":
        activeJobs.delete(j.id);
        setRowIdle(row);
        break;
    }
    updateSelection();
  }

  function schedulePoll() {
    if (pollTimer || !activeJobs.size) return;
    pollTimer = setTimeout(poll, 600);
  }

  async function poll() {
    pollTimer = null;
    const entries = [...activeJobs.entries()];
    await Promise.all(entries.map(async ([id, row]) => {
      try {
        const j = await api(`/api/jobs/${id}`);
        if (activeJobs.get(id) === row) renderJob(row, j);
      } catch (err) {
        if (activeJobs.get(id) !== row) return;
        row.fails = (row.fails || 0) + 1;
        if (row.fails >= 5) { activeJobs.delete(id); setRowFailed(row, err.message); }
      }
    }));
    schedulePoll();
  }

  /* ---------- Sự kiện ---------- */
  els.form.addEventListener("submit", start);
  els.url.addEventListener("input", updateDetected);
  els.url.addEventListener("paste", () => setTimeout(() => { els.url.value = extractUrl(els.url.value); updateDetected(); }, 0));
  els.clear.addEventListener("click", () => { els.url.value = ""; updateDetected(); els.url.focus(); });

  els.paste.addEventListener("click", async () => {
    try {
      const text = IS_APP ? String(NATIVE.readClipboard() || "") : await navigator.clipboard.readText();
      if (!text.trim()) { toast("Bộ nhớ tạm đang trống."); return; }
      els.url.value = extractUrl(text);
      updateDetected();
      toast("Đã dán link");
      els.submit.focus();
    } catch {
      toast("Trình duyệt chưa cho phép đọc bộ nhớ tạm. Hãy nhấn Ctrl + V vào ô nhập.");
      els.url.focus();
    }
  });

  els.download.addEventListener("click", downloadSelected);
  els.retry.addEventListener("click", () => start());

  els.again.addEventListener("click", () => {
    analyzeSeq++;
    resetResult();
    setBusy(false);
    els.result.hidden = true;
    els.url.value = "";
    updateDetected();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => els.url.focus(), 250);
  });

  els.copy.addEventListener("click", async () => {
    const link = (item && item.info && item.info.webpage_url) || els.url.value || "";
    try {
      if (IS_APP) NATIVE.copyText(link); else await navigator.clipboard.writeText(link);
      toast("Đã sao chép link gốc");
    } catch { toast(link); }
  });

  // Giao diện sáng / tối
  function isDark() {
    const t = document.documentElement.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncTheme() {
    if (IS_APP) { try { NATIVE.setDarkMode(isDark()); } catch {} }
  }
  els.theme.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    syncTheme();
  });
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncTheme); } catch {}

  // Các hàm phần mã Android gọi vào.
  window.taiVideoSyncTheme = syncTheme;
  window.taiVideoStart = (url) => {
    els.url.value = extractUrl(url);
    updateDetected();
    start();
  };
  window.__tvNative = (event, data) => {
    if (event === "saved") toast(data && data.message ? data.message : (data && data.ok ? "Đã lưu" : "Không lưu được"));
  };

  /* ---------- Khởi tạo ---------- */
  $("#year").textContent = new Date().getFullYear();
  if (IS_APP) syncTheme();

  const params = new URLSearchParams(location.search);
  const sharedUrl = params.get("url");
  if (sharedUrl) {
    els.url.value = sharedUrl;
    // xóa ?url=... khỏi thanh địa chỉ để tải lại trang không bắt đầu lại
    try { history.replaceState(null, "", location.pathname); } catch {}
  }
  updateDetected();
  if (sharedUrl) start();

  function showEngine(h) {
    const ver = h.ready === false ? "đang khởi động…" : `yt-dlp ${h.yt_dlp}`;
    els.engine.textContent = `Bộ tải: ${ver}${h.ffmpeg ? "" : " · thiếu ffmpeg"}${h.app && h.version ? ` · Ứng dụng ${h.version}` : ""}`;
    if (h.ready === false || h.updating) setTimeout(() => api("/api/health").then(showEngine).catch(() => {}), 3000);
  }
  api("/api/health").then(showEngine).catch(() => {
    els.engine.textContent = "Chưa kết nối máy chủ";
    if (location.protocol === "file:") {
      setHint("Bạn đang mở tệp trực tiếp. Hãy chạy <b>run.bat</b> (Windows) hoặc <b>run.sh</b> (Mac/Linux) để dùng ứng dụng.", true);
    }
  });
})();
