package com.cboard.keyboard.settings

import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.view.inputmethod.InputMethodManager
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.cboard.keyboard.R
import com.cboard.keyboard.databinding.ActivitySettingsBinding
import com.cboard.keyboard.utils.ClipboardHistoryManager

class SettingsActivity : AppCompatActivity() {

    private lateinit var binding: ActivitySettingsBinding
    private lateinit var clipboardManager: ClipboardHistoryManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivitySettingsBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        clipboardManager = ClipboardHistoryManager(this)
        val themeManager = com.cboard.keyboard.utils.ThemeManager(this)

        binding.switchFloatingMode.isChecked = themeManager.isFloatingModeEnabled()
        binding.switchFloatingMode.setOnCheckedChangeListener { _, isChecked ->
            themeManager.setFloatingMode(isChecked)
            Toast.makeText(this, "Modo flotante ${if (isChecked) "activado" else "desactivado"}", Toast.LENGTH_SHORT).show()
        }

        binding.btnSelectBgImage.setOnClickListener {
            // In a real app, this would open an image picker
            Toast.makeText(this, "Selecciona una imagen de tu galería (Simulado)", Toast.LENGTH_SHORT).show()
        }

        binding.btnEnableKeyboard.setOnClickListener {
            val intent = Intent(Settings.ACTION_INPUT_METHOD_SETTINGS)
            startActivity(intent)
        }

        binding.btnSelectKeyboard.setOnClickListener {
            val imm = getSystemService(INPUT_METHOD_SERVICE) as InputMethodManager
            imm.showInputMethodPicker()
        }

        binding.btnExportHistory.setOnClickListener {
            val path = clipboardManager.exportHistoryToPublicFolder()
            if (path != null) {
                Toast.makeText(this, getString(R.string.export_success, path), Toast.LENGTH_LONG).show()
            } else {
                Toast.makeText(this, "Error al exportar o historial vacío", Toast.LENGTH_SHORT).show()
            }
        }
    }
}
