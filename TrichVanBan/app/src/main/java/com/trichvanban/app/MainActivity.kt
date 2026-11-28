package com.trichvanban.app

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Bitmap
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.IntentCompat
import androidx.core.view.isVisible
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import com.canhub.cropper.CropImageContract
import com.canhub.cropper.CropImageContractOptions
import com.canhub.cropper.CropImageOptions
import com.canhub.cropper.CropImageView
import com.google.android.material.snackbar.Snackbar
import com.trichvanban.app.databinding.ActivityMainBinding
import com.trichvanban.app.databinding.ItemRegionBinding
import com.trichvanban.app.ocr.TextGrouper
import com.trichvanban.app.ocr.TextRegion
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import kotlin.math.roundToInt

@Suppress("DEPRECATION") // CropImageContract vẫn hoạt động tốt, chỉ bị thư viện đánh dấu là cũ
class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private val viewModel: MainViewModel by viewModels()
    private val prefs by lazy { getSharedPreferences("cai_dat", MODE_PRIVATE) }

    private var regions: List<TextRegion> = emptyList()
    private var regionCards: List<ItemRegionBinding> = emptyList()
    private var defaultStroke: ColorStateList? = null
    private var selected = -1

    // Ghi nhớ lần hiển thị trước để không vẽ lại khi không có gì thay đổi
    private var shownResult: OcrResult? = null
    private var shownBoxesMode: Boolean? = null
    private var shownLevel: Float? = null

    private val pickImage =
        registerForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
            if (uri != null) importImage(uri)
        }

    private val cropImage = registerForActivityResult(CropImageContract()) { result ->
        when {
            result.isSuccessful -> result.uriContent?.let { cropped ->
                viewModel.pendingSourceUri?.let { viewModel.sourceUri = it }
                viewModel.pendingSourceUri = null
                viewModel.process(cropped)
            }
            result.error != null -> showMessage(getString(R.string.error_crop))
        }
    }

    private val quickCapture =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { res ->
            val path = res.data?.getStringExtra(CameraActivity.EXTRA_PHOTO_PATH)
            if (res.resultCode == RESULT_OK && path != null) {
                val uri = Uri.fromFile(File(path))
                viewModel.sourceUri = uri
                // Chụp nhanh: nhận dạng ngay, không qua bước cắt (có thể "Cắt lại ảnh" sau)
                viewModel.process(uri)
            }
        }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupOptions()
        setupActions()

        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                launch { viewModel.state.collect { render(it) } }
                launch { viewModel.messages.collect { showMessage(it) } }
            }
        }

        if (savedInstanceState == null) handleShareIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleShareIntent(intent)
    }

    // ---------------- Tuỳ chọn ----------------

    private fun setupOptions() {
        val boxesMode = prefs.getBoolean(KEY_BOXES_MODE, true)
        binding.modeGroup.check(if (boxesMode) R.id.btnModeBoxes else R.id.btnModeAll)
        binding.mergeOptions.isVisible = boxesMode
        binding.modeGroup.addOnButtonCheckedListener { _, checkedId, isChecked ->
            if (!isChecked) return@addOnButtonCheckedListener
            val boxes = checkedId == R.id.btnModeBoxes
            prefs.edit().putBoolean(KEY_BOXES_MODE, boxes).apply()
            binding.mergeOptions.isVisible = boxes
            renderResults()
        }

        val script = Script.entries.getOrElse(prefs.getInt(KEY_SCRIPT, 0)) { Script.LATIN }
        viewModel.setScript(script)
        binding.langGroup.check(chipFor(script))
        binding.langGroup.setOnCheckedStateChangeListener { _, checkedIds ->
            val id = checkedIds.firstOrNull() ?: return@setOnCheckedStateChangeListener
            val chosen = scriptFor(id)
            prefs.edit().putInt(KEY_SCRIPT, chosen.ordinal).apply()
            viewModel.setScript(chosen)
        }

        val savedLevel = prefs.getFloat(KEY_MERGE_LEVEL, TextGrouper.DEFAULT_MERGE_LEVEL)
        binding.mergeSlider.value = ((savedLevel * 2).roundToInt() / 2f).coerceIn(0f, 3f)
        updateMergeLabel(binding.mergeSlider.value)
        binding.mergeSlider.addOnChangeListener { _, value, _ ->
            prefs.edit().putFloat(KEY_MERGE_LEVEL, value).apply()
            updateMergeLabel(value)
            renderResults()
        }

        binding.switchCrop.isChecked = prefs.getBoolean(KEY_CROP, true)
        binding.switchCrop.setOnCheckedChangeListener { _, checked ->
            prefs.edit().putBoolean(KEY_CROP, checked).apply()
        }
    }

    private fun updateMergeLabel(value: Float) {
        val names = resources.getStringArray(R.array.merge_levels)
        val index = (value * 2).roundToInt().coerceIn(0, names.size - 1)
        binding.mergeLabel.text = getString(R.string.merge_label, names[index])
    }

    private fun chipFor(script: Script) = when (script) {
        Script.LATIN -> R.id.chipLatin
        Script.CHINESE -> R.id.chipChinese
        Script.JAPANESE -> R.id.chipJapanese
        Script.KOREAN -> R.id.chipKorean
    }

    private fun scriptFor(chipId: Int) = when (chipId) {
        R.id.chipChinese -> Script.CHINESE
        R.id.chipJapanese -> Script.JAPANESE
        R.id.chipKorean -> Script.KOREAN
        else -> Script.LATIN
    }

    private fun isBoxesMode() = binding.modeGroup.checkedButtonId != R.id.btnModeAll

    // ---------------- Nút bấm ----------------

    private fun setupActions() {
        binding.btnPick.setOnClickListener {
            pickImage.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
        }
        binding.btnCamera.setOnClickListener {
            quickCapture.launch(Intent(this, CameraActivity::class.java))
        }
        binding.btnCopyAll.setOnClickListener {
            copyText(allText(), getString(R.string.all_text_title))
        }
        binding.resultImage.onBoxTapped = { index -> select(index, fromImage = true) }
        binding.toolbar.setOnMenuItemClickListener { item ->
            when (item.itemId) {
                R.id.action_recrop -> {
                    viewModel.sourceUri?.let { launchCrop(it) }
                    true
                }
                R.id.action_share -> {
                    shareAll()
                    true
                }
                R.id.action_clear -> {
                    viewModel.clear()
                    true
                }
                else -> false
            }
        }
    }

    private fun handleShareIntent(intent: Intent?) {
        if (intent?.action != Intent.ACTION_SEND) return
        if (intent.type?.startsWith("image/") != true) return
        val uri = IntentCompat.getParcelableExtra(intent, Intent.EXTRA_STREAM, Uri::class.java) ?: return
        importImage(uri)
    }

    /** Chép ảnh vào bộ nhớ tạm rồi cho vào bước cắt (hoặc nhận dạng luôn nếu đã tắt bước cắt). */
    private fun importImage(uri: Uri) {
        lifecycleScope.launch {
            val file = try {
                withContext(Dispatchers.IO) { ImageLoader.copyToCache(applicationContext, uri) }
            } catch (e: Exception) {
                showMessage(getString(R.string.error_open_image))
                return@launch
            }
            val fileUri = Uri.fromFile(file)
            if (binding.switchCrop.isChecked) {
                launchCrop(fileUri)
            } else {
                viewModel.sourceUri = fileUri
                viewModel.process(fileUri)
            }
        }
    }

    private fun launchCrop(uri: Uri) {
        viewModel.pendingSourceUri = uri
        val options = CropImageOptions(
            imageSourceIncludeGallery = false,
            imageSourceIncludeCamera = false,
            guidelines = CropImageView.Guidelines.ON,
            initialCropWindowPaddingRatio = 0f,
            activityTitle = getString(R.string.crop_title),
            cropMenuCropButtonTitle = getString(R.string.crop_done),
            outputCompressFormat = Bitmap.CompressFormat.JPEG,
            outputCompressQuality = 95,
            allowFlipping = false,
            activityBackgroundColor = Color.BLACK,
        )
        cropImage.launch(CropImageContractOptions(uri, options))
    }

    // ---------------- Hiển thị ----------------

    private fun render(state: MainViewModel.UiState) {
        binding.progress.isVisible = state.loading
        binding.statusText.isVisible = state.loading
        binding.btnPick.isEnabled = !state.loading
        binding.btnCamera.isEnabled = !state.loading

        val hasImage = state.displayBitmap != null
        binding.emptyState.isVisible = !hasImage
        binding.imageCard.isVisible = hasImage
        if (binding.resultImage.currentBitmap !== state.displayBitmap) {
            binding.resultImage.setImage(state.displayBitmap, state.imageWidth, state.imageHeight)
            shownResult = null
            shownBoxesMode = null
        }

        val menu = binding.toolbar.menu
        menu.findItem(R.id.action_recrop)?.isVisible = hasImage && viewModel.sourceUri != null
        menu.findItem(R.id.action_share)?.isVisible = state.result != null
        menu.findItem(R.id.action_clear)?.isVisible = hasImage

        renderResults()
    }

    private fun renderResults() {
        val result = viewModel.state.value.result
        val boxesMode = isBoxesMode()
        val level = binding.mergeSlider.value
        if (result === shownResult && boxesMode == shownBoxesMode && level == shownLevel) return
        shownResult = result
        shownBoxesMode = boxesMode
        shownLevel = level

        binding.resultContainer.removeAllViews()
        regionCards = emptyList()
        selected = -1
        binding.resultImage.selectedIndex = -1

        if (result == null) {
            regions = emptyList()
            binding.resultImage.setBoxes(emptyList(), emptyList())
            binding.resultHeader.isVisible = false
            binding.noTextMessage.isVisible = false
            binding.imageHint.isVisible = false
            return
        }

        regions = TextGrouper.group(result.lines, level)
        if (regions.isEmpty()) {
            binding.resultImage.setBoxes(emptyList(), emptyList())
            binding.resultHeader.isVisible = false
            binding.imageHint.isVisible = false
            binding.noTextMessage.isVisible = true
            return
        }

        binding.noTextMessage.isVisible = false
        binding.resultHeader.isVisible = true
        if (boxesMode) {
            binding.resultTitle.text = getString(R.string.found_regions, regions.size)
            binding.resultImage.setBoxes(regions.map { it.box }, regions.indices.map { colorFor(it) })
            binding.imageHint.isVisible = true
            regionCards = regions.mapIndexed { index, region -> addCard(index, region.text) }
        } else {
            binding.resultTitle.text = getString(R.string.all_text_title)
            binding.resultImage.setBoxes(emptyList(), emptyList())
            binding.imageHint.isVisible = false
            addCard(-1, allText())
        }
    }

    /** Thêm một thẻ kết quả. [index] = -1 là thẻ "Toàn bộ văn bản". */
    private fun addCard(index: Int, text: String): ItemRegionBinding {
        val item = ItemRegionBinding.inflate(layoutInflater, binding.resultContainer, false)
        if (defaultStroke == null) defaultStroke = item.root.strokeColorStateList
        val title: String
        if (index >= 0) {
            title = getString(R.string.region_title, index + 1)
            item.badge.text = (index + 1).toString()
            item.badge.backgroundTintList = ColorStateList.valueOf(colorFor(index))
            item.root.setOnClickListener { select(index, fromImage = false) }
        } else {
            title = getString(R.string.all_text_title)
            item.badge.isVisible = false
            item.root.isClickable = false
        }
        item.title.text = title
        item.text.text = text
        item.btnCopy.setOnClickListener { copyText(text, title) }
        binding.resultContainer.addView(item.root)
        return item
    }

    private fun select(index: Int, fromImage: Boolean) {
        selected = if (!fromImage && selected == index) -1 else index
        binding.resultImage.selectedIndex = selected
        val thick = (2 * resources.displayMetrics.density).roundToInt()
        val thin = (1 * resources.displayMetrics.density).roundToInt()
        regionCards.forEachIndexed { i, card ->
            val isSelected = i == selected
            card.root.strokeWidth = if (isSelected) thick else thin
            val stroke = if (isSelected) ColorStateList.valueOf(colorFor(i)) else defaultStroke
            stroke?.let { card.root.setStrokeColor(it) }
        }
        if (fromImage && selected in regionCards.indices) {
            val card = regionCards[selected].root
            binding.scroll.post {
                val y = binding.resultContainer.top + card.top - thick * 4
                binding.scroll.smoothScrollTo(0, y.coerceAtLeast(0))
            }
        }
    }

    // ---------------- Sao chép / chia sẻ ----------------

    private fun allText(): String = regions.joinToString("\n\n") { it.text }

    private fun copyText(text: String, label: String) {
        if (text.isBlank()) return
        val clipboard = getSystemService(CLIPBOARD_SERVICE) as ClipboardManager
        clipboard.setPrimaryClip(ClipData.newPlainText(label, text))
        Toast.makeText(this, getString(R.string.copied, label), Toast.LENGTH_SHORT).show()
    }

    private fun shareAll() {
        val text = allText()
        if (text.isBlank()) return
        val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
        startActivity(Intent.createChooser(send, getString(R.string.action_share)))
    }

    private fun showMessage(message: String) {
        Snackbar.make(binding.root, message, Snackbar.LENGTH_LONG)
            .setAnchorView(binding.bottomBar)
            .show()
    }

    companion object {
        private const val KEY_BOXES_MODE = "che_do_khung"
        private const val KEY_SCRIPT = "ngon_ngu"
        private const val KEY_MERGE_LEVEL = "muc_gop"
        private const val KEY_CROP = "cat_anh"

        private val BOX_COLORS = intArrayOf(
            0xFFE53935.toInt(), // đỏ
            0xFF1E88E5.toInt(), // xanh dương
            0xFF43A047.toInt(), // xanh lá
            0xFFFB8C00.toInt(), // cam
            0xFF8E24AA.toInt(), // tím
            0xFF00ACC1.toInt(), // xanh ngọc
            0xFFD81B60.toInt(), // hồng
            0xFF6D4C41.toInt(), // nâu
            0xFF3949AB.toInt(), // chàm
            0xFF7CB342.toInt(), // xanh nõn chuối
        )

        fun colorFor(index: Int): Int = BOX_COLORS[index % BOX_COLORS.size]
    }
}
