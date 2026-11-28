package com.trichvanban.app.ocr

import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/** Hình chữ nhật tính theo điểm ảnh của ảnh gốc. */
data class Box(val left: Int, val top: Int, val right: Int, val bottom: Int) {
    val width: Int get() = right - left
    val height: Int get() = bottom - top

    fun union(other: Box) = Box(
        min(left, other.left),
        min(top, other.top),
        max(right, other.right),
        max(bottom, other.bottom),
    )
}

/** Một dòng chữ máy đọc được, kèm vị trí và số thứ tự đoạn mà máy đã nhận ra. */
data class OcrLine(val text: String, val box: Box, val blockId: Int = -1)

/** Một vùng (khung) chữ: gồm các dòng nằm gần nhau. */
data class TextRegion(val box: Box, val lines: List<OcrLine>, val text: String)

/**
 * Gom các dòng chữ thành từng vùng riêng biệt.
 *
 * Các dòng nằm sát nhau (cùng một đoạn, cùng một câu phụ đề...) được gộp chung một khung;
 * những chỗ cách xa nhau (ví dụ chữ trên biển hiệu trong cảnh phim và dòng phụ đề ở dưới)
 * thành các khung khác nhau.
 */
object TextGrouper {

    const val DEFAULT_MERGE_LEVEL = 1f

    /**
     * @param mergeLevel mức gộp: 0 = chỉ giữ nguyên đoạn máy đã nhận ra,
     *  1 = vừa phải, càng lớn thì càng gộp những dòng ở xa hơn.
     */
    fun group(lines: List<OcrLine>, mergeLevel: Float = DEFAULT_MERGE_LEVEL): List<TextRegion> {
        val valid = lines.filter { it.text.isNotBlank() && it.box.width > 0 && it.box.height > 0 }
        if (valid.isEmpty()) return emptyList()

        val parent = IntArray(valid.size) { it }
        fun find(x: Int): Int {
            var r = x
            while (parent[r] != r) {
                parent[r] = parent[parent[r]]
                r = parent[r]
            }
            return r
        }
        fun join(a: Int, b: Int) {
            val ra = find(a)
            val rb = find(b)
            if (ra != rb) parent[rb] = ra
        }

        for (i in valid.indices) {
            for (j in i + 1 until valid.size) {
                val a = valid[i]
                val b = valid[j]
                val sameBlock = a.blockId >= 0 && a.blockId == b.blockId
                if (sameBlock || isNear(a.box, b.box, mergeLevel)) join(i, j)
            }
        }

        val regions = valid.indices
            .groupBy { find(it) }
            .values
            .map { indexes ->
                val groupLines = indexes.map { valid[it] }
                TextRegion(
                    box = groupLines.map { it.box }.reduce(Box::union),
                    lines = groupLines,
                    text = buildText(groupLines),
                )
            }
        return orderRegions(regions)
    }

    /** Hai dòng có đủ gần để coi là cùng một vùng chữ hay không. */
    fun isNear(a: Box, b: Box, level: Float): Boolean {
        if (level <= 0f) return false
        val ha = max(1, a.height).toFloat()
        val hb = max(1, b.height).toFloat()
        val hMin = min(ha, hb)
        val hMax = max(ha, hb)
        val hAvg = (ha + hb) / 2f

        val gapX = max(0, max(a.left, b.left) - min(a.right, b.right)).toFloat()
        val gapY = max(0, max(a.top, b.top) - min(a.bottom, b.bottom)).toFloat()
        val overlapY = (min(a.bottom, b.bottom) - max(a.top, b.top)).toFloat()

        // Hai mẩu nằm trên cùng một hàng ngang.
        if (overlapY >= 0.5f * hMin) {
            return gapX <= 1.5f * level * hAvg
        }

        // Hai dòng xếp chồng trên/dưới: cỡ chữ phải tương đương và khoảng cách phải nhỏ.
        if (hMax / hMin > 1.6f + 0.6f * level) return false
        return gapY <= 1.0f * level * hAvg && gapX <= 1.0f * level * hAvg
    }

    /** Ghép các dòng trong một vùng theo thứ tự đọc: trên xuống dưới, trái sang phải. */
    fun buildText(lines: List<OcrLine>): String {
        if (lines.isEmpty()) return ""
        val sorted = lines.sortedWith(compareBy<OcrLine>({ it.box.top + it.box.height / 2 }, { it.box.left }))
        val rows = mutableListOf<MutableList<OcrLine>>()
        var rowBox: Box? = null
        for (line in sorted) {
            val current = rowBox
            if (current != null && isSameRow(current, line.box)) {
                rows.last().add(line)
                rowBox = current.union(line.box)
            } else {
                rows.add(mutableListOf(line))
                rowBox = line.box
            }
        }
        return rows.joinToString("\n") { row ->
            row.sortedBy { it.box.left }.joinToString(" ") { it.text.trim() }
        }
    }

    private fun isSameRow(row: Box, box: Box): Boolean {
        val overlap = min(row.bottom, box.bottom) - max(row.top, box.top)
        return overlap >= 0.5f * min(row.height, box.height)
    }

    /** Sắp xếp các vùng để đánh số: từ trên xuống, vùng nào ngang hàng thì từ trái sang. */
    fun orderRegions(regions: List<TextRegion>): List<TextRegion> {
        val sorted = regions.sortedWith(compareBy<TextRegion>({ it.box.top }, { it.box.left }))
        val bands = mutableListOf<MutableList<TextRegion>>()
        for (region in sorted) {
            val first = bands.lastOrNull()?.first()
            if (first != null &&
                abs(region.box.top - first.box.top) <= 0.5f * min(first.box.height, region.box.height)
            ) {
                bands.last().add(region)
            } else {
                bands.add(mutableListOf(region))
            }
        }
        return bands.flatMap { band -> band.sortedBy { it.box.left } }
    }
}
