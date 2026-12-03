const { colors } = require("./lib/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan files for classNames
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./features/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
    "./utils/**/*.{js,jsx,ts,tsx}",
    "./context/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Values come from lib/colors.js (single source for classNames and JS props)
      colors: {
        primary: {
          DEFAULT: colors.primary,
          light: colors.primary,
          dark: colors.primaryDark,
          soft: colors.primarySoft,
        },
        secondary: {
          DEFAULT: colors.secondary,
          dark: colors.secondaryDark,
        },
        brand: colors.brandDark,
        google: colors.google,
        background: colors.background,
        ink: colors.ink,
        muted: colors.muted,
        icon: colors.icon,
        line: colors.line,
        danger: { DEFAULT: colors.danger, dark: colors.dangerDark },
        success: colors.success,
        warning: colors.warning,
        scrim: colors.scrim,
        overlay: { DEFAULT: colors.overlay, strong: colors.overlayStrong },
      },
      fontFamily: {
        sans: ["Roboto_400Regular"],
      },
    },
  },
  plugins: [],
};
