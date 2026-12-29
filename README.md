# Semester VIII Study Guide (SPPU BE AI & DS)

**Live Flutter Web app:** https://vaishnav0299.github.io/study-Guide-SPPU/

Interactive mind maps, unit concepts, and In-Sem / End-Sem exam model answers for the SPPU BE Artificial Intelligence and Data Science Semester VIII (2020 course) syllabus — built with **Flutter (Mobile + Responsive Web)** and **100% offline data** (no backend, database, or login).

### Highlights
- **Dark theme by default** (toggleable `dark → light → system`) with 6 unit accent colors and `#15151A` splash background on Web.
- **12 syllabus mind maps** (responsive two-sided, one-sided, and stacked layouts with `CustomPainter` connectors).
- **6 theory subjects** (`CI`, `DC`, `BDA`, `DL`, `BI`, `RL`) with unit concepts, In-Sem/End-Sem views (by marks or full OR-pair papers), filters, and offline keyword search.
- **Lean offline bundle:** Hindi/Devanagari font assets removed (~431 KB smaller); the two NLP translation examples are Romanized during extraction while keeping source `.js` files intact.
- **Deep linking** via GoRouter (`/subject/:id?tab=&paper=&marks=&unit=`, plus legacy `#<id>` redirect).

### Run Locally (Flutter)
```powershell
node tool/extract_data.js --check
flutter pub get
flutter analyze --no-fatal-infos
flutter test
flutter run -d chrome
```
For Android APK/AAB builds and SDK installation, see [SETUP_GUIDE.md](SETUP_GUIDE.md).

### CI & Builds
- **CI** (`.github/workflows/ci.yml`): data drift check, analyzer, tests, and Web release build on pushes/PRs.
- **Deploy Web** (`.github/workflows/deploy-web.yml`): publishes `build/web` to GitHub Pages on pushes to `main`.
- **Build Android APK** (`.github/workflows/build-android.yml`): builds a debug-signed release APK artifact (`study-guide-sppu-release-apk`).

### Documentation
- [FLUTTER_ARCHITECTURE.md](FLUTTER_ARCHITECTURE.md) · [MIGRATION_PLAN.md](MIGRATION_PLAN.md) · [MODULE_MAPPING.md](MODULE_MAPPING.md)
- [API_INTEGRATION.md](API_INTEGRATION.md) · [SETUP_GUIDE.md](SETUP_GUIDE.md) · [TESTING.md](TESTING.md) · [DEPLOYMENT.md](DEPLOYMENT.md)

---

### Original Offline HTML/JS Guide (Kept Intact)

Semester VIII mind maps and exam answers
SPPU BE Artificial Intelligence and Data Science, 2020 course

HOW TO OPEN
1. Extract (unzip) the whole folder first.
2. Open index.html in Chrome, Edge or Firefox.
Keep all the files together in one folder, or the answers will not load.
It works without internet; only the fonts look plainer.

The answers are model answers written by Claude, not an official SPPU
marking scheme. Question wording is condensed.
