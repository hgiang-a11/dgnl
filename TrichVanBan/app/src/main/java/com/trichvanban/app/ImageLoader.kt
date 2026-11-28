package com.trichvanban.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import android.net.Uri
import androidx.exifinterface.media.ExifInterface
import java.io.File
import java.io.IOException
import kotlin.math.max
import kotlin.math.roundToInt
import kotlin.math.sqrt

/** Đọc ảnh từ máy: thu nhỏ ảnh quá lớn và xoay đúng chiều theo thông tin máy ảnh ghi lại. */
object ImageLoader {

    /** Giới hạn số điểm ảnh khi nhận dạng chữ (khoảng 12 triệu điểm ảnh). */
    private const val MAX_PIXELS = 12_000_000L
    private const val MAX_SIDE = 8192

    /** Ảnh hiển thị trên màn hình không cần quá nét. */
    private const val DISPLAY_MAX_SIDE = 2048

    /** Chép ảnh người dùng chọn vào bộ nhớ tạm của ứng dụng để dùng lại (cắt lại...) được an toàn. */
    fun copyToCache(context: Context, uri: Uri): File {
        val dir = File(context.cacheDir, "nguon").apply { mkdirs() }
        keepNewest(dir, 1)
        val out = File(dir, "anh_${System.currentTimeMillis()}")
        val input = context.contentResolver.openInputStream(uri)
            ?: throw IOException("Không mở được ảnh")
        input.use { src -> out.outputStream().use { dst -> src.copyTo(dst) } }
        return out
    }

    /** Xoá bớt ảnh tạm cũ, chỉ giữ lại [count] ảnh mới nhất (ảnh đang dùng để có thể cắt lại). */
    fun keepNewest(dir: File, count: Int) {
        dir.listFiles()
            ?.sortedByDescending { it.lastModified() }
            ?.drop(count)
            ?.forEach { it.delete() }
    }

    fun decode(context: Context, uri: Uri): Bitmap {
        val resolver = context.contentResolver

        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        (resolver.openInputStream(uri) ?: throw IOException("Không mở được ảnh")).use {
            BitmapFactory.decodeStream(it, null, bounds)
        }
        val w = bounds.outWidth
        val h = bounds.outHeight
        if (w <= 0 || h <= 0) throw IOException("Tệp không phải ảnh hợp lệ")

        var sample = 1
        while ((w.toLong() / sample) * (h.toLong() / sample) > MAX_PIXELS ||
            max(w, h) / sample > MAX_SIDE
        ) {
            sample *= 2
        }

        val options = BitmapFactory.Options().apply {
            inSampleSize = sample
            inPreferredConfig = Bitmap.Config.ARGB_8888
        }
        var bitmap = (resolver.openInputStream(uri) ?: throw IOException("Không mở được ảnh")).use {
            BitmapFactory.decodeStream(it, null, options)
        } ?: throw IOException("Không giải mã được ảnh")

        // Xoay / lật ảnh theo hướng chụp
        val exif = try {
            resolver.openInputStream(uri)?.use { ExifInterface(it) }
        } catch (e: Exception) {
            null
        }
        val rotation = exif?.rotationDegrees ?: 0
        val flipped = exif?.isFlipped ?: false
        if (rotation != 0 || flipped) {
            val matrix = Matrix()
            if (flipped) matrix.postScale(-1f, 1f)
            if (rotation != 0) matrix.postRotate(rotation.toFloat())
            val rotated = Bitmap.createBitmap(bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true)
            if (rotated !== bitmap) bitmap.recycle()
            bitmap = rotated
        }

        // Nếu vẫn còn quá lớn thì thu nhỏ thêm
        val pixels = bitmap.width.toLong() * bitmap.height
        val sideScale = MAX_SIDE.toFloat() / max(bitmap.width, bitmap.height)
        val pixelScale = sqrt(MAX_PIXELS.toDouble() / pixels).toFloat()
        val scale = minOf(1f, sideScale, pixelScale)
        if (scale < 0.999f) {
            val scaled = Bitmap.createScaledBitmap(
                bitmap,
                max(1, (bitmap.width * scale).roundToInt()),
                max(1, (bitmap.height * scale).roundToInt()),
                true,
            )
            if (scaled !== bitmap) bitmap.recycle()
            bitmap = scaled
        }
        return bitmap
    }

    /** Bản thu nhỏ của ảnh để hiển thị nhẹ nhàng trên màn hình. */
    fun forDisplay(bitmap: Bitmap): Bitmap {
        val longest = max(bitmap.width, bitmap.height)
        if (longest <= DISPLAY_MAX_SIDE) return bitmap
        val scale = DISPLAY_MAX_SIDE.toFloat() / longest
        return Bitmap.createScaledBitmap(
            bitmap,
            max(1, (bitmap.width * scale).roundToInt()),
            max(1, (bitmap.height * scale).roundToInt()),
            true,
        )
    }
}
