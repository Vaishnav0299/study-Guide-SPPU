# Deployment Guide

## 1. Existing Static Web App (Available Now)

Because the existing repository is 100% static (`index.html` + 6 `.js` files + `README.md`), it deploys directly with zero build step on:
- **GitHub Pages:** Repo settings → Pages → Deploy from branch `main`, folder `/ (root)`.
- **Any static host** (Netlify, Cloudflare Pages, Vercel, local file extraction): serve the 8 root files from the same directory.

---

## 2. Flutter Web Production Deployment (Phase 8)

Once Flutter SDK is installed and Phase 7 passes:
```powershell
node tool/extract_data.js
flutter pub get
flutter analyze
flutter test
flutter build web --release
```
Output directory: `build/web/`.

### Hosting notes
- **Deep linking (SPA fallback):** If using path URL strategy (`usePathUrlStrategy()`), configure your host to rewrite unknown paths (e.g., `/subject/dl`) to `/index.html`. On **GitHub Pages** (which lacks server-side rewrites), keep GoRouter's **default hash URL strategy** (`/#/subject/dl`) and pass `--base-href "/study-Guide-SPPU/"` when building:
  ```powershell
  flutter build web --release --base-href "/study-Guide-SPPU/"
  ```
- **Offline assets:** Confirm `assets/data/study_data.json` and `assets/fonts/` are included inside `build/web/assets/`.
- **Backward compatibility:** Do not overwrite the root `index.html` with `build/web/index.html` until parity is verified; deploy Flutter Web from `build/web/` (e.g., via GitHub Actions `gh-pages` branch).

---

## 3. Android Production Deployment (Phase 8)

Requires Flutter SDK + Android SDK + release keystore (never commit keystore or passwords to git):
```powershell
# APK (direct install / sideload)
flutter build apk --release

# App Bundle (Google Play Console)
flutter build appbundle --release
```
Outputs:
- `build/app/outputs/flutter-apk/app-release.apk`
- `build/app/outputs/bundle/release/app-release.aab`

Store signing properties in an untracked `android/key.properties` file and add it to `.gitignore`.

---

## 4. iOS Production Deployment

Cannot be built on this Windows machine (requires macOS + Xcode + Apple Developer signing). Run on a macOS workstation or CI runner (`macos-latest`):
```bash
flutter pub get
flutter build ipa --release
```

---

## 5. Backend / Database Deployment

**N/A.** There is no backend server, database, migration script, or secret environment variable to deploy.
