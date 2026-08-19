import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b1326",
        surface: "#0b1326",
        "surface-dim": "#0b1326",
        "surface-bright": "#31394d",
        "surface-variant": "#2d3449",
        "surface-container-lowest": "#060e20",
        "surface-container-low": "#131b2e",
        "surface-container": "#171f33",
        "surface-container-high": "#222a3d",
        "surface-container-highest": "#2d3449",
        "on-background": "#dae2fd",
        "on-surface": "#dae2fd",
        "on-surface-variant": "#b9caca",
        primary: "#e9feff",
        "primary-container": "#00f5ff",
        "on-primary-container": "#006c71",
        "primary-fixed": "#63f7ff",
        "primary-fixed-dim": "#00dce5",
        secondary: "#4edea3",
        "secondary-container": "#00a572",
        "on-secondary-container": "#00311f",
        outline: "#849495",
        "outline-variant": "#3a494a",
        error: "#ffb4ab",
        "error-container": "#93000a",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
      },
      spacing: {
        "container-max": "1200px",
        "section-gap": "128px",
        "margin-mobile": "20px",
        gutter: "24px",
        unit: "8px",
      },
      fontFamily: {
        "display-lg": ["var(--font-geist)"],
        "headline-md": ["var(--font-geist)"],
        "label-mono": ["var(--font-jetbrains-mono)"],
        caption: ["var(--font-inter)"],
        "body-lg": ["var(--font-inter)"],
        "body-md": ["var(--font-inter)"],
      },
      fontSize: {
        "display-lg": [
          "64px",
          { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "800" },
        ],
        "display-lg-mobile": [
          "40px",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" },
        ],
        "headline-md": [
          "32px",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "label-mono": [
          "14px",
          { lineHeight: "1.5", letterSpacing: "0.05em", fontWeight: "500" },
        ],
        caption: ["12px", { lineHeight: "1.4", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
      },
      maxWidth: {
        "container-max": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
