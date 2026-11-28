package com.trichvanban.app

import android.graphics.Bitmap
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.TextRecognizer
import com.google.mlkit.vision.text.TextRecognizerOptionsInterface
import com.google.mlkit.vision.text.chinese.ChineseTextRecognizerOptions
import com.google.mlkit.vision.text.japanese.JapaneseTextRecognizerOptions
import com.google.mlkit.vision.text.korean.KoreanTextRecognizerOptions
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import com.trichvanban.app.ocr.Box
import com.trichvanban.app.ocr.OcrLine
import kotlinx.coroutines.tasks.await

/** Bộ chữ cần nhận dạng. Bộ chữ Trung/Nhật/Hàn cũng đọc được chữ cái Latin. */
enum class Script { LATIN, CHINESE, JAPANESE, KOREAN }

/** Kết quả nhận dạng: các dòng chữ kèm vị trí, và toàn bộ văn bản. */
class OcrResult(val lines: List<OcrLine>, val fullText: String)

/** Nhận dạng chữ ngay trên điện thoại (không cần mạng) bằng ML Kit của Google. */
object OcrEngine {

    private val recognizers = HashMap<Script, TextRecognizer>()

    @Synchronized
    private fun recognizer(script: Script): TextRecognizer = recognizers.getOrPut(script) {
        val options: TextRecognizerOptionsInterface = when (script) {
            Script.LATIN -> TextRecognizerOptions.DEFAULT_OPTIONS
            Script.CHINESE -> ChineseTextRecognizerOptions.Builder().build()
            Script.JAPANESE -> JapaneseTextRecognizerOptions.Builder().build()
            Script.KOREAN -> KoreanTextRecognizerOptions.Builder().build()
        }
        TextRecognition.getClient(options)
    }

    suspend fun recognize(bitmap: Bitmap, script: Script): OcrResult {
        val text = recognizer(script).process(InputImage.fromBitmap(bitmap, 0)).await()
        val lines = ArrayList<OcrLine>()
        text.textBlocks.forEachIndexed { blockIndex, block ->
            for (line in block.lines) {
                val rect = line.boundingBox ?: continue
                val content = line.text.trim()
                if (content.isEmpty()) continue
                lines += OcrLine(content, Box(rect.left, rect.top, rect.right, rect.bottom), blockIndex)
            }
        }
        return OcrResult(lines, text.text)
    }
}
