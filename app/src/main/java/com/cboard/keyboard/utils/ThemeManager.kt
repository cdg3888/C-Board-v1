package com.cboard.keyboard.utils

import android.content.Context
import android.content.SharedPreferences
import androidx.preference.PreferenceManager

class ThemeManager(private val context: Context) {
    private val prefs: SharedPreferences = PreferenceManager.getDefaultSharedPreferences(context)

    enum class KeyboardTheme {
        MINIMAL, FUTURIST, NEON, PASTEL, VIBRANT, DARK_OLED, FOREST, OCEAN, RETRO, WOOD
    }

    enum class KeyShape {
        ROUNDED, CAPSULE, HEXAGONAL
    }

    fun getCurrentTheme(): KeyboardTheme {
        val themeStr = prefs.getString("keyboard_theme", KeyboardTheme.MINIMAL.name)
        return KeyboardTheme.valueOf(themeStr ?: KeyboardTheme.MINIMAL.name)
    }

    fun getKeyShape(): KeyShape {
        val shapeStr = prefs.getString("key_shape", KeyShape.ROUNDED.name)
        return KeyShape.valueOf(shapeStr ?: KeyShape.ROUNDED.name)
    }
}
