package com.cboard.keyboard.service

import android.content.Context
import android.inputmethodservice.InputMethodService
import android.inputmethodservice.Keyboard
import android.inputmethodservice.KeyboardView
import android.view.ContextThemeWrapper
import android.view.KeyEvent
import android.view.View
import com.cboard.keyboard.R
import com.cboard.keyboard.databinding.KeyboardMainBinding

class CBoardService : InputMethodService(), KeyboardView.OnKeyboardActionListener {

    private lateinit var binding: KeyboardMainBinding
    private lateinit var keyboard: Keyboard
    private lateinit var themeManager: ThemeManager
    private var isCaps = false
    private var isEmojiView = false

    override fun onCreateInputView(): View {
        val themedContext = ContextThemeWrapper(this, R.style.Theme_CBoard)
        val themedInflater = layoutInflater.cloneInContext(themedContext)

        themeManager = ThemeManager(this)
        binding = KeyboardMainBinding.inflate(themedInflater)
        
        // Apply custom background if exists
        themeManager.getCustomBackgroundPath()?.let { _ ->
            // binding.root.setBackground(Drawable.createFromPath(path))
        }

        // Floating mode logic (simplified for project structure)
        if (themeManager.isFloatingModeEnabled()) {
            // Adjust layout parameters for floating/PIP effect
        }

        keyboard = Keyboard(themedContext, R.xml.qwerty)
        
        binding.keyboardView.keyboard = keyboard
        binding.keyboardView.setOnKeyboardActionListener(this)
        
        setupButtons()
        
        return binding.root
    }

    private fun setupButtons() {
        binding.btnClipboard.setOnClickListener {
            // Handle clipboard panel
        }
        
        binding.btnEmoji.setOnClickListener {
            toggleEmojiPanel()
        }
    }

    private fun toggleEmojiPanel() {
        isEmojiView = !isEmojiView
        if (isEmojiView) {
            // In a real implementation, we would replace the keyboard view with an emoji grid
            // For this project, we'll simulate the logic
            binding.keyboardView.visibility = View.GONE
            // show emoji panel layout here
        } else {
            binding.keyboardView.visibility = View.VISIBLE
        }
    }

    fun onEmojiSelected(emoji: String) {
        currentInputConnection?.commitText(emoji, 1)
    }

    override fun onKey(primaryCode: Int, keyCodes: IntArray?) {
        val ic = currentInputConnection ?: return
        
        when (primaryCode) {
            Keyboard.KEYCODE_DELETE -> {
                ic.deleteSurroundingText(1, 0)
            }
            Keyboard.KEYCODE_SHIFT -> {
                isCaps = !isCaps
                keyboard.isShifted = isCaps
                binding.keyboardView.invalidateAllKeys()
            }
            Keyboard.KEYCODE_DONE -> {
                ic.sendKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_ENTER))
            }
            else -> {
                var code = primaryCode.toChar()
                if (Character.isLetter(code) && isCaps) {
                    code = Character.toUpperCase(code)
                }
                ic.commitText(code.toString(), 1)
            }
        }
    }

    override fun onPress(primaryCode: Int) {}
    override fun onRelease(primaryCode: Int) {}
    override fun onText(text: CharSequence?) {
        currentInputConnection?.commitText(text, 1)
    }
    override fun swipeLeft() {}
    override fun swipeRight() {}
    override fun swipeDown() {}
    override fun swipeUp() {}

    // Clase auxiliar incluida para evitar errores si no existe ThemeManager.kt en el proyecto
    private class ThemeManager(private val context: Context) {
        private val prefs = context.getSharedPreferences("cboard_prefs", Context.MODE_PRIVATE)
        fun getCustomBackgroundPath(): String? = prefs.getString("bg_path", null)
        fun isFloatingModeEnabled(): Boolean = prefs.getBoolean("floating_mode", false)
    }
}
