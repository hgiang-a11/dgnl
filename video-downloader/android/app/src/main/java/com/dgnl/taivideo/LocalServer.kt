package com.dgnl.taivideo

import android.content.Context
import android.util.Log
import fi.iki.elonen.NanoHTTPD
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileInputStream
import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL
import java.security.SecureRandom

/**
 * Máy chủ nhỏ chạy trong ứng dụng, chỉ nghe ở 127.0.0.1 (không ra ngoài mạng).
 * Nó phục vụ giao diện web và các đường dẫn /api/... giống hệt bản máy tính (app.py),
 * nên giao diện dùng chung được cho cả hai bản.
 */
class LocalServer(private val ctx: Context) : NanoHTTPD("127.0.0.1", 0) {
    /** Mã bí mật gửi kèm qua cookie, để ứng dụng khác trên máy không gọi được API. */
    val token: String = ByteArray(24).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }

    val baseUrl: String get() = "http://127.0.0.1:$listeningPort"

    override fun serve(session: IHTTPSession): Response = try {
        val uri = session.uri ?: "/"
        if (uri.startsWith("/api/")) {
            if (session.cookies.read(COOKIE) != token) {
                json(Response.Status.FORBIDDEN, detail("Không có quyền truy cập."))
            } else {
                api(session, uri)
            }
        } else {
            asset(uri)
        }
    } catch (e: Exception) {
        Log.e(TAG, "serve failed", e)
        json(Response.Status.INTERNAL_ERROR, detail("Máy chủ gặp lỗi, hãy thử lại."))
    }

    // ---------------------------------------------------------------- API

    private fun api(s: IHTTPSession, uri: String): Response {
        val parts = uri.split('/').filter { it.isNotEmpty() } // ["api", "items"|"jobs", id, sub, ...]
        val path = uri.trimEnd('/')
        if (path == "/api/health") return json(Response.Status.OK, health())
        if (path == "/api/analyze" && s.method == Method.POST) return analyze(s)
        if (path == "/api/jobs" && s.method == Method.POST) return createJob(s)

        if (parts.size >= 4 && parts[1] == "items") {
            val item = ItemManager.get(parts[2])
                ?: return json(Response.Status.NOT_FOUND, detail("Thông tin video đã hết hạn. Hãy bấm Tải lại."))
            return when (parts[3]) {
                "thumbnail" -> thumbnail(item)
                "preview" -> parts.getOrNull(4)?.let { preview(s, item, it) }
                    ?: json(Response.Status.NOT_FOUND, detail("Không tìm thấy."))
                else -> json(Response.Status.NOT_FOUND, detail("Không tìm thấy."))
            }
        }
        if (parts.size >= 3 && parts[1] == "jobs") {
            val job = JobManager.get(parts[2])
                ?: return json(Response.Status.NOT_FOUND, detail("Không tìm thấy lượt tải này (có thể đã hết hạn)."))
            return when (parts.getOrNull(3)) {
                null -> if (s.method == Method.DELETE) {
                    JobManager.cancel(job.id)
                    json(Response.Status.OK, JSONObject().put("ok", true))
                } else {
                    json(Response.Status.OK, job.toJson())
                }
                "media" -> fileResponse(s, job, inline = true)
                "download" -> fileResponse(s, job, inline = false)
                else -> json(Response.Status.NOT_FOUND, detail("Không tìm thấy."))
            }
        }
        return json(Response.Status.NOT_FOUND, detail("Không tìm thấy."))
    }

    private fun health() = JSONObject().apply {
        put("ok", true)
        put("app", true)
        put("ready", Engine.ready)
        put("updating", Engine.updating)
        put("yt_dlp", Engine.version.ifEmpty { if (Engine.ready) "đi kèm" else "đang khởi động" })
        put("ffmpeg", true)
        put("cookies", false)
        put("version", BuildConfig.VERSION_NAME)
    }

    private fun readBody(s: IHTTPSession): JSONObject {
        val len = s.headers["content-length"]?.toIntOrNull() ?: 0
        if (len <= 0 || len > 64 * 1024) return JSONObject()
        val buf = ByteArray(len)
        var read = 0
        while (read < len) {
            val n = s.inputStream.read(buf, read, len - read)
            if (n < 0) break
            read += n
        }
        return try { JSONObject(String(buf, 0, read, Charsets.UTF_8)) } catch (e: Exception) { JSONObject() }
    }

    /** Bước "Tải": chỉ đọc thông tin video. */
    private fun analyze(s: IHTTPSession): Response {
        val url = Texts.normalizeUrl(readBody(s).optString("url"))
            ?: return json(Response.Status.BAD_REQUEST, detail("Link không hợp lệ. Hãy dán link bắt đầu bằng http:// hoặc https://"))
        return try {
            json(Response.Status.OK, ItemManager.analyze(url).toJson())
        } catch (e: FriendlyException) {
            Log.w(TAG, "analyze failed: ${e.message}")
            json(UNPROCESSABLE, detail(e.friendly).put("error_detail", e.message))
        } catch (e: Exception) {
            val raw = Texts.cleanError(e.message)
            Log.w(TAG, "analyze failed", e)
            json(UNPROCESSABLE, detail(Texts.friendlyError(raw)).put("error_detail", raw))
        }
    }

    /** Bước "Tải về": tạo một lượt tải cho một tệp đã chọn. */
    private fun createJob(s: IHTTPSession): Response {
        val body = readBody(s)
        val item = ItemManager.get(body.optString("item"))
            ?: return json(Response.Status.NOT_FOUND, detail("Thông tin video đã hết hạn. Hãy bấm Tải lại."))
        val kind = body.optString("kind").takeIf { it in Job.KINDS }
            ?: return json(Response.Status.BAD_REQUEST, detail("Loại tệp không hợp lệ."))
        if (kind == "thumbnail" && item.thumbnailUrl == null) {
            return json(Response.Status.BAD_REQUEST, detail("Video này không có ảnh bìa."))
        }
        val quality = body.optString("quality").takeIf { q -> q.isNotEmpty() && q.all { it.isDigit() } } ?: "best"
        val audio = body.optString("audio").takeIf { it == "mp3" || it == "m4a" } ?: "mp3"
        return json(Response.Status.OK, JobManager.create(item, kind, quality, audio).toJson())
    }

    private fun fileResponse(s: IHTTPSession, job: Job, inline: Boolean): Response {
        val file = job.file
        val fi = job.fileInfo
        if (job.state != "done" || file == null || fi == null || !file.isFile) {
            return json(Response.Status.CONFLICT, detail("Tệp chưa sẵn sàng."))
        }
        val mime = if (inline) fi.optString("mime", "video/mp4") else "application/octet-stream"
        val disposition = Texts.contentDisposition(if (inline) "inline" else "attachment", fi.optString("filename", file.name))
        return rangeResponse(s, file, mime).apply {
            addHeader("Content-Disposition", disposition)
            addHeader("Cache-Control", "private, max-age=3600")
        }
    }

    /** Trả tệp có hỗ trợ "Range" để khung xem trước tua được. */
    private fun rangeResponse(s: IHTTPSession, file: File, mime: String): Response {
        val len = file.length()
        var start = 0L
        var end = len - 1
        var partial = false
        val range = s.headers["range"]
        if (range != null && range.startsWith("bytes=")) {
            val spec = range.removePrefix("bytes=").split(',')[0].trim()
            val dash = spec.indexOf('-')
            if (dash >= 0) {
                val a = spec.substring(0, dash).trim()
                val b = spec.substring(dash + 1).trim()
                if (a.isEmpty()) {
                    start = maxOf(0L, len - (b.toLongOrNull() ?: 0L))
                } else {
                    start = a.toLongOrNull() ?: 0L
                    if (b.isNotEmpty()) end = minOf(b.toLongOrNull() ?: end, len - 1)
                }
                partial = true
            }
        }
        if (start >= len || start > end) {
            return newFixedLengthResponse(Response.Status.RANGE_NOT_SATISFIABLE, "text/plain", "").apply {
                addHeader("Content-Range", "bytes */$len")
            }
        }
        val input: InputStream = FileInputStream(file).also { skipFully(it, start) }
        val status = if (partial) Response.Status.PARTIAL_CONTENT else Response.Status.OK
        return newFixedLengthResponse(status, mime, input, end - start + 1).apply {
            addHeader("Accept-Ranges", "bytes")
            if (partial) addHeader("Content-Range", "bytes $start-$end/$len")
        }
    }

    private fun skipFully(input: InputStream, n: Long) {
        var left = n
        while (left > 0) {
            val skipped = input.skip(left)
            if (skipped <= 0) {
                if (input.read() == -1) return
                left--
            } else {
                left -= skipped
            }
        }
    }

    /**
     * Xem trước: chuyển tiếp luồng video từ trang gốc (kèm header, cookie mà yt-dlp đã lấy)
     * và chuyển tiếp cả yêu cầu "Range" để tua được. Không lưu gì xuống máy.
     */
    private fun preview(s: IHTTPSession, item: Item, formatId: String): Response {
        val f = item.format(formatId)
        val proto = f?.optString("protocol")
        val src = f?.optString("url").orEmpty()
        if (f == null || (proto != "http" && proto != "https") || !src.startsWith("http")) {
            return json(Response.Status.NOT_FOUND, detail("Không xem trước được định dạng này."))
        }
        val conn = (URL(src).openConnection() as HttpURLConnection).apply {
            connectTimeout = 15_000
            readTimeout = 30_000
            instanceFollowRedirects = true
            val headers = f.optJSONObject("http_headers") ?: item.info.optJSONObject("http_headers")
            headers?.keys()?.forEach { k -> if (!k.equals("cookie", true)) setRequestProperty(k, headers.optString(k)) }
            setRequestProperty("Accept-Encoding", "identity")
            Texts.cookieHeader(f.optString("cookies").ifEmpty { item.info.optString("cookies") })
                ?.let { setRequestProperty("Cookie", it) }
            s.headers["range"]?.let { setRequestProperty("Range", it) }
        }
        val code = try {
            conn.responseCode
        } catch (e: Exception) {
            return json(BAD_GATEWAY, detail("Không kết nối được tới trang gốc."))
        }
        if (code == 416) {
            conn.disconnect()
            return newFixedLengthResponse(Response.Status.RANGE_NOT_SATISFIABLE, "text/plain", "")
        }
        if (code !in 200..299) {
            conn.disconnect()
            return json(BAD_GATEWAY, detail("Trang gốc từ chối phát xem trước."))
        }
        var type = conn.contentType?.substringBefore(';')?.trim()
        if (type == null || !(type.startsWith("video/") || type.startsWith("audio/"))) {
            type = when (f.optString("ext")) {
                "webm" -> "video/webm"
                "m4a" -> "audio/mp4"
                "mp3" -> "audio/mpeg"
                else -> "video/mp4"
            }
        }
        val status = if (code == 206) Response.Status.PARTIAL_CONTENT else Response.Status.OK
        val length = conn.getHeaderField("Content-Length")?.toLongOrNull() ?: -1L
        val res = if (length >= 0) {
            newFixedLengthResponse(status, type, conn.inputStream, length)
        } else {
            newChunkedResponse(status, type, conn.inputStream)
        }
        conn.getHeaderField("Content-Range")?.let { res.addHeader("Content-Range", it) }
        res.addHeader("Accept-Ranges", conn.getHeaderField("Accept-Ranges") ?: "bytes")
        res.addHeader("Cache-Control", "no-store")
        return res
    }

    /** Lấy ảnh bìa qua máy chủ vì nhiều trang (Instagram, Facebook) chặn nhúng ảnh trực tiếp. */
    private fun thumbnail(item: Item): Response {
        synchronized(item.thumbLock) {
            if (item.thumbFile == null) {
                val src = item.thumbnailUrl
                    ?: return json(Response.Status.NOT_FOUND, detail("Không có ảnh bìa."))
                try {
                    val conn = (URL(src).openConnection() as HttpURLConnection).apply {
                        connectTimeout = 15_000
                        readTimeout = 15_000
                        setRequestProperty("User-Agent", USER_AGENT)
                        setRequestProperty("Accept", "image/avif,image/webp,image/*,*/*;q=0.8")
                    }
                    val data = conn.inputStream.use { it.readBytes() }
                    if (data.size > 8 * 1024 * 1024) throw IllegalStateException("too large")
                    val type = conn.contentType?.substringBefore(';')?.trim()
                    item.dir.mkdirs()
                    val f = File(item.dir, "thumb")
                    f.writeBytes(data)
                    item.thumbFile = f
                    item.thumbType = type?.takeIf { it.startsWith("image/") } ?: "image/jpeg"
                } catch (e: Exception) {
                    return json(Response.Status.NOT_FOUND, detail("Không tải được ảnh bìa."))
                }
            }
        }
        val f = item.thumbFile!!
        return newFixedLengthResponse(Response.Status.OK, item.thumbType, FileInputStream(f), f.length()).apply {
            addHeader("Cache-Control", "private, max-age=3600")
        }
    }

    // ---------------------------------------------------------------- Giao diện

    private fun asset(uri: String): Response {
        val path = uri.trimStart('/').ifEmpty { "index.html" }
        if (path.contains("..")) return newFixedLengthResponse(Response.Status.NOT_FOUND, "text/plain", "Not found")
        val bytes = try {
            ctx.assets.open(path).use { it.readBytes() }
        } catch (e: Exception) {
            return newFixedLengthResponse(Response.Status.NOT_FOUND, "text/plain", "Not found")
        }
        val ext = path.substringAfterLast('.', "").lowercase()
        val mime = MIME[ext] ?: "application/octet-stream"
        return newFixedLengthResponse(Response.Status.OK, mime, ByteArrayInputStream(bytes), bytes.size.toLong()).apply {
            addHeader("Cache-Control", "no-cache")
        }
    }

    private fun detail(msg: String) = JSONObject().put("detail", msg)

    private fun json(status: Response.IStatus, body: JSONObject): Response {
        val bytes = body.toString().toByteArray(Charsets.UTF_8)
        return newFixedLengthResponse(status, "application/json; charset=utf-8", ByteArrayInputStream(bytes), bytes.size.toLong())
            .apply { addHeader("Cache-Control", "no-store") }
    }

    /** Mã trạng thái HTTP mà NanoHTTPD 2.3.1 không có sẵn. */
    private class CustomStatus(private val code: Int, private val text: String) : Response.IStatus {
        override fun getDescription() = "$code $text"
        override fun getRequestStatus() = code
    }

    companion object {
        private const val TAG = "TaiVideo"
        const val COOKIE = "tv_token"
        private val UNPROCESSABLE: Response.IStatus = CustomStatus(422, "Unprocessable Entity")
        private val BAD_GATEWAY: Response.IStatus = CustomStatus(502, "Bad Gateway")
        private const val USER_AGENT =
            "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36"
        private val MIME = mapOf(
            "html" to "text/html; charset=utf-8",
            "css" to "text/css; charset=utf-8",
            "js" to "application/javascript; charset=utf-8",
            "json" to "application/json; charset=utf-8",
            "svg" to "image/svg+xml",
            "png" to "image/png",
            "ico" to "image/x-icon",
            "webp" to "image/webp",
            "woff2" to "font/woff2",
        )
    }
}
