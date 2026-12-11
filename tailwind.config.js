/** @type {import('tailwindcss').Config} */
// Dark "Pro page" world, modelled on apple.com: true black ground, #1d1d1f tiles,
// #f5f5f7 ink, Apple system blue for actions.
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#000000",
        subtle: "#0a0a0b",
        tile: "#161617",
        muted: "#1d1d1f",
        border: {
          DEFAULT: "#2c2c2e",
          strong: "#424245",
          subtle: "#1f1f21",
        },
        ink: {
          DEFAULT: "#f5f5f7",
          soft: "#d2d2d7",
        },
        text: {
          primary: "#f5f5f7",
          secondary: "#a1a1a6",
          tertiary: "#86868b",
        },
        accent: {
          DEFAULT: "#0071e3",
          hover: "#0077ed",
          link: "#2997ff",
        },
        data: {
          DEFAULT: "#2997ff",
          soft: "rgba(41,151,255,0.14)",
        },
        signal: {
          positive: "#30d158",
          negative: "#ff453a",
          warning: "#ff9f0a",
          positiveSoft: "rgba(48,209,88,0.14)",
          negativeSoft: "rgba(255,69,58,0.14)",
          warningSoft: "rgba(255,159,10,0.14)",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          "var(--font-sans)",
          '"Helvetica Neue"',
          "sans-serif",
        ],
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          "var(--font-sans)",
          '"Helvetica Neue"',
          "sans-serif",
        ],
        mono: ['"SF Mono"', "ui-monospace", "var(--font-mono)", "monospace"],
      },
      fontSize: {
        "2xs": ["11px", { lineHeight: "16px", letterSpacing: "0" }],
        xs: ["12px", { lineHeight: "16px", letterSpacing: "-0.01em" }],
        sm: ["14px", { lineHeight: "20px", letterSpacing: "-0.016em" }],
        base: ["17px", { lineHeight: "25px", letterSpacing: "-0.022em" }],
        lg: ["19px", { lineHeight: "27px", letterSpacing: "-0.02em" }],
        xl: ["21px", { lineHeight: "28px", letterSpacing: "-0.02em" }],
        "2xl": ["24px", { lineHeight: "30px", letterSpacing: "-0.02em" }],
        "3xl": ["32px", { lineHeight: "36px", letterSpacing: "-0.02em" }],
        "4xl": ["40px", { lineHeight: "44px", letterSpacing: "-0.025em" }],
        "5xl": ["56px", { lineHeight: "60px", letterSpacing: "-0.028em" }],
        "6xl": ["80px", { lineHeight: "84px", letterSpacing: "-0.03em" }],
        "7xl": ["96px", { lineHeight: "100px", letterSpacing: "-0.035em" }],
      },
      borderRadius: {
        none: "0",
        sm: "6px",
        DEFAULT: "8px",
        md: "12px",
        lg: "18px",
        xl: "22px",
        "2xl": "28px",
      },
      boxShadow: {
        hairline: "0 0 0 1px rgba(255,255,255,0.08)",
        card: "0 0 0 1px rgba(255,255,255,0.06)",
        pop: "0 24px 60px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.28, 0.11, 0.32, 1)",
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
