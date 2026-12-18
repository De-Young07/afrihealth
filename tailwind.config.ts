import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F7F9FC",
          warm: "#EEF3FA",
          subtle: "#E2EAF6"
        },
        emerald: {
          950: "#01126B",
          900: "#011A99",
          800: "#0B34B4",
          700: "#1C4ED8",
          100: "#DCE6FA",
          50: "#EFF4FD"
        },
        gold: {
          DEFAULT: "#FCD403",
          hover: "#E5BE00",
          soft: "#FEF9D7",
          ink: "#7A5E00"
        },
        terracotta: {
          DEFAULT: "#0B34B4",
          dark: "#991B1B",
          light: "#FEE2E2"
        },
        ochre: {
          DEFAULT: "#8A6A00",
          light: "#FEF9D7"
        },
        ink: {
          DEFAULT: "#0A1330",
          muted: "#3D4B6E",
          subtle: "#627094"
        },
        border: {
          DEFAULT: "#D8E1F0",
          strong: "#B8C6E0"
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(1, 18, 107, 0.05), 0 10px 28px -6px rgba(1, 26, 153, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
