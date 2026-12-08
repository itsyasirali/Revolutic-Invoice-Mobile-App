# Mobile App Architecture (Expo)

Describes the app as it is built. Libraries and conventions are in `.claude/rules/project.md`. The API is the same one the web uses.

## 1. Structure

```
app/                 expo-router: index (intro), auth, (main)/<section>
features/<name>/     components/ hooks/ helpers/ types/
components/          ui/ records/ layout/ providers/
hooks/common/        data/ ui/
lib/                 api/ (axios), native/ (token, active organization, files), utils/, colors.js
types/, data/
android/             committed native project with the InvoiceFiles module
```

## 2. Screens

Home, customers (details, statement, statement email), items, quotes, invoices, payments (with email and preview), projects, expenses, time tracking, reports, notifications, organizations, organization setup, settings (profile, password). Most add and edit forms are modals, not routes.

Not on mobile: template editor, placeholders, the customer portal site and marketing pages.

## 3. Data and auth

- `lib/api` is the shared axios client. Base URL: `EXPO_PUBLIC_API_URL`. It adds the Bearer token and `x-organization-id`, shares identical GET requests, caches them for 3 seconds and clears the session on 401.
- The token is stored with expo-secure-store.
- Lists mostly use `hooks/common/data/useRecordList`; some hooks use SWR.
- Business calculations come from the API.

## 4. Rules

- Requests live in custom hooks; ESLint blocks axios in screens and components.
- A feature does not import another feature's components or hooks (lint warning for now).
- Keyboard: `KeyboardScrollView` for scrolling forms, `KeyboardLift` for lists and fixed containers, `StandardModal` for sheets.
- Colors from `lib/colors.js`, matching the web.

## 5. Running

- A development build is required (`npm run android`), not Expo Go. Then `npm start`.
- The phone must reach the API: use the computer's network address in `.env`.
- Never run `expo prebuild --clean`.
- Checks: `npm run typecheck`, `npm run lint`.

## 6. Known gaps

- No automated tests.
- Some cross-feature imports and `any` types remain.
- Request logging with `console.log` is still in `lib/api`.
