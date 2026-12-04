# Mobile App Architecture Plan (mirror of web FRONTEND_ARCHITECTURE.md)

Scope: `Revolutic-Invoice-Mobile-App` (Expo / React Native) only. Backend is not touched.
Goal: same structure and rules as the web frontend, **no change to behaviour or styling**.

## 1. Current state (gaps vs web)

| Area | Web | Mobile today |
|------|-----|--------------|
| Routes | `app/` pages only render one feature component | Same idea (expo-router), but some screens may hold logic |
| API calls | Made directly inside custom hooks (`features/<x>/api/` folders exist but are empty) | Mixed: hooks and some components |
| `features/<x>/helpers/` | One function per file | Named `utils/`, multi-export files |
| `components/`, `hooks/` grouping | Grouped by purpose (form/list/details/email/preview) | Flat folders |
| `hooks/` shared | `ui/ session/ data/ files/` | `hooks/common` only |
| `lib/` | `lib/api` + `lib/utils` | Flat files (`api.ts`, `csv.ts`, `money.ts`, `toast.ts`...) |
| Types | One file per domain, `index.ts` re-exports | `types/index.ts` per feature |
| Missing features | - | `portal`, `landing` (skip: web-only), `expenses/projects/quotes/reports/time-tracking` have no `hooks/` |
| Quality gate / tests | ESLint boundaries, vitest | None |

## 2. Target structure

```
app/                         routes only: one screen component per route (expo-router)
features/<name>/
  components/<group>/        form/, list/, details/, email/, preview/
  hooks/<group>/             one hook per file (useXList, useXForm, useXDetails)
  helpers/<group>/           one function per file (renamed from utils/)
  types/                     one file per domain; index.ts re-exports
components/
  ui/                        generic RN building blocks (StandardButton, InputField, ...)
  layout/                    Sidebar, splash
  providers/                 Organization, Sidebar contexts
  records/                   shared list/detail/form parts
hooks/
  ui/  session/  data/  files/
lib/
  api/                       axios instance (+ auth token interceptor), SWR fetcher/keys only
  utils/                     money, csv, sortRows, confirmDelete, toast, fileSystem
  native/                    activeOrg, authToken (SecureStore), IP/base-url config
```

Rules (same as web, plus mobile specifics):
- A feature never imports another feature's `components/` or `hooks/`.
- Screens contain no data fetching or business logic.
- No separate API layer. Components never call `axios`; the custom hook that needs data/mutation calls the shared axios client from `lib/api` itself.
- Naming: components `PascalCase.tsx`, hooks `useX.ts`, rest `camelCase.ts`; imports via `@/`.
- Native-only code (SecureStore, FileSystem, Print, DocumentPicker, Google Sign-In) stays in `lib/native` or feature `helpers`, never inside pure logic.
- Pure logic (invoice totals, payment allocation, formatters) must be identical to web: copy from web, do not rewrite.

## 3. Phases (one phase = one reviewable pass)

| # | Phase | Work | Risk |
|---|-------|------|------|
| 0 | Baseline | Zip backup (excl. node_modules, android), run `npx tsc --noEmit` and `expo lint` to record current errors | None |
| 1 | Types | Split big per-feature `types/index.ts` into one file per domain, re-export from `index.ts`; align type names with web | Very low |
| 2 | Helpers + lib | Rename `utils` -> `helpers`, split multi-export files; reorganize `lib/` into `api/ utils/ native/`; scripted import rewrite | Low |
| 3 | Component folders | Group components into `form/ list/ details/ email/ preview/` per feature | Low |
| 4 | Hooks | Split `hooks/common` into `ui/ session/ data/ files/`; group feature hooks; break up oversized hooks | Medium |
| 5 | API into hooks | No new api folder. Move any axios/SWR call found in components or screens into the feature's custom hook (list/form/details/actions); type responses in the hook; generic `swrFetcher` (no `any`) | Medium |
| 6 | Missing hooks | Move logic out of screens/components for expenses, projects, quotes, reports, time-tracking into hooks (match web hooks 1:1) | Medium |
| 7 | Feature parity check | Compare web routes vs mobile screens (templates, settings/portal, placeholders, statements, sales-receipts); list what to add or intentionally skip | Low |
| 8 | Quality gate | ESLint: no `axios` in components/screens, no cross-feature imports, `no-explicit-any`; add `typecheck` + `lint` scripts | Low |
| 9 | Tests | Vitest/Jest for money logic (totals, allocation, formatters) shared with web | Low |

Order: 0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9.

## 4. Safety rules (every phase)

1. Backup before the phase.
2. Move/split with scripts, not by hand.
3. After the phase: `npx tsc --noEmit` and `expo lint` pass; app boots with `expo start`.
4. No behaviour or style edits during cleanup; note bugs separately.
5. Stop after each phase for review.

## 5. Definition of done

- Folder layout and import rules match web.
- All requests live inside custom hooks (none in components/screens); no `any` in responses.
- No folder with more than ~12 files without sub-grouping.
- `tsc` and `expo lint` clean; boundary rules enforced by lint.
- README documents structure, scripts and env vars (API base URL, Google client IDs).

## 6. Out of scope

- Visual/UX changes, NativeWind restyle.
- Web-only features (landing, marketing pages).
- Backend changes.

## 7. Phase 7 result: web routes vs mobile screens

Covered on mobile (new/edit are modal forms, not separate routes): customers, expenses, invoices (+email, preview), items, payments (+email, preview), projects, quotes (+email, preview), reports, time-tracking, profile (settings/profile), dashboard (home), organizations, notifications.

| Web route | Mobile | Decision |
|-----------|--------|----------|
| customers/[id]/statement/email | Missing | Add (small: email form, reuse `useQuoteEmail` pattern) |
| sales-receipts | Missing | Add after checking web page; likely list + details like payments |
| templates (list/new/edit/[id]) | Only `TemplatePicker` + `DocumentPreview` | Skip full editor on phone; keep picker. Revisit if needed |
| settings/placeholders | Missing | Skip for now (admin/config screen) |
| settings/portal | Missing | Skip for now (admin/config screen) |
| portal/* (customer portal) | Missing | Skip (separate customer-facing site) |
| landing, about, privacy, terms, resources, industries, customers-stories | Missing | Skip (marketing, web-only) |
