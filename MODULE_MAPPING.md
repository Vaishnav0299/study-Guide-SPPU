# Module Mapping

Complete mapping of every existing asset, function, and UI component in the repository to its planned Flutter implementation.

**Status legend:** `Planned` = specified for Phases 3–5 (not yet implemented because Flutter/Dart SDK is not installed); `Keep` = retained untouched for parity and reference.

---

## 1. File-Level Mapping

| Existing component | Existing responsibility | Flutter implementation | Migration status |
|---|---|---|---|
| `README.md` | Offline usage instructions & Claude model-answer disclaimer | Retain as-is; surface disclaimer in `exam_view.dart` (already shown in UI) and update/link `SETUP_GUIDE.md` | Keep |
| `index.html` (CSS, L6–L69) | Light/dark `light-dark(...)` tokens, 6 unit accent colors `--c0..--c5`, responsive breakpoints, tab/table/flow/formula/accordion styles | `lib/app/theme/app_theme.dart`, `app_typography.dart`, `lib/core/utils/breakpoints.dart`, widget styles | Planned (Phase 3) |
| `index.html` (HTML shell, L1–L69) | Page header, subject nav/select, view tabs, `#map`/`#con`/`#exam` containers, Google Fonts link | `lib/features/study_guide/presentation/study_shell.dart`, `web/index.html`, bundled `assets/fonts/` | Planned (Phase 3–5) |
| `index.html` (`M`, L73–L495) | 12 syllabus trees (`overview`, `ci`, `dc`, `vr`, `bda`, `sdpd`, `dl`, `ar`, `bi`, `ism`, `rl`, `labs`): 72 units, 338 topics, 1,020 leaves | Extracted via `tool/extract_data.js` → `assets/data/study_data.json` → `Subject`, `Unit`, `Topic` in `models.dart` | Planned (Phase 3) |
| `index.html` (`P`, `E`, `ci25`, `dl25`, L531–L545) | 10 In-Sem paper specs (`P`) and 18 End-Sem paper specs (`E`, 16 unique) indexing into `NOTES` questions | Extracted into `assets/data/study_data.json` → `ExamPaper` / `PaperQuestion` / `PaperPart` in `models.dart` | Planned (Phase 3) |
| `index.html` (Parsers & renderer, L496–L565) | `parse()`, `read()`, `body()`, `inl()`, `esc()`, `draw()`, `show()`, `pick()`, `exam()`, `notes()`, event listeners, `hashchange`, `ResizeObserver` | `tool/extract_data.js`, `exam_logic.dart`, `study_providers.dart`, `app_router.dart`, `mind_map_view.dart`, `concepts_view.dart`, `exam_view.dart`, `rich_block_renderer.dart` | Planned (Phase 3–4) |
| `ci.js` | `window.NOTES.ci` — 6 concepts, 44 questions (417530 Computational Intelligence) | Extracted into `assets/data/study_data.json` (`subjects.ci.notes`) | Planned (Phase 3); original Keep |
| `dc.js` | `window.NOTES.dc` — 6 concepts, 56 questions, 13 empty `asked` (417531 Distributed Computing) | Extracted into `assets/data/study_data.json` (`subjects.dc.notes`) | Planned (Phase 3); original Keep |
| `bda.js` | `window.NOTES.bda` — 6 concepts, 45 questions, 18 empty `asked` (417532(B) Big Data Analytics) | Extracted into `assets/data/study_data.json` (`subjects.bda.notes`) | Planned (Phase 3); original Keep |
| `dl.js` | `window.NOTES.dl` — 6 concepts, 39 questions (417532(D) Deep Learning) | Extracted into `assets/data/study_data.json` (`subjects.dl.notes`) | Planned (Phase 3); original Keep |
| `bi.js` | `window.NOTES.bi` — 6 concepts, 61 questions, 26 empty `asked` (417533(B) Business Intelligence) | Extracted into `assets/data/study_data.json` (`subjects.bi.notes`) | Planned (Phase 3); original Keep |
| `rl.js` | `window.NOTES.rl` — 6 concepts, 48 questions, 7 empty `asked` (417533(D) Reinforcement Learning) | Extracted into `assets/data/study_data.json` (`subjects.rl.notes`) | Planned (Phase 3); original Keep |

---

## 2. JavaScript Function → Dart Equivalent

| Existing JS symbol (`index.html`) | Responsibility | Dart equivalent | Notes |
|---|---|---|---|
| `parse(s)` (L498) | Parse `# unit \| hours [\| CO]` and `topic :: leaf; leaf` DSL | `tool/extract_data.js` → `Unit` / `Topic` JSON | Validated once at extraction time |
| `read(id)` (L528) | Parse `@ unit` concepts and `? marks \| unit \| asked \| question` entries | `tool/extract_data.js` → `ConceptSection` / `Question` JSON | Preserves question indices for `P`/`E` lookups |
| `body(ls)` (L527) | Group `- `, `\| `, `> `, `= `, and plain lines into HTML blocks | `tool/extract_data.js` (typed `ContentBlock` AST) + `RichBlockRenderer` widget | No raw HTML string building |
| `inl(s)` / `esc(s)` (L496, L526) | Escape `&`, `<` and turn `**...**` into `<b>` | `TextSpan` list builder in `RichBlockRenderer` | Safe by construction (no HTML injection surface) |
| `pick(v)` (L547) | Filter questions by exam type (`in`/`end`), derive End-Sem provenance from `E`, compute max marks, clamp unit index | `buildExamQuestions(subject, examType)` in `exam_logic.dart` | Fixes `-Infinity` bug using non-empty filter |
| `exam()` (L548–L552) | Render either full paper layout (`Q1 or Q2`, `a/b/c`) or mark-bucket groups sorted by frequency desc then unit asc | `ExamView` + `filterAndGroupQuestions()` in `exam_logic.dart` | Uses `String? selectedPaper` (no mixed `0`/string) |
| `notes()` (L553–L559) | Toggle tabs visibility, render Concepts or Exam view header/disclaimer/filters | `StudyShell` + `ConceptsView` + `ExamView` | Keeps disclaimer and `dc` May 2025 note |
| `draw()` (L501–L513) | Choose `two`/`one`/`tall` mode and draw SVG Bézier / orthogonal connectors | `LayoutBuilder` + `MindMapPainter` (`CustomPainter`) in `mind_map_view.dart` | Redraws automatically on resize/branch toggle |
| `show(id)` (L514–L517) | Switch active subject, reset view state, rebuild DOM | `GoRouter` `/subject/:id` + `studyControllerProvider` | Supports full query-param deep linking |
| `hashchange` listener (L563) | Sync `location.hash` subject ID to `show()` | `GoRouter` + initial `#id` redirect on Web | Adds tab/paper/filter deep linking |
| `ResizeObserver` (L565) | Trigger `draw()` when `#map` resizes | Flutter `LayoutBuilder` + `CustomPainter.shouldRepaint` | Built into Flutter layout pipeline |

---

## 3. Existing HTML/CSS → Flutter Widget Mapping

| HTML / CSS element | Flutter widget |
|---|---|
| `<header>` + `h1` + subtitle | `SliverAppBar` / page header in `study_shell.dart` (+ Light/Dark/System icon button) |
| `<nav>` pill groups (`>1000px`) | Desktop sidebar / wrapped `ChoiceChip` groups in `study_shell.dart` |
| `<select id="pick">` (`<=1000px`) | Mobile `Drawer` or `DropdownMenu<String>` in `study_shell.dart` |
| `#tabs` (`Mind map`, `Concepts`, `In-Sem`, `End-Sem`) | Material 3 `TabBar` or `SegmentedButton` with semantic tab labels |
| `#all` (`Open/Close all branches`) | `FilledButton` / `FilledButton.tonal` |
| `#map` `.root`, `.u`, `.t`, `.l` | Decorated `Container` / `InkWell` cards with unit accent color `c0..c5` & `Semantics(expanded: ...)` |
| `#map svg path` | `CustomPaint` + `MindMapPainter` |
| `#con` `.cu` section | Responsive `LayoutBuilder` (`Row` 2-col `>700px`, `Column` `<=700px`) |
| `.txt .f` formula box | Tinted rounded `Container` + `SingleChildScrollView(scrollDirection: Axis.horizontal)` + `SelectableText` |
| `.txt .w` step-flow list | `Wrap` of bordered rounded badges separated by `→` icon/text |
| `.sc table` | `SingleChildScrollView(scrollDirection: Axis.horizontal)` + styled `Table` / `DataTable` |
| `.fl` filter bar | `Wrap` of `ChoiceChip` / `FilterChip` + `DropdownMenu` + `Open/Close all answers` button |
| `<details>` / `<summary>` | Custom `QuestionCard` (`AnimatedSize` + `InkWell` header with marks badge, question, unit/paper caption, `+/-` icon) |
| `:root[data-theme=light\|dark]` | `ThemeData(colorScheme: ..., brightness: ...)` + `ThemeMode` provider |

---

## 4. Requested Items Not Applicable (Nothing to Migrate)

| Requested item | Reason |
|---|---|
| Backend service / REST API / Dio client | No backend or API exists in repository |
| Database schema / migrations | No database exists in repository |
| Login / logout / session / RBAC / token storage | No authentication or authorization exists in repository |
| Pagination | Largest question list in any subject is 61 items (`bi`) |
