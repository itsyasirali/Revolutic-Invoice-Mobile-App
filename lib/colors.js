// Single source of truth for app colors.
// Used by tailwind.config.js (className: bg-primary, text-muted ...) and by JS props (colors.primary).
const colors = {
  // Brand
  primary: '#1AA3FF',
  primaryDark: '#008be8',
  primarySoft: '#93d3ff',
  secondary: '#E07800',
  secondaryDark: '#A85C00',
  brandDark: '#075056',
  google: '#EA4335',

  // Surfaces
  background: '#E4EEF0',
  white: '#ffffff',
  scrim: 'rgba(0,0,0,0.1)',
  overlay: 'rgba(0,0,0,0.4)',
  overlayStrong: 'rgba(0,0,0,0.45)',
  whiteA: { 16: 'rgba(255,255,255,0.16)', 25: 'rgba(255,255,255,0.25)', 30: 'rgba(255,255,255,0.3)', 75: 'rgba(255,255,255,0.75)', 80: 'rgba(255,255,255,0.8)', 85: 'rgba(255,255,255,0.85)' },
  black: '#000000',

  // Semantic
  ink: '#1e293b',
  muted: '#64748b',
  icon: '#94a3b8',
  line: '#cbd5e1',
  danger: '#e11d48',
  dangerDark: '#dc2626',
  success: '#10b981',
  warning: '#f59e0b',

  // Palette shades used in JS props (same values as Tailwind defaults)
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' },
  gray: { 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 400: '#9ca3af', 500: '#6b7280', 700: '#374151', 800: '#1f2937' },
  red: { 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c' },
  emerald: { 50: '#ecfdf5', 500: '#10b981', 700: '#047857' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
  green: { 400: '#4ade80' },
  rose: { 50: '#fff1f2', 500: '#f43f5e' },
  indigo: { 50: '#eef2ff', 500: '#6366f1' },
  blue: { 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
  sky: { 500: '#0ea5e9' },
  teal: { 700: '#0f766e' },
  violet: { 500: '#8b5cf6' },
  purple: { 700: '#7e22ce' },
};

module.exports = { colors };
