package com.cboard.keyboard.utils

import android.content.Context
import android.content.SharedPreferences
import androidx.preference.PreferenceManager

class ThemeManager(private val context: Context) {
    private val prefs: SharedPreferences = PreferenceManager.getDefaultSharedPreferences(context)

    enum class KeyboardTheme {
        MINIMAL, FUTURIST, NEON, PASTEL, VIBRANT, DARK_OLED, FOREST, OCEAN, RETRO, WOOD,
        CYBERPUNK, GLASS, MATERIAL_YOU, GOLD, MATRIX, SAKURA, COFFEE, MIDNIGHT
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

    fun isFloatingModeEnabled(): Boolean {
        return prefs.getBoolean("floating_mode", false)
    }

    fun setFloatingMode(enabled: Boolean) {
        prefs.edit().putBoolean("floating_mode", enabled).apply()
    }

    fun getCustomBackgroundPath(): String? {
        return prefs.getString("custom_background_path", null)
    }

    fun setCustomBackgroundPath(path: String?) {
        prefs.edit().putString("custom_background_path", path).apply()
    }
}
