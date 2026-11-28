package com.trichvanban.app.ocr

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TextGrouperTest {

    private fun line(text: String, l: Int, t: Int, r: Int, b: Int, block: Int = -1) =
        OcrLine(text, Box(l, t, r, b), block)

    @Test
    fun movieFrame_sceneTextAndSubtitle_areSeparateRegions() {
        val lines = listOf(
            // Phụ đề hai dòng, máy nhận thành hai đoạn khác nhau
            line("Em chờ anh mãi.", 650, 960, 1250, 1010, block = 2),
            line("Anh đi đâu vậy?", 600, 900, 1300, 950, block = 1),
            // Chữ trên biển hiệu giữa cảnh phim
            line("QUÁN CÀ PHÊ", 800, 300, 1100, 360, block = 0),
        )
        val regions = TextGrouper.group(lines)
        assertEquals(2, regions.size)
        assertEquals("QUÁN CÀ PHÊ", regions[0].text)
        assertEquals("Anh đi đâu vậy?\nEm chờ anh mãi.", regions[1].text)
        assertEquals(Box(600, 900, 1300, 1010), regions[1].box)
    }

    @Test
    fun twoColumnsFarApart_areSeparate() {
        val lines = listOf(
            line("Cột trái dòng 1", 50, 100, 400, 130, 0),
            line("Cột trái dòng 2", 50, 140, 400, 170, 1),
            line("Cột phải dòng 1", 900, 100, 1250, 130, 2),
            line("Cột phải dòng 2", 900, 140, 1250, 170, 3),
        )
        val regions = TextGrouper.group(lines)
        assertEquals(2, regions.size)
        assertEquals("Cột trái dòng 1\nCột trái dòng 2", regions[0].text)
        assertEquals("Cột phải dòng 1\nCột phải dòng 2", regions[1].text)
    }

    @Test
    fun piecesOnSameRow_areJoinedWithSpace() {
        val lines = listOf(
            line("chào", 175, 100, 250, 130, 1),
            line("Xin", 100, 100, 160, 130, 0),
        )
        val regions = TextGrouper.group(lines)
        assertEquals(1, regions.size)
        assertEquals("Xin chào", regions[0].text)
    }

    @Test
    fun levelZero_keepsOriginalBlocks() {
        val lines = listOf(
            line("Dòng một", 100, 100, 400, 130, 0),
            line("Dòng hai", 100, 140, 400, 170, 1),
        )
        assertEquals(2, TextGrouper.group(lines, 0f).size)
        assertEquals(1, TextGrouper.group(lines, 1f).size)
    }

    @Test
    fun higherLevel_mergesFartherParagraphs() {
        val lines = listOf(
            line("Đoạn một", 100, 100, 400, 130, 0),
            line("Đoạn hai", 100, 190, 400, 220, 1), // cách 60px ~ 2 lần chiều cao chữ
        )
        assertEquals(2, TextGrouper.group(lines, 1f).size)
        assertEquals(1, TextGrouper.group(lines, 3f).size)
    }

    @Test
    fun regionsAreNumberedTopToBottomThenLeftToRight() {
        val lines = listOf(
            line("C", 100, 800, 200, 830, 2),
            line("B", 900, 102, 1000, 132, 1),
            line("A", 100, 100, 200, 130, 0),
        )
        val texts = TextGrouper.group(lines).map { it.text }
        assertEquals(listOf("A", "B", "C"), texts)
    }

    @Test
    fun blankAndEmptyInput_giveNoRegions() {
        assertTrue(TextGrouper.group(emptyList()).isEmpty())
        assertTrue(TextGrouper.group(listOf(line("  ", 0, 0, 10, 10))).isEmpty())
    }
}
