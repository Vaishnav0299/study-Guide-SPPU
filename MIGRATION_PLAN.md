# Migration Plan

**Source system:** Static offline HTML/JS study guide (8 files, `369,527` bytes, no backend/auth/DB).  
**Status:** Phases 1–4, 6, and 7 automated checks complete; Phase 5 visual browser QA pending Chrome remote debugging; Phase 8 Web release built (Android APK/AAB blocked on missing `C:\Android\sdk`; iOS requires macOS/Xcode).

---

## 1. Migration Strategy

1. **Zero destructive edits:** All 8 original root files remain untouched until Flutter parity is verified.
2. **Single-source data extraction (no blind JS-to-Dart copy):** A deterministic Node script (`tool/extract_data.js`, run with already-installed Node v24) reads `index.html` and the 6 `.js` files, parses `M`, `NOTES`, `P`, and `E`, validates all counts and cross-references, and writes `assets/data/study_data.json`.
3. **Structured block AST in JSON:** Convert line-oriented markup (`- `, `| `, `> `, `= `, paragraph, `**bold**`) into typed JSON blocks during extraction so Dart renders strongly typed models without fragile string parsing at runtime.
4. **Type-safe runtime logic:** Reimplement `pick()` and `exam()` as pure Dart functions in `exam_logic.dart`, fixing unsafe JS patterns (`Math.max(...[])` returning `-Infinity`, mixed string/number `yr` state) while preserving visible behavior.
5. **Incremental, verified phases:** Each phase ends with objective verification before moving on; no feature is marked complete without running its checks.

---

## 2. Explicit Decisions for Phase 1 Data Anomalies

To avoid silently inventing or erasing study content, extraction preserves original records and indices verbatim while documenting each anomaly:

| Anomaly found in Phase 1 | Planned handling |
|---|---|
| `E.ci['May 2025'] === E.ci['Oct 2025']` (`ci25`) and `E.dl['May 2025'] === E.dl['Oct 2025']` (`dl25`) | **Preserve verbatim** + emit extractor warning; do not alter paper list without user confirmation. |
| `E.ci['May 2024']` Q4 repeats `q[23]` twice (`23:6 23:6 29:5`) | **Preserve verbatim** + emit warning; keep part labels `a)`, `b)`, `c)`. |
| `E.rl['Oct 2025']` Q8 repeats `q[35]` twice (`35:6 36:6 35:5`) | **Preserve verbatim** + emit warning. |
| 64 questions with empty `asked` field (`dc`: 13, `bda`: 18, `bi`: 26, `rl`: 7) | **Derive End-Sem `asked` from `PAPERS.E`**, matching `index.html`'s `pick('end')` behavior. Assert 0 orphaned questions. |
| `ci q[4]` tagged Unit 3 (In-Sem + End-Sem); `rl q[8]`, `rl q[12]` tagged In-Sem only (Unit 2) yet referenced in `E.rl['Oct 2025']` | **Preserve `pick()` unit clamping rule** (`in` unit > 2 → 1; `end` unit < 3 → 3) in `exam_logic.dart` with an explicit code comment explaining why. |
| `pick()` computes `Math.max(...[])` = `-Infinity` for out-of-exam questions | **Fix in Dart:** filter to questions with non-empty `asked` for that exam type before computing `maxMarks` (null-safe, never `-Infinity`). |
| `yr` mixes `0` and string session names | **Fix in Dart:** use `String? selectedPaper` (`null` = "By marks"). |
| `labs` prints `"1 credit in the scheme table (the course page prints 02)"` | **Preserve verbatim** as syllabus note. |
| `dc` May 2025 mixes units across Q5–Q8 | **Preserve warning banner verbatim** in `exam_view.dart`. |
| `<meta name="claude:search">` phrasing quirk | Not surfaced in app UI; update copy cleanly in `web/index.html`. |

---

## 3. Execution Phases

| Phase | Scope | Key deliverables | Exit criteria | Status |
|---|---|---|---|---|
| **Phase 1** | Repository Audit | Evidence-based audit artifact (`phase1_repository_audit.md`) | All 8 files inspected, counts verified, blockers listed, user approved | **Done** |
| **Phase 2** | Migration Planning | `FLUTTER_ARCHITECTURE.md`, `MIGRATION_PLAN.md`, `MODULE_MAPPING.md`, `API_INTEGRATION.md`, `SETUP_GUIDE.md`, `TESTING.md`, `DEPLOYMENT.md` | Docs accurate, consistent with real repo (no invented backend/auth) | **Done** (`20e2994`) |
| **Phase 3** | Flutter Foundation | Flutter 3.50.4 / Dart 3.14.4 scaffold, `pubspec.yaml` (`flutter_riverpod`, `go_router`), `tool/extract_data.js`, `assets/data/study_data.json`, 9 `.ttf` fonts, Material 3 theme, GoRouter, `RichBlockRenderer`, `.github/workflows/ci.yml` | `node tool/extract_data.js --check` passes; `flutter analyze` clean; `flutter test` green | **Done** (`7d8292f`) |
| **Phase 4** | Module Migration | `exam_logic.dart`, `StudyShell`, `MindMapView` (`CustomPainter`), `ConceptsView`, `ExamView`, `QuestionCard`, unit/widget/integration tests | Parity across all 12 views; `flutter test` green; Web build green | **Done** (`a687299`) |
| **Phase 5** | Web Implementation | Responsive layouts (`390px`–`1440px`), `web/index.html`, `web/manifest.json`, legacy `#id` redirects, automated overflow tests | Automated responsive tests passed; **live browser visual QA pending** (Chrome `DevToolsActivePort` disabled) | **Automated done / Visual QA pending** |
| **Phase 6** | Backend / Data Layer Integration | Verified offline `StudyRepository` asset loading, schema validation, error handling (backend/API/auth/RBAC confirmed N/A) | `node tool/extract_data.js --check` + unit/integration tests pass; zero runtime network calls | **Done (offline-only)** |
| **Phase 7** | Testing | `node tool/extract_data.js --check`, `flutter analyze --no-fatal-infos`, `flutter test` (24/24) | Zero errors/warnings, 24/24 tests pass; manual visual checklist still open | **Automated done** |
| **Phase 8** | Production Readiness | `flutter build web --release --base-href "/study-Guide-SPPU/"` (Wasm dry run succeeded), Android APK/AAB, iOS IPA, verification report | Web release built; Android blocked on missing `C:\Android\sdk`; iOS unavailable on Windows | **Web done / Mobile blocked** |

---

## 4. Assumptions Applied Pending User Override

Because Phase 1 was approved without overriding the open questions, Phase 2 proceeds with the most conservative defaults aligned to your rules:
1. **No backend, auth, RBAC, or `Dio` layer** (none exist in source).
2. **Preserve existing paper/question anomalies verbatim** and emit extractor warnings (never silently rewrite exam records).
3. **Minimal scope:** 1:1 parity with `index.html`, plus only the explicitly requested Material 3 light/dark theme toggle and GoRouter query-param deep linking. (Client-side search is listed as an optional Phase 4 add-on if requested.)

---

## 5. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Flutter/Dart & Android SDK not installed locally | Blocks Phases 3–8 compilation, tests, and builds | Follow [SETUP_GUIDE.md](SETUP_GUIDE.md) (`winget`/`choco` install + `flutter doctor`). |
| iOS build impossible on Windows host | Cannot generate IPA locally | Use macOS machine or CI (e.g., GitHub Actions `macos-latest`) when iOS artifact is needed. |
| Missing math glyphs on Flutter Web CanvasKit | `□` tofu boxes in formulas | Bundle `NotoSansMath-400.ttf` in `fontFamilyFallback`; Devanagari examples are Romanized during extraction so no Devanagari font is needed. |
| Wide mind-map trees overflowing narrow widths | Poor readability on phones/tablets | Preserve the 3-tier responsive layout (`two` / `one` / `tall`) with `InteractiveViewer` optional only if needed on very wide trees. |
| Data drift between original JS files and extracted JSON | Mismatched answers during migration | Keep `tool/extract_data.js` deterministic with hard assertions on totals (`12`/`72`/`338`/`1020`/`36`/`293`/`10`/`18`). |
