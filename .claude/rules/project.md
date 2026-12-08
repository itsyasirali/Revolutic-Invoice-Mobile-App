# InvoiceSmarty mobile: project facts

General standards come from the global `~/.claude/rules/stack-*.md`. Product features and API facts are in the web repo's `.claude/rules/project.md`. This file holds what is specific to the mobile app.

## Libraries in use

Do not add a library that duplicates one of these.

| Area | Libraries |
|---|---|
| Core | expo ~54, react-native 0.81, react 19.1, expo-router 6, typescript 5.9, expo-dev-client (not Expo Go) |
| Styling | nativewind 4 (tailwindcss 3), @expo/vector-icons, Roboto font, expo-linear-gradient |
| Data | axios, swr, @react-native-async-storage/async-storage, date-fns |
| Auth | expo-secure-store, @react-native-google-signin/google-signin |
| UI and input | react-native-keyboard-controller, reanimated, worklets, gesture-handler, safe-area-context, screens, datetimepicker, svg, webview, render-html |
| Files | expo-file-system, expo-document-picker, expo-print, custom Android module `InvoiceFiles` |

## Folder structure

```
app/                  routes: auth, index (intro), (main)/<section>
features/<name>/      components/ helpers/ hooks/ types/
components/ui/        InputField, SearchableDropdown, StandardModal, KeyboardScrollView, KeyboardLift, headers
components/records/   RecordList, RecordCard, RecordDetails, FormParts, CommentsCard
components/layout/    Sidebar
components/providers/ OrganizationContext, SidebarContext
hooks/common/         data/ ui/
lib/                  api/ (axios), native/ (authToken, activeOrg, fileSystem), utils/, colors.js
types/, data/
android/              committed native project
```

## Conventions

- Keyboard: scrolling forms use `KeyboardScrollView`; fixed or list containers use `KeyboardLift`; modals use `StandardModal` (it lifts itself). Do not use React Native's `KeyboardAvoidingView`.
- Text fields use `InputField`, pickers use `SearchableDropdown` or `DateTimeField`.
- Placeholders read "Enter ..." for text fields and "Select ..." for dropdowns.
- Colors come from `lib/colors.js` and match the web. Screens are white; cards have a `border-slate-200` border.
- Never run `expo prebuild --clean`: it removes the custom native code.
- `.env` holds only `EXPO_PUBLIC_API_URL` and `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`.
- Type check: `npm run typecheck`.
