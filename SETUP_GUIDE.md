# Setup Guide

## 1. Current Local Environment (Verified 2026-12-26)

| Tool | Status | Path / Version |
|---|---|---|
| Node.js | Installed | `C:\Program Files\nodejs\node.exe` (`v24.12.0`) |
| Python | Installed | `C:\Program Files\Python313\python.exe` |
| JDK | Installed | Eclipse Adoptium `jdk-17.0.21` |
| Git | Installed | `C:\Program Files\Git\cmd\git.exe` (`2.52.0.windows.1`) |
| Chrome | Installed | `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| Edge | Installed | `C:\Program Files\Microsoft\Edge\Application\msedge.exe` |
| `winget` / `choco` | Installed | Available for SDK setup |
| **Flutter SDK** | **Missing** | Not on `PATH` or standard dirs (`fvm`, `scoop` not found) |
| **Dart SDK** | **Missing** | Bundled with Flutter SDK once installed |
| **Android SDK** | **Missing** | `%LOCALAPPDATA%\Android\Sdk` not found |
| **Xcode / macOS** | **Unavailable** | Windows host — iOS builds require macOS |

---

## 2. Run the Existing System (Works Right Now)

No server, install, or internet connection required:
1. Keep all 8 original files together in the repository root.
2. Open `index.html` in Chrome, Edge, or Firefox (fonts fall back cleanly offline).

---

## 3. Install Required SDKs (Windows)

### Flutter SDK
Note: `Google.Flutter` is **not** available in `winget` (verified 2026-12-26). Use either Chocolatey (Admin shell) or the official git clone (no Admin required, path without spaces):
```powershell
# Option 1: Official git clone (no Admin required)
git clone --branch stable https://github.com/flutter/flutter.git C:\src\flutter

# Option 2: Chocolatey (requires elevated Admin shell)
choco install flutter -y
```
Then add `C:\src\flutter\bin` to your user `PATH` and open a new terminal.

### Android SDK (for Android builds & emulators)
Install Android Studio (simplest) or Android Command-Line Tools:
```powershell
winget install --id Google.AndroidStudio -e
```
Open Android Studio once to download the Android SDK, platform-tools, build-tools, and an API level + emulator image (optional if testing on a physical device). Then accept licenses:
```powershell
flutter doctor --android-licenses
flutter doctor -v
```
JDK 17 is already installed on this machine.

### Verify Web Target
Chrome is already installed; `flutter doctor -v` should detect it as a Web device (`chrome`).

---

## 4. Planned Commands (Phases 3–8, Once Flutter Is Installed)

```powershell
# 1. Extract and validate data from the untouched original JS/HTML files
node tool/extract_data.js

# 2. Fetch Dart/Flutter dependencies
flutter pub get

# 3. Static analysis
flutter analyze

# 4. Run tests
flutter test

# 5. Run Web app (Chrome)
flutter run -d chrome

# 6. Run Mobile app (connected Android device or running emulator)
flutter run

# 7. Production builds
flutter build web --release
flutter build apk --release
flutter build appbundle --release
```

### iOS (macOS only)
On a macOS host with Xcode and CocoaPods:
```bash
flutter pub get
flutter build ios --release
```

---

## 5. Offline Font Setup (Phase 3)

Download and place into `assets/fonts/` (declared in `pubspec.yaml`):
- `Gabarito` (weights 500, 700, 800)
- `Figtree` (weights 400, 500, 600)
- Math fallback font (`NotoSansMath-Regular.ttf` / `NotoSansMath-400.ttf`) so math symbols render reliably offline across Android, iOS, and Flutter Web CanvasKit. Devanagari fonts are not needed because the two Hindi NLP examples are Romanized in `tool/extract_data.js`.
