// https://docs.expo.dev/guides/using-eslint/
/* global __dirname */
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const fs = require('fs');
const path = require('path');

const features = fs
  .readdirSync(path.join(__dirname, 'features'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

// A feature never imports another feature's components/ or hooks/ (shared pieces go to components/, hooks/ or lib/).
// "warn" until the existing cross-feature imports are moved to shared folders.
const crossFeatureRules = features.map((name) => ({
  files: [`features/${name}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'warn',
      {
        patterns: [
          {
            group: features.filter((f) => f !== name).flatMap((f) => [`@/features/${f}/components/*`, `@/features/${f}/hooks/*`]),
            message: "A feature must not import another feature's components or hooks. Move shared code to components/, hooks/ or lib/.",
          },
        ],
      },
    ],
  },
}));

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'android/*', '.expo/*'],
  },
  // Requests live inside custom hooks: no axios in screens or components.
  {
    files: ['app/**/*.{ts,tsx}', 'features/*/components/**/*.{ts,tsx}', 'components/ui/**/*.{ts,tsx}', 'components/records/**/*.{ts,tsx}', 'components/layout/**/*.{ts,tsx}'],
    rules: {
      // no-restricted-syntax (not no-restricted-imports) so it does not clash with the cross-feature rule below.
      'no-restricted-syntax': [
        'error',
        {
          selector: "ImportDeclaration[source.value='axios'], ImportDeclaration[source.value='@/lib/api']",
          message: 'Call the API from a custom hook, not from a component or screen.',
        },
      ],
    },
  },
  ...crossFeatureRules,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
]);
