# API Integration & Data Contract

> **Current reality:** The existing repository has **no backend server, no REST/GraphQL API, no database, no authentication, no sessions, and no RBAC/permissions**. It is a 100% static, offline-first study guide.

Accordingly, **Phase 6** verifies the offline bundled data layer rather than inventing a backend or adding unused HTTP/auth dependencies (`dio`, `flutter_secure_storage`, token interceptors, etc.).

---

## 1. Existing External Calls

The only external request in the existing repository is an optional CSS font fetch in `index.html` line 5:
- `https://fonts.googleapis.com/css2?family=Gabarito:wght@500;700;800&family=Figtree:wght@400;500;600&display=swap`

In the Flutter migration, fonts are bundled locally in `assets/fonts/`, so the app makes **zero network requests** at runtime.

---

## 2. Local Data Contract (`assets/data/study_data.json`)

Generated deterministically by `tool/extract_data.js` from the untouched root files and loaded via `rootBundle.loadString('assets/data/study_data.json')`:

```json
{
  "schemaVersion": 1,
  "sourceMeta": {
    "title": "Semester VIII mind maps",
    "subtitle": "SPPU BE Artificial Intelligence and Data Science, 2020 course",
    "disclaimer": "Model answers written by Claude, not an official SPPU marking scheme. Question wording is condensed."
  },
  "markBuckets": [
    { "id": 1, "min": 8, "max": 99, "label": "8 marks and above" },
    { "id": 2, "min": 6, "max": 7, "label": "6 to 7 marks" },
    { "id": 3, "min": 1, "max": 5, "label": "Up to 5 marks" }
  ],
  "subjects": [
    {
      "id": "ci",
      "navLabel": "Computational Intelligence",
      "group": "Compulsory",
      "fullTitle": "Computational Intelligence",
      "subtitle": "417530. In-Sem 30, End-Sem 70, 3 credits",
      "units": [
        {
          "index": 1,
          "name": "Introduction to CI",
          "meta": "6",
          "outcome": "CO1",
          "topics": [
            { "title": "Foundations", "leaves": ["Introduction to CI", "..."] }
          ]
        }
      ],
      "concepts": [
        { "unit": 1, "blocks": [ /* ContentBlock[] */ ] }
      ],
      "questions": [
        {
          "index": 0,
          "marks": 5,
          "unit": 1,
          "askedRaw": ["In-Sem 2024: 5"],
          "text": "...",
          "blocks": [ /* ContentBlock[] */ ]
        }
      ],
      "inSemPapers": [
        {
          "id": "2025",
          "groups": [
            { "questionNo": 1, "parts": [{ "questionIndex": 1, "marks": 8 }] }
          ]
        }
      ],
      "endSemPapers": [
        {
          "id": "Oct 2025",
          "warning": null,
          "groups": [ /* 8 groups, 4 OR pairs */ ]
        }
      ]
    }
  ]
}
```

### `ContentBlock` types

| `type` | Fields | Source syntax |
|---|---|---|
| `"paragraph"` | `spans: InlineSpan[]` | plain line |
| `"list"` | `items: InlineSpan[][]` | consecutive `- ` lines |
| `"table"` | `headers: InlineSpan[][]`, `rows: InlineSpan[][][]` | consecutive `\| ` lines |
| `"flow"` | `steps: InlineSpan[][]` | `> ` line split on ` > ` |
| `"formula"` | `spans: InlineSpan[]` | `= ` line |

Each `InlineSpan` is `{ "text": string, "bold": boolean }` (preserving existing `**bold**` formatting without HTML parsing).

---

## 3. Extractor Validation Assertions

`tool/extract_data.js` must fail with non-zero exit code if any baseline count or invariant breaks:
- `subjects.length === 12`
- Total units `=== 72`, topics `=== 338`, leaves `=== 1020`
- Total concepts `=== 36` (6 × 6 subjects with notes)
- Total questions `=== 293` (`ci`: 44, `dc`: 56, `bda`: 45, `dl`: 39, `bi`: 61, `rl`: 48)
- `inSemPapers` total `=== 10`, `endSemPapers` total `=== 18`
- Every `PaperPart.questionIndex` is in `0..questions.length-1`
- Every In-Sem group sums to `15`; every End-Sem group sums to `17` or `18`
- Emits non-fatal warnings for the documented Phase 1 anomalies (`ci25`/`dl25` duplicates, `ci May 2024` Q4 dup `q[23]`, `rl Oct 2025` Q8 dup `q[35]`, 64 empty `askedRaw` entries, unit clamping cases).

---

## 4. Authentication, Security & Secrets

- **Auth / RBAC:** None required; all study content is public and bundled locally.
- **Secrets:** Zero API keys, service-role credentials, tokens, or `.env` files exist or are needed.
- **Safety:** Replacing `innerHTML` string assembly with typed `ContentBlock` widgets removes any HTML injection surface.

---

## 5. Future Remote Backend Path (Not Implemented Today)

If a backend (e.g., user progress sync, bookmarks, admin content CMS, or auth) is requested later:
1. Define the backend API contract (auth, endpoints, versioning, caching/ETag for offline fallback).
2. Add `dio` (+ `flutter_secure_storage` only if auth tokens are introduced) and a `RemoteStudyRepository` behind the existing `StudyRepository` boundary.
3. Never commit secrets into the Flutter app; keep `assets/data/study_data.json` as offline fallback.
