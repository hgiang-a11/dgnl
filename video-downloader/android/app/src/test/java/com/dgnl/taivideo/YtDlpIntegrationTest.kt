package com.dgnl.taivideo

import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Assume.assumeTrue
import org.junit.Test
import java.io.File
import java.nio.file.Files

/**
 * Chạy yt-dlp thật (trên máy tính) với đúng tham số ứng dụng Android tạo ra:
 *  1. Bước "Tải": phân tích link bằng -J, lưu info.json (như ItemManager).
 *  2. Bước "Tải về": tải từng loại tệp từ info.json (như JobManager), đưa từng dòng kết quả
 *     vào Job.handleLine giống thư viện youtubedl-android (gộp stdout + stderr, tách theo \r hoặc \n).
 * Cần biến môi trường TV_YTDLP và TV_MEDIA_BASE.
 */
class YtDlpIntegrationTest {
    private val ytdlp = System.getenv("TV_YTDLP")
    private val base = System.getenv("TV_MEDIA_BASE")

    private class Run(val job: Job, val exit: Int, val states: List<String>, val progress: List<Double>, val messages: List<String>)

    private fun tempDir() = Files.createTempDirectory("tv").toFile()

    private fun analyze(path: String): Item {
        assumeTrue("Đặt TV_YTDLP và TV_MEDIA_BASE để chạy", ytdlp != null && base != null)
        val root = tempDir()
        val url = "$base/$path"
        val proc = ProcessBuilder(listOf(ytdlp!!) + ItemManager.buildAnalyzeRequest(url, root).buildCommand()).start()
        val out = proc.inputStream.bufferedReader().readText()
        proc.errorStream.readBytes()
        assertEquals(0, proc.waitFor())
        return ItemManager.fromJson(url, out, root)
    }

    private fun download(item: Item, kind: String, quality: String = "best", audio: String = "mp3"): Run {
        val job = Job("test", item, kind, quality, audio, tempDir())
        val args = JobManager.buildRequest(job, job.dir).buildCommand()
        val proc = ProcessBuilder(listOf(ytdlp!!) + args).redirectErrorStream(true).start()
        val states = mutableListOf<String>()
        val progress = mutableListOf<Double>()
        val messages = mutableListOf<String>()
        proc.inputStream.reader(Charsets.UTF_8).use { r ->
            val line = StringBuilder()
            while (true) {
                val c = r.read()
                if (c == -1) break
                if (c == '\r'.code || c == '\n'.code) {
                    job.handleLine(line.toString())
                    line.setLength(0)
                    if (states.lastOrNull() != job.state) states += job.state
                    if (messages.lastOrNull() != job.message) messages += job.message
                    progress += job.progress
                } else {
                    line.append(c.toChar())
                }
            }
        }
        return Run(job, proc.waitFor(), states, progress, messages)
    }

    private fun output(r: Run): File =
        r.job.outputPath?.takeIf { it != "NA" }?.let(::File)?.takeIf { it.isFile }
            ?: r.job.dir.listFiles()!!.filter { it.isFile }.maxByOrNull { it.length() }!!

    /** Các luồng trong tệp (video/audio), đọc bằng ffprobe nếu máy có. */
    private fun streams(f: File): List<String>? = try {
        val p = ProcessBuilder("ffprobe", "-v", "error", "-show_entries", "stream=codec_type", "-of", "csv=p=0", f.absolutePath).start()
        p.inputStream.bufferedReader().readLines().map { it.trim() }.filter { it.isNotEmpty() }.also { p.waitFor() }
    } catch (e: Exception) {
        null
    }

    @Test
    fun analyzeReturnsInfoAndFormatsWithoutDownloading() {
        val item = analyze("page.html")
        val json = item.toJson()
        val info = json.getJSONObject("info")
        assertTrue(info.getString("title").startsWith("Video mẫu có tiếng Việt"))
        assertEquals(true, info.getBoolean("has_thumbnail"))
        assertTrue(json.getJSONArray("formats").length() >= 1)
        assertEquals("http", json.getJSONArray("formats").getJSONObject(0).getString("protocol"))
        assertNotNull(item.format(json.getJSONArray("formats").getJSONObject(0).getString("format_id")))
        assertTrue(JSONObject(item.infoFile.readText()).has("formats"))
        // chỉ có info.json, chưa tải tệp video nào
        assertEquals(listOf("info.json"), item.dir.list()!!.toList())
    }

    @Test
    fun videoWithSoundIsMergedFromSavedInfo() {
        val r = download(analyze("dash/manifest.mpd"), "video", "720")
        assertEquals(0, r.exit)
        assertTrue(r.messages.toString(), r.messages.contains("Đang ghép hình ảnh và âm thanh…"))
        val out = output(r)
        assertEquals("mp4", out.extension)
        streams(out)?.let { assertEquals(listOf("video", "audio").sorted(), it.sorted()) }
        assertEquals(r.progress, r.progress.sorted()) // tiến độ không bao giờ lùi
        assertTrue("progress ${r.job.progress}", r.job.progress >= 90)
    }

    @Test
    fun videoWithoutSoundHasNoAudioStream() {
        val r = download(analyze("page.html"), "video_only")
        assertEquals(0, r.exit)
        assertTrue(r.messages.toString(), r.messages.contains("Đang bỏ phần âm thanh…"))
        val out = output(r)
        assertEquals("mp4", out.extension)
        streams(out)?.let { assertEquals(listOf("video"), it) }
        assertNotNull(r.job.total)
    }

    @Test
    fun audioAsMp3AndM4a() {
        val item = analyze("sample.mp4")
        val mp3 = download(item, "audio", audio = "mp3")
        assertEquals(0, mp3.exit)
        assertEquals("mp3", output(mp3).extension)
        val m4a = download(item, "audio", audio = "m4a")
        assertEquals(0, m4a.exit)
        assertEquals("m4a", output(m4a).extension)
        streams(output(m4a))?.let { assertEquals(listOf("audio"), it) }
    }

    @Test
    fun thumbnailIsSavedAsJpg() {
        val r = download(analyze("page.html"), "thumbnail")
        assertEquals(0, r.exit)
        val jpg = r.job.dir.listFiles()!!.firstOrNull { it.extension == "jpg" }
        assertNotNull(jpg)
        assertTrue(jpg!!.length() > 1000)
    }

    @Test
    fun missingVideoGivesFriendlyErrorAtAnalysis() {
        assumeTrue(ytdlp != null && base != null)
        val root = tempDir()
        val proc = ProcessBuilder(listOf(ytdlp!!) + ItemManager.buildAnalyzeRequest("$base/khong-co.mp4", root).buildCommand()).start()
        proc.inputStream.readBytes()
        val err = proc.errorStream.bufferedReader().readText()
        assertNotEquals(0, proc.waitFor())
        val last = err.lines().lastOrNull { it.startsWith("ERROR:") }
        assertNotNull(last)
        assertTrue(Texts.friendlyError(Texts.cleanError(last)).contains("không tồn tại"))
    }
}
