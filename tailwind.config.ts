import type { Config } from "tailwindcss";

/**
 * Theme-aware colour. `dark` is the literal the dark design has always used;
 * it is the CSS fallback, so dark mode needs no variables of its own and
 * cannot drift. Light Mode sets `--pg-<token>-rgb` once, in globals.css.
 */
const themed = (token: string, dark: string) => `rgb(var(--pg-${token}-rgb, ${dark}) / <alpha-value>)`;

/** Text: Light raises translucent text so it keeps AA contrast on white. */
const themedText = (token: string, dark: string) =>
  `rgb(var(--pg-${token}-rgb, ${dark}) / calc(<alpha-value> * var(--pg-text-gain, 1)))`;

/** Hairlines drawn in low-alpha white need more presence on a light page. */
const themedLine = (token: string, dark: string) =>
  `rgb(var(--pg-${token}-rgb, ${dark}) / calc(<alpha-value> * var(--pg-${token}-gain, 1)))`;

/** Panels: Light lowers their alpha so the page shows through as glass. */
const themedGlass = (token: string, dark: string) =>
  `rgb(var(--pg-${token}-rgb, ${dark}) / calc(<alpha-value> * var(--pg-glass-gain, 1)))`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: themed("bg-primary", "10 14 20"),
          secondary: themed("bg-secondary", "16 21 29"),
          elevated: themed("bg-elevated", "22 28 38"),
        },
        charcoal: {
          DEFAULT: "#1A1F28",
          light: "#242B36",
        },
        gold: {
          DEFAULT: "rgb(var(--pg-accent-rgb) / <alpha-value>)",
          bright: "rgb(var(--pg-accent-bright-rgb) / <alpha-value>)",
          muted: "rgb(var(--pg-accent-muted-rgb) / <alpha-value>)",
        },
        accent: {
          primary: "rgb(var(--pg-accent-rgb) / <alpha-value>)",
          bright: "rgb(var(--pg-accent-bright-rgb) / <alpha-value>)",
        },
        metallic: {
          1: "rgb(var(--pg-metallic-1-rgb) / <alpha-value>)",
          2: "rgb(var(--pg-metallic-2-rgb) / <alpha-value>)",
        },
        warmwhite: "rgb(var(--pg-text-primary-rgb) / <alpha-value>)",
        text: {
          primary: "rgb(var(--pg-text-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--pg-text-secondary-rgb) / <alpha-value>)",
          tertiary: themed("text-subtle", "107 114 128"),
        },
        whatsapp: "#25D366",
      },
      // Palette shades used directly in components, re-declared per property
      // so e.g. blue-300 can be a readable text colour and a soft line.
      textColor: {
        // The accent stays bright for fills and lines; as text Light deepens it.
        gold: {
          DEFAULT: "rgb(var(--pg-text-link-rgb, var(--pg-accent-rgb)) / <alpha-value>)",
          bright: "rgb(var(--pg-text-link-rgb, var(--pg-accent-bright-rgb)) / <alpha-value>)",
        },
        accent: {
          primary: "rgb(var(--pg-text-link-rgb, var(--pg-accent-rgb)) / <alpha-value>)",
          bright: "rgb(var(--pg-text-link-rgb, var(--pg-accent-bright-rgb)) / <alpha-value>)",
        },
        white: themedText("text-strong", "255 255 255"),
        slate: {
          100: themedText("text-strong", "241 245 249"),
          200: themedText("text-strong", "226 232 240"),
          300: themedText("text-muted", "203 213 225"),
          400: themedText("text-muted", "148 163 184"),
          500: themedText("text-subtle", "100 116 139"),
        },
        blue: {
          50: themedText("text-accent-strong", "239 246 255"),
          100: themedText("text-accent-strong", "219 234 254"),
          200: themedText("text-accent-strong", "191 219 254"),
          300: themedText("text-accent", "147 197 253"),
        },
        red: {
          100: themedText("text-danger", "254 226 226"),
          200: themedText("text-danger", "254 202 202"),
          300: themedText("text-danger", "252 165 165"),
          400: themedText("text-danger", "248 113 113"),
        },
        rose: {
          200: themedText("text-danger", "254 205 211"),
          300: themedText("text-danger", "253 164 175"),
        },
        emerald: {
          200: themedText("text-success", "167 243 208"),
          300: themedText("text-success", "110 231 183"),
          400: themedText("text-success", "52 211 153"),
        },
        amber: {
          100: themedText("text-warning", "254 243 199"),
          200: themedText("text-warning", "253 230 138"),
        },
        // `text-bg-primary` is the label colour on solid accent buttons.
        bg: { primary: themedText("on-accent", "10 14 20") },
      },
      backgroundColor: {
        // Page-coloured panels: Light thins them into glass.
        bg: {
          primary: themedGlass("bg-primary", "10 14 20"),
          secondary: themedGlass("bg-secondary", "16 21 29"),
        },
        white: themed("tint", "255 255 255"),
        blue: {
          100: themed("fill-accent", "219 234 254"),
          200: themed("fill-accent", "191 219 254"),
          300: themed("fill-accent", "147 197 253"),
          400: themed("fill-accent", "96 165 250"),
          500: themed("fill-accent", "59 130 246"),
        },
        emerald: { 400: themed("fill-success", "52 211 153") },
        red: { 950: themed("fill-danger", "69 10 10") },
      },
      borderColor: {
        white: themedLine("line", "255 255 255"),
        blue: {
          100: themed("line-accent", "219 234 254"),
          200: themed("line-accent", "191 219 254"),
          300: themed("line-accent", "147 197 253"),
        },
      },
      ringColor: {
        white: themed("text-strong", "255 255 255"),
        blue: {
          200: themed("text-accent", "191 219 254"),
          300: themed("text-accent", "147 197 253"),
          400: themed("text-accent", "96 165 250"),
        },
      },
      gradientColorStops: {
        blue: {
          200: themed("line-accent", "191 219 254"),
          300: themed("line-accent", "147 197 253"),
          400: themed("line-accent", "96 165 250"),
          500: themed("btn-wide-via", "59 130 246"),
          600: themed("btn-wide-from", "37 99 235"),
        },
        slate: { 700: themed("badge-from", "51 65 85") },
        cyan: { 400: themed("btn-wide-to", "34 211 238") },
      },
      fontFamily: {
        // Luxury serif for headings in LTR (English) contexts — resolves
        // to Tajawal in RTL (Arabic) contexts via --font-heading-active,
        // since DM Serif Display has no Arabic glyph coverage. See
        // app/[locale]/layout.tsx for how this variable is set per locale.
        // no Arabic glyph coverage, so without this override every
        // heading site-wide would silently fall back to the browser's
        // default Arabic font on the Arabic version of the site.
        heading: ["var(--font-heading-active)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        arabic: ["var(--font-tajawal)", "sans-serif"],
      },
      backdropBlur: {
        header: "16px",
      },
      transitionTimingFunction: {
        "premium-out": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "spin-slow-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "ring-breathe": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.06)" },
        },
        "rim-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.9" },
        },
        "drift-1": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(24px, -18px) scale(1.08)" },
        },
        "drift-2": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(-20px, 14px) scale(0.95)" },
        },
        "drift-3": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(14px, 20px) scale(1.05)" },
        },
        "grid-breathe": {
          "0%, 100%": { opacity: "0.03" },
          "50%": { opacity: "0.06" },
        },
        "gradient-shift": {
          "0%, 100%": { transform: "translate(-4%, -3%) rotate(0deg)" },
          "50%": { transform: "translate(4%, 3%) rotate(3deg)" },
        },
        "particle-float": {
          "0%, 100%": { transform: "translate(0, 0)", opacity: "0.3" },
          "50%": { transform: "translate(var(--px, 10px), var(--py, -14px))", opacity: "0.8" },
        },
        "bounce-chevron": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.6" },
          "50%": { transform: "translateY(6px)", opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 60s linear infinite",
        "spin-slow-reverse": "spin-slow-reverse 40s linear infinite",
        "ring-breathe": "ring-breathe 5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        "rim-pulse": "rim-pulse 4s ease-in-out infinite",
        "drift-1": "drift-1 16s ease-in-out infinite",
        "drift-2": "drift-2 20s ease-in-out infinite",
        "drift-3": "drift-3 13s ease-in-out infinite",
        "grid-breathe": "grid-breathe 12s ease-in-out infinite",
        "gradient-shift": "gradient-shift 70s ease-in-out infinite",
        "bounce-chevron": "bounce-chevron 1.5s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
