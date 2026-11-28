package com.dgnl.taivideo

import android.content.Context
import com.yausername.youtubedl_android.YoutubeDL
import com.yausername.youtubedl_android.YoutubeDLException
import com.yausername.youtubedl_android.YoutubeDLRequest
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import kotlin.concurrent.withLock

/**
 * Một video đã phân tích (bước bấm "Tải"): mới chỉ có thông tin, chưa tải tệp nào.
 * Thông tin đầy đủ của yt-dlp được lưu trong info.json để bước "Tải về" dùng lại.
 */
class Item(val id: String, val url: String, val dir: File, val info: JSONObject) {
    val infoFile = File(dir, "info.json")
    val created = System.currentTimeMillis()
    val thumbLock = Any()
    @Volatile var thumbFile: File? = null
    @Volatile var thumbType = "image/jpeg"

    val title: String get() = ItemParser.title(info)
    val thumbnailUrl: String? get() = info.optString("thumbnail").takeIf { it.startsWith("http") }

    fun format(formatId: String): JSONObject? {
        val formats = info.optJSONArray("formats") ?: return info.takeIf { it.optString("format_id") == formatId }
        for (i in 0 until formats.length()) {
            val f = formats.optJSONObject(i) ?: continue
            if (f.optString("format_id") == formatId) return f
        }
        return null
    }

    fun summary(): JSONObject = ItemParser.summary(info, url)

    fun toJson(): JSONObject = JSONObject().apply {
        put("id", id)
        put("url", url)
        put("info", summary())
        put("thumbnail", ItemParser.thumbnail(info) ?: JSONObject.NULL)
        put("formats", ItemParser.publicFormats(info))
    }
}

/** Đọc JSON của yt-dlp (không phụ thuộc Android, kiểm thử được trên máy tính). */
object ItemParser {
    /** Các trường của mỗi định dạng gửi cho giao diện (giao diện tự tính chất lượng và dung lượng). */
    private val FORMAT_KEYS = listOf(
        "format_id", "ext", "protocol", "vcodec", "acodec", "width", "height", "fps",
        "tbr", "abr", "vbr", "filesize", "filesize_approx", "format_note",
    )

    fun pickEntry(root: JSONObject): JSONObject {
        val type = root.optString("_type")
        if (type == "playlist" || type == "multi_video") {
            val entries = root.optJSONArray("entries")
            for (i in 0 until (entries?.length() ?: 0)) entries?.optJSONObject(i)?.let { return it }
            throw FriendlyException("Không tìm thấy video nào trong link này.", "no video found")
        }
        return root
    }

    fun title(info: JSONObject): String =
        info.optString("title").ifEmpty { info.optString("fulltitle") }.ifEmpty { "Video" }

    private fun opt(o: JSONObject, key: String): Any? = if (o.has(key) && !o.isNull(key)) o.get(key) else null

    fun summary(info: JSONObject, url: String): JSONObject {
        val webpage = info.optString("webpage_url").ifEmpty { url }
        val uploader = listOf("uploader", "channel", "creator", "uploader_id")
            .map { info.optString(it) }.firstOrNull { it.isNotEmpty() }
        return JSONObject().apply {
            put("title", title(info))
            putOpt("uploader", uploader)
            putOpt("duration", opt(info, "duration"))
            put("platform", Texts.platformName(info.optString("extractor_key"), webpage))
            put("webpage_url", webpage)
            putOpt("view_count", opt(info, "view_count"))
            putOpt("upload_date", Texts.formatDate(info.optString("upload_date")))
            put("has_thumbnail", info.optString("thumbnail").startsWith("http"))
            putOpt("width", opt(info, "width"))
            putOpt("height", opt(info, "height"))
        }
    }

    fun thumbnail(info: JSONObject): JSONObject? {
        val url = info.optString("thumbnail")
        if (!url.startsWith("http")) return null
        val thumbs = info.optJSONArray("thumbnails")
        var match: JSONObject? = null
        for (i in 0 until (thumbs?.length() ?: 0)) {
            val t = thumbs?.optJSONObject(i) ?: continue
            if (t.optString("url") == url) match = t
            if (match == null && i == thumbs.length() - 1) match = t
        }
        return JSONObject().apply {
            putOpt("width", match?.let { opt(it, "width") })
            putOpt("height", match?.let { opt(it, "height") })
        }
    }

    fun publicFormats(info: JSONObject): JSONArray {
        val src = info.optJSONArray("formats") ?: JSONArray().put(info)
        val out = JSONArray()
        for (i in 0 until src.length()) {
            val f = src.optJSONObject(i) ?: continue
            if (f.optString("ext") == "mhtml" || f.optString("protocol") == "mhtml") continue // ảnh xem nhanh, không phải video
            val o = JSONObject()
            for (k in FORMAT_KEYS) o.put(k, opt(f, k) ?: JSONObject.NULL)
            out.put(o)
        }
        return out
    }
}

object ItemManager {
    private const val TTL_MS = 2 * 60 * 60 * 1000L
    private val items = ConcurrentHashMap<String, Item>()
    private lateinit var root: File
    private lateinit var cacheDir: File

    fun init(ctx: Context) {
        cacheDir = ctx.applicationContext.cacheDir
        root = File(cacheDir, "items")
        root.deleteRecursively()
        root.mkdirs()
    }

    fun get(id: String): Item? = items[id]

    /** Lệnh yt-dlp chỉ đọc thông tin (-J), không tải tệp. */
    internal fun buildAnalyzeRequest(url: String, cacheDir: File): YoutubeDLRequest =
        YoutubeDLRequest(url).apply {
            addOption("-J")
            addOption("--no-playlist")
            addOption("--playlist-items", "1")
            addOption("--no-warnings")
            addOption("--cache-dir", File(cacheDir, "yt-dlp-cache").absolutePath)
            addOption("--socket-timeout", 30)
        }

    /** Phân tích link (chạy tới khi xong, thường vài giây). */
    fun analyze(url: String): Item {
        if (!Engine.awaitReady()) {
            throw FriendlyException(
                "Không khởi động được bộ tải video. Hãy tắt hẳn ứng dụng rồi mở lại.",
                Engine.initError ?: "init failed",
            )
        }
        val out = try {
            Engine.binaryLock.readLock().withLock {
                YoutubeDL.getInstance().execute(buildAnalyzeRequest(url, cacheDir), null, false, null).out
            }
        } catch (e: YoutubeDLException) {
            val raw = Texts.cleanError(e.message?.lines()?.lastOrNull { it.startsWith("ERROR:") } ?: e.message)
            throw FriendlyException(Texts.friendlyError(raw), raw)
        }
        val item = fromJson(url, out, root)
        items[item.id] = item
        return item
    }

    /** Đọc kết quả -J, lưu info.json. Tách riêng để kiểm thử trên máy tính. */
    internal fun fromJson(url: String, output: String, root: File): Item {
        val start = output.indexOf('{')
        if (start < 0) throw FriendlyException("Không đọc được thông tin video. Hãy thử lại.", "empty output")
        val raw = output.substring(start).trim()
        val top = JSONObject(raw)
        val info = ItemParser.pickEntry(top)
        if (info.optBoolean("is_live")) {
            throw FriendlyException("Không hỗ trợ tải video đang phát trực tiếp. Hãy thử lại khi buổi phát đã kết thúc.", "live")
        }
        val id = UUID.randomUUID().toString().replace("-", "")
        val dir = File(root, id).apply { mkdirs() }
        val item = Item(id, url, dir, info)
        item.infoFile.writeText(if (info === top) raw else info.toString())
        return item
    }

    fun cleanup() {
        val now = System.currentTimeMillis()
        items.values.filter { now - it.created > TTL_MS }.forEach {
            items.remove(it.id)
            it.dir.deleteRecursively()
        }
    }
}
