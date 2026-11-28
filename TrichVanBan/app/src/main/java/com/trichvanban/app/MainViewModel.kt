package com.trichvanban.app

import android.app.Application
import android.graphics.Bitmap
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.receiveAsFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/** Giữ ảnh và kết quả nhận dạng, kể cả khi xoay màn hình. */
class MainViewModel(application: Application) : AndroidViewModel(application) {

    data class UiState(
        val loading: Boolean = false,
        val displayBitmap: Bitmap? = null,
        val imageWidth: Int = 0,
        val imageHeight: Int = 0,
        val result: OcrResult? = null,
    )

    private val _state = MutableStateFlow(UiState())
    val state: StateFlow<UiState> = _state.asStateFlow()

    private val _messages = Channel<String>(Channel.BUFFERED)
    val messages: Flow<String> = _messages.receiveAsFlow()

    /** Ảnh gốc (chưa cắt) để có thể cắt lại. */
    var sourceUri: Uri? = null

    /** Ảnh đang được cắt; chỉ trở thành ảnh gốc khi cắt xong. */
    var pendingSourceUri: Uri? = null

    var script: Script = Script.LATIN
        private set

    private var ocrBitmap: Bitmap? = null
    private var job: Job? = null

    fun setScript(newScript: Script) {
        if (newScript == script) return
        script = newScript
        val bitmap = ocrBitmap ?: return
        job?.cancel()
        job = viewModelScope.launch { recognize(bitmap) }
    }

    fun process(uri: Uri) {
        job?.cancel()
        job = viewModelScope.launch {
            _state.update { it.copy(loading = true) }
            val app = getApplication<Application>()
            val bitmap = try {
                withContext(Dispatchers.IO) { ImageLoader.decode(app, uri) }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Throwable) {
                _state.update { it.copy(loading = false) }
                _messages.send(app.getString(R.string.error_open_image))
                return@launch
            }
            ocrBitmap = bitmap
            val display = withContext(Dispatchers.Default) { ImageLoader.forDisplay(bitmap) }
            _state.value = UiState(
                loading = true,
                displayBitmap = display,
                imageWidth = bitmap.width,
                imageHeight = bitmap.height,
                result = null,
            )
            recognize(bitmap)
        }
    }

    private suspend fun recognize(bitmap: Bitmap) {
        _state.update { it.copy(loading = true, result = null) }
        try {
            val result = OcrEngine.recognize(bitmap, script)
            _state.update { it.copy(loading = false, result = result) }
        } catch (e: CancellationException) {
            throw e
        } catch (e: Throwable) {
            _state.update { it.copy(loading = false) }
            _messages.send(getApplication<Application>().getString(R.string.error_recognize))
        }
    }

    fun clear() {
        job?.cancel()
        ocrBitmap = null
        sourceUri = null
        _state.value = UiState()
    }
}
