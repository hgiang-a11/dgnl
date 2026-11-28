package com.trichvanban.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.util.AttributeSet
import android.util.TypedValue
import android.view.MotionEvent
import android.view.View
import com.trichvanban.app.ocr.Box
import kotlin.math.min

/** Hiển thị ảnh và vẽ các khung chữ có đánh số lên trên. Chạm vào khung để chọn. */
class ResultImageView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
) : View(context, attrs) {

    private var bitmap: Bitmap? = null
    private var sourceWidth = 0
    private var sourceHeight = 0
    private var boxes: List<Box> = emptyList()
    private var colors: List<Int> = emptyList()

    var selectedIndex: Int = -1
        set(value) {
            field = value
            invalidate()
        }

    var onBoxTapped: ((Int) -> Unit)? = null

    val currentBitmap: Bitmap? get() = bitmap

    private val density = resources.displayMetrics.density
    private val bitmapPaint = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
    private val strokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeJoin = Paint.Join.ROUND
    }
    private val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
    private val badgePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
    private val badgeBorderPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.WHITE
    }
    private val badgeTextPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.WHITE
        textAlign = Paint.Align.CENTER
        typeface = Typeface.DEFAULT_BOLD
        textSize = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, 12f, resources.displayMetrics)
    }
    private val drawMatrix = Matrix()
    private val rect = RectF()
    private var scale = 1f
    private var offsetX = 0f
    private var offsetY = 0f

    /** [sourceWidth]/[sourceHeight] là kích thước ảnh dùng để nhận dạng (toạ độ của các khung). */
    fun setImage(bmp: Bitmap?, sourceWidth: Int, sourceHeight: Int) {
        bitmap = bmp
        this.sourceWidth = sourceWidth
        this.sourceHeight = sourceHeight
        boxes = emptyList()
        colors = emptyList()
        selectedIndex = -1
        requestLayout()
        invalidate()
    }

    fun setBoxes(boxes: List<Box>, colors: List<Int>) {
        this.boxes = boxes
        this.colors = colors
        if (selectedIndex >= boxes.size) selectedIndex = -1
        invalidate()
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val width = MeasureSpec.getSize(widthMeasureSpec)
        if (bitmap == null || sourceWidth <= 0 || sourceHeight <= 0) {
            setMeasuredDimension(width, 0)
            return
        }
        val maxHeight = (resources.displayMetrics.heightPixels * 0.6f).toInt()
        val desired = (width.toFloat() * sourceHeight / sourceWidth).toInt()
        setMeasuredDimension(width, desired.coerceIn(1, maxHeight))
    }

    private fun updateTransform() {
        scale = min(width.toFloat() / sourceWidth, height.toFloat() / sourceHeight)
        offsetX = (width - sourceWidth * scale) / 2f
        offsetY = (height - sourceHeight * scale) / 2f
    }

    private fun mapBox(box: Box, out: RectF) {
        out.set(
            offsetX + box.left * scale,
            offsetY + box.top * scale,
            offsetX + box.right * scale,
            offsetY + box.bottom * scale,
        )
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val bmp = bitmap ?: return
        if (sourceWidth <= 0 || sourceHeight <= 0 || width == 0 || height == 0) return
        updateTransform()

        drawMatrix.reset()
        drawMatrix.setScale(
            scale * sourceWidth / bmp.width,
            scale * sourceHeight / bmp.height,
        )
        drawMatrix.postTranslate(offsetX, offsetY)
        canvas.drawBitmap(bmp, drawMatrix, bitmapPaint)

        val pad = 3f * density
        boxes.forEachIndexed { i, box ->
            val color = colors.getOrElse(i) { Color.RED }
            val selected = i == selectedIndex
            mapBox(box, rect)
            rect.inset(-pad, -pad)
            fillPaint.color = withAlpha(color, if (selected) 80 else 30)
            canvas.drawRect(rect, fillPaint)
            strokePaint.color = color
            strokePaint.strokeWidth = (if (selected) 3.5f else 2f) * density
            canvas.drawRect(rect, strokePaint)
        }

        // Vẽ số thứ tự sau cùng để luôn nằm trên các khung
        val metrics = badgeTextPaint.fontMetrics
        boxes.forEachIndexed { i, box ->
            val label = (i + 1).toString()
            val radius = (if (label.length > 1) 11f else 10f) * density
            val border = 1.5f * density
            mapBox(box, rect)
            rect.inset(-pad, -pad)
            val cx = rect.left.coerceIn(radius + border, width - radius - border)
            val cy = rect.top.coerceIn(radius + border, height - radius - border)
            badgePaint.color = colors.getOrElse(i) { Color.RED }
            canvas.drawCircle(cx, cy, radius + border, badgeBorderPaint)
            canvas.drawCircle(cx, cy, radius, badgePaint)
            canvas.drawText(label, cx, cy - (metrics.ascent + metrics.descent) / 2f, badgeTextPaint)
        }
    }

    override fun onTouchEvent(event: MotionEvent): Boolean {
        if (boxes.isEmpty()) return super.onTouchEvent(event)
        when (event.actionMasked) {
            MotionEvent.ACTION_DOWN -> return true
            MotionEvent.ACTION_UP -> {
                val hit = findBoxAt(event.x, event.y)
                if (hit >= 0) {
                    selectedIndex = hit
                    onBoxTapped?.invoke(hit)
                }
                performClick()
                return true
            }
        }
        return true
    }

    override fun performClick(): Boolean {
        super.performClick()
        return true
    }

    private fun findBoxAt(x: Float, y: Float): Int {
        if (sourceWidth <= 0 || sourceHeight <= 0) return -1
        updateTransform()
        val tolerance = 8f * density
        var best = -1
        var bestArea = Float.MAX_VALUE
        boxes.forEachIndexed { i, box ->
            mapBox(box, rect)
            rect.inset(-tolerance, -tolerance)
            if (rect.contains(x, y)) {
                val area = rect.width() * rect.height()
                if (area < bestArea) {
                    best = i
                    bestArea = area
                }
            }
        }
        return best
    }

    private fun withAlpha(color: Int, alpha: Int): Int =
        Color.argb(alpha, Color.red(color), Color.green(color), Color.blue(color))
}
