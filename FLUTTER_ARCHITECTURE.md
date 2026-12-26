# Flutter Architecture

**Target platforms:** Android, iOS (build requires macOS/Xcode), and Flutter Web (desktop, tablet, mobile browser) from one shared codebase.  
**Data mode:** 100% offline-first using bundled JSON generated from the untouched original files (`index.html`, `ci.js`, `dc.js`, `bda.js`, `dl.js`, `bi.js`, `rl.js`).  
**Backend / Auth / RBAC:** **None exist** in the source system, so this architecture intentionally omits `dio`, `flutter_secure_storage`, fake login screens, and empty auth stubs.

---

## 1. Architectural Choices

| Concern | Choice | Why |
|---|---|---|
| Framework | Flutter + Dart + Material 3 | Single codebase for Android, iOS, and responsive Web |
| State management | `flutter_riverpod` | Simple `FutureProvider` for asset loading + `NotifierProvider` for active view/filters/branch state/theme mode |
| Navigation | `go_router` (hash/path URL strategy on Web) | Deep linking to subject, tab, paper, unit, and mark-bucket filters |
| Data loading | `rootBundle` + JSON asset (`assets/data/study_data.json`) | Mirrors the original zero-server offline model (~370 KB source data); single source of truth |
| Rendering | Native Flutter widgets + `CustomPainter` for mind-map curves | Replaces raw `innerHTML` and SVG Bézier paths with type-safe, accessible widgets |
| Theming | Material 3 `ThemeData` (light + dark), `ThemeMode.system` default + optional toggle | Matches CSS `light-dark(...)` and `:root[data-theme=light|dark]` hooks in `index.html` |
| Persistence | None required initially | Original app has zero `localStorage`/cookie persistence; user-preference persistence (e.g., theme toggle) can be added only if requested |

---

## 2. Folder Structure

Trimmed to what the actual app uses (no empty `auth/`, `api/`, or `storage/` layers):

```text
lib/
  main.dart
  app/
    app.dart                     # MaterialApp.router, light/dark themes, ThemeMode
    router/
      app_router.dart            # GoRouter routes + query-param deep linking
    theme/
      app_theme.dart             # Material 3 color schemes + 6 unit accent colors (--c0..--c5)
      app_typography.dart        # Gabarito/Figtree + math & Devanagari fallback chain
  core/
    errors/
      app_failure.dart           # Asset load / JSON schema error wrapper
    utils/
      roman.dart                 # 1..6 -> I..VI helper (replaces R array)
      breakpoints.dart           # Shared layout breakpoints (<640, 640-999, 1000-1119, >=1120)
    widgets/
      rich_block_renderer.dart   # Renders paragraph, bullet, table, step-flow, formula, **bold**
      state_views.dart           # Loading, empty-filter, and error widgets
  features/
    study_guide/
      data/
        study_repository.dart    # Loads & validates assets/data/study_data.json via rootBundle
      domain/
        models.dart              # Subject, Unit, Topic, ConceptSection, Question, ExamPaper, ContentBlock
        exam_logic.dart          # Pure filter/sort/mark-bucket/paper-assembly logic (replaces pick())
      presentation/
        study_providers.dart     # Riverpod providers (data load, filters, expanded branches/answers, theme)
        study_shell.dart         # Adaptive nav: desktop sidebar/grouped pills + mobile drawer/dropdown
        mind_map_view.dart       # Responsive two-sided / one-sided / stacked tree + CustomPainter links
        concepts_view.dart       # Unit-by-unit concept summary grid (2-col >700px, 1-col <=700px)
        exam_view.dart           # In-Sem & End-Sem views (by-marks + exact paper layout + filters)
        question_card.dart       # Expandable answer tile (replaces <details>/<summary>)
assets/
  data/
    study_data.json              # Generated deterministically by tool/extract_data.js
  fonts/                         # Bundled Gabarito, Figtree (+ Noto fallback strategy; see §5)
tool/
  extract_data.js                # One-shot Node extractor reading untouched original 8 files
test/
  unit/                          # Models, markup parser, exam_logic, filter/sort/edge cases
  widget/                        # Mind map, concepts, exam view, themes, responsive layouts
  integration/                   # GoRouter deep links, full subject/tab/paper flows
```

All 8 original root files (`README.md`, `index.html`, `ci.js`, `dc.js`, `bda.js`, `dl.js`, `bi.js`, `rl.js`) stay intact until full parity is verified.

---

## 3. Routing & Deep Linking (`go_router`)

| Route | Purpose |
|---|---|
| `/` | Redirects to `/subject/ci` (matches `index.html` default `'ci'`) |
| `/subject/:id` | Opens subject (`overview`, `ci`, `dc`, `vr`, `bda`, `sdpd`, `dl`, `ar`, `bi`, `ism`, `rl`, `labs`); unknown ID falls back to `overview` or `ci` |
| `/subject/:id?tab=map\|con\|in\|end` | Selects active tab (falls back to `map` if subject has no notes) |
| `/subject/:id?tab=in&paper=2025` | Opens specific In-Sem paper (`2024`, `2025`) |
| `/subject/:id?tab=end&paper=May%202025` | Opens specific End-Sem paper (`May 2024`, `May 2025`, `Oct 2025`) |
| `/subject/:id?tab=end&marks=1&unit=3` | Opens End-Sem filtered by mark bucket (`1`=8+, `2`=6–7, `3`=up to 5) and unit (`3`–`6`) |

Backward compatibility on Flutter Web: support legacy hash fragments (`#ci`, `#dc`, etc.) on initial load by redirecting them to `/subject/<id>`.

---

## 4. Responsive Layout Breakpoints

Matches the existing CSS breakpoints in `index.html`:

| Width | Navigation shell | Mind map layout | Concepts grid |
|---|---|---|---|
| `>= 1120 px` | Desktop sidebar or grouped pill bar | Two-sided radial tree (`R` units left/right around centered root) | 2-column (`230px` unit title + content) |
| `1000–1119 px` | Grouped pill bar / collapsible rail | One-sided tree (root top-left, units stacked) | 2-column |
| `640–999 px` | Mobile drawer or dropdown picker | One-sided tree | 2-column (`>= 701px`) / 1-column (`<= 700px`) |
| `< 640 px` | Mobile drawer or dropdown picker | Vertical stacked list (`tall`) with orthogonal connectors | 1-column |

`CustomPainter` replaces SVG `<path>` generation and redraws automatically on layout/size changes (no manual `ResizeObserver` needed).

---

## 5. Theme, Typography & Offline Unicode Support

### Color tokens (preserved from `index.html`)

| Token | Light | Dark |
|---|---|---|
| Background | `#FFFFFF` | `#15151A` |
| Primary text | `#17171C` | `#F3F2EE` |
| Secondary text | `#5A5A66` | `#B1B0BA` |
| Divider / outline | `#D9D9E0` | `#3B3B46` |
| Unit 1 (`c0`) | `#D4264C` | `#FF7D97` |
| Unit 2 (`c1`) | `#1F5FD6` | `#82ADFF` |
| Unit 3 (`c2`) | `#B85400` | `#FFA65C` |
| Unit 4 (`c3`) | `#7A3FC9` | `#C39BFF` |
| Unit 5 (`c4`) | `#007A72` | `#4FD0C5` |
| Unit 6 (`c5`) | `#B0218F` | `#FF8CE0` |

### Font & script coverage

- Source uses **Gabarito** (500, 700, 800) for headings/nav/badges and **Figtree** (400, 500, 600) for body copy.
- Content contains Greek/math Unicode symbols (`Σ`, `∂`, `∇`, `∈`, `≤`, `≥`, `≈`, `√`, `⌊`, `⌋`, `⟨`, `⟩`, superscripts/subscripts, combining marks `̂`, `̃`, `̄`) and **Devanagari** examples in `ci.js` and `dl.js` (`"मुझे संगीत पसंद है"`, `"आप कैसे हैं?"`).
- Bundle `Gabarito` and `Figtree` locally in `assets/fonts/` for offline parity (never rely on runtime Google Fonts fetches), and configure `fontFamilyFallback` with a Devanagari/math-capable font (e.g., `Noto Sans Devanagari` + `Noto Sans Math` or system fallback on mobile, explicitly verifying on Flutter Web CanvasKit so no tofu boxes `□` appear).

---

## 6. Accessibility & Semantics

Fixes two small accessibility gaps from `index.html`:
- Mark mind-map unit buttons with `Semantics(expanded: ...)` (missing `aria-expanded` in original HTML).
- Use Material 3 `TabBar` / `SegmentedButton` with proper tab semantics instead of `role="group"` + `aria-pressed`.
- Respect `MediaQuery.disableAnimations` (matches `prefers-reduced-motion: reduce`).
- Minimum `44×44` dp touch targets on all buttons, pills, tabs, and accordion headers.
- Horizontal scroll containers for wide comparison tables (`| `) and formulas (`= `).

---

## 7. Extension Point If a Backend Is Added Later

`StudyRepository` isolates asset loading behind a single class returning immutable domain objects (`Future<StudyGuideData>`). If a real remote API or authentication is ever requested in the future, add a remote data source behind that repository without changing domain models or presentation widgets. Do **not** build unused HTTP/auth scaffolding today.
