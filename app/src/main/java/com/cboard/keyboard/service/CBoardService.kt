package com.cboard.keyboard.service

import android.inputmethodservice.InputMethodService
import android.inputmethodservice.Keyboard
import android.inputmethodservice.KeyboardView
import android.view.KeyEvent
import android.view.View
import android.view.inputmethod.EditorInfo
import com.cboard.keyboard.R
import com.cboard.keyboard.databinding.KeyboardMainBinding

class CBoardService : InputMethodService(), KeyboardView.OnKeyboardActionListener {

    private lateinit var binding: KeyboardMainBinding
    private lateinit var keyboard: Keyboard
    private var isCaps = false

    override fun onCreateInputView(): View {
        binding = KeyboardMainBinding.inflate(layoutInflater)
        keyboard = Keyboard(this, R.xml.qwerty)
        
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
            // Handle emoji panel
        }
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
}
