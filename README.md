# C-Board Keyboard Project

C-Board is a highly customizable, high-performance Android keyboard project designed for Android Studio Panda 3. It is optimized for low CPU and memory usage while providing a modern, Gboard-like experience.

## Features
- **Core Keyboard:** Full QWERTY support with Shift, Backspace, Enter, and Space.
- **Integrated Clipboard:** History of copied text accessible directly from the suggestion bar.
- **Themes & Styles:** Support for multiple themes (Minimal, Futurist, Neon, Pastel, Vibrant) and key shapes (Rounded, Capsule, Hexagonal).
- **Suggestion Bar:** Top bar for predictions, emojis, and clipboard access.
- **Optimized:** Lightweight code and flat layouts for maximum efficiency.

## Project Structure
- `app/src/main/java/com/cboard/keyboard/service/CBoardService.kt`: The main InputMethodService.
- `app/src/main/res/xml/qwerty.xml`: Keyboard layout definition.
- `app/src/main/res/layout/keyboard_main.xml`: The UI container for the keyboard.
- `app/src/main/java/com/cboard/keyboard/utils/`: Managers for themes and clipboard history.

## Compilation & Installation
1. **Open in Android Studio:** Open the root folder of this project in Android Studio Panda 3.
2. **Sync Gradle:** Ensure you have an active internet connection for the first sync to download dependencies (AndroidX, Material Components).
3. **Build APK:** Go to `Build > Build Bundle(s) / APK(s) > Build APK(s)`.
4. **Install:** Transfer the generated APK to your Android device and install it.
5. **Enable Keyboard:**
   - Open the C-Board app.
   - Click "Enable in Settings" and toggle C-Board to ON.
   - Click "Select C-Board" and choose it as your active input method.

## Offline Usage
Once the initial dependencies are downloaded by Gradle, the project can be compiled and modified entirely offline.

## Customization
To add new themes or shapes, modify `ThemeManager.kt` and add corresponding drawable selectors in `res/drawable/`.

---
Developed for high performance and maximum customizability.
