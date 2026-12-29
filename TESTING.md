# Testing Strategy

All verification is tied to real functionality in this repository. Tests requiring nonexistent infrastructure are marked **N/A**.

---

## 1. Test Matrix

| Layer | Tooling | What it verifies | Status |
|---|---|---|---|
| Data extraction integrity | `node tool/extract_data.js` | Counts (`12` subjects, `72` units, `338` topics, `1,020` leaves, `36` concepts, `293` questions, `10` In-Sem, `18` End-Sem), valid indices, group mark sums (`15` / `17–18`), no malformed blocks | Planned (Phase 3) |
| Static analysis | `flutter analyze` | Zero errors/warnings, strict lints | Blocked (Flutter SDK) |
| Unit tests | `flutter test test/unit` | JSON model parsing, Roman numeral helper, `buildExamQuestions()` (`pick()` parity, no `-Infinity`, unit clamping for `ci q[4]` & `rl q[8]`/`q[12]`, empty `askedRaw` derivation from `E`), mark-bucket filtering, frequency-desc/unit-asc sorting | Blocked (Flutter SDK) |
| Widget tests | `flutter test test/widget` | `RichBlockRenderer` (bold, bullets, tables, step flows, formulas, raw `<`/`&`, Romanized NLP text), `MindMapView` (branch toggle, unit toggle, open/close all, `two`/`one`/`tall` breakpoints), `ConceptsView` (2-col vs 1-col), `ExamView` (by-marks vs paper layout, search, `dc` May 2025 warning, `Q1 or Q2`, `a/b/c` parts, open/close all answers), Dark-default & Light themes, empty-filter state | Done |
| Navigation & deep-link tests | `flutter test test/integration` | GoRouter `/` → `/subject/ci`, unknown subject fallback, `?tab=`, `?paper=`, `?marks=`, `?unit=`, legacy `#dc` hash redirect | Blocked (Flutter SDK) |
| Responsive Web verification | Chrome DevTools (`390px`, `768px`, `1024px`, `1440px`) | Zero horizontal overflow outside scrollable tables/formulas, correct nav shell switch at `1000px`, mind-map switch at `640px` / `1120px`, offline mode (network disabled) | Blocked (Flutter SDK) |
| Android build smoke test | `flutter build apk --release` | Clean build; launch on emulator or physical device, verify offline rendering | Blocked (Flutter + Android SDK) |
| iOS build smoke test | `flutter build ios --release` | Clean build on macOS/Xcode | Unavailable on Windows host |
| Web production build | `flutter build web --release` | Clean build; serve `build/web` locally and verify deep links, refresh, offline fonts | Blocked (Flutter SDK) |
| API integration tests | — | **N/A** — no backend or API endpoints exist | N/A |
| Authentication / RBAC tests | — | **N/A** — no login, tokens, or permissions exist | N/A |

---

## 2. Manual Parity Checklist (Flutter vs. Original `index.html`)

Run side-by-side in Chrome once Phase 4–5 are built:
- [ ] All 12 subjects appear under their 5 groups (`Semester`, `Compulsory`, `Elective V`, `Elective VI`, `Labs`).
- [ ] Subjects without notes (`overview`, `vr`, `sdpd`, `ar`, `ism`, `labs`) hide the view tabs and show mind map only.
- [ ] Subjects with notes (`ci`, `dc`, `bda`, `dl`, `bi`, `rl`) show `Mind map`, `Concepts`, `In-Sem`, `End-Sem`.
- [ ] `Open all branches` / `Close all branches` matches leaf counts (`+N` badges) on every topic.
- [ ] `labs` shows the `"1 credit in the scheme table (the course page prints 02)"` note.
- [ ] `dc` End-Sem shows the May 2025 mixed-unit warning.
- [ ] `bda` and `bi` In-Sem show only `2024` paper; `ci`, `dc`, `dl`, `rl` show `2024` and `2025`.
- [ ] All 6 End-Sem views list `May 2024`, `May 2025`, and `Oct 2025` papers with OR pairs and `a/b/c` parts.
- [ ] `ci` (`"Mujhe sangeet pasand hai"`) and `dl` (`"Aap kaise hain?"`) Romanized examples and math formulas render without missing glyphs.
- [ ] Filtering End-Sem to an empty unit/mark combination shows the friendly empty-state message.
- [ ] Light and dark themes match contrast and 6 unit accent colors.
