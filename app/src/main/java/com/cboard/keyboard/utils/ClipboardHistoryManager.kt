package com.cboard.keyboard.utils

import android.content.Context
import java.io.File

class ClipboardHistoryManager(private val context: Context) {
    private val historyFile = File(context.filesDir, "clipboard_history.txt")

    fun addToHistory(text: String) {
        if (text.isBlank()) return
        
        val currentHistory = getHistory()
        // Check if text already exists in history to avoid duplicates
        if (currentHistory.contains(text)) return

        historyFile.appendText("$text\n")
    }

    fun getHistory(): List<String> {
        if (!historyFile.exists()) return emptyList()
        return historyFile.readLines().filter { it.isNotBlank() }
    }

    fun clearHistory() {
        if (historyFile.exists()) {
            historyFile.delete()
        }
    }

    fun exportHistoryToPublicFolder(): String? {
        if (!historyFile.exists()) return null
        
        return try {
            val exportDir = File(context.getExternalFilesDir(null), "C-Board_Exports")
            if (!exportDir.exists()) exportDir.mkdirs()
            
            val timestamp = System.currentTimeMillis()
            val exportFile = File(exportDir, "clipboard_export_$timestamp.txt")
            
            historyFile.copyTo(exportFile, overwrite = true)
            exportFile.absolutePath
        } catch (e: Exception) {
            e.printStackTrace()
            null
        }
    }
}
