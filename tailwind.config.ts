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
          DEFAULT: "#FAF8F5",
          warm: "#F2EDE4",
          subtle: "#EAE3D7"
        },
        emerald: {
          950: "#06231B",
          900: "#0B3B2E",
          800: "#11513F",
          700: "#176B53",
          100: "#E3F1EC",
          50: "#F2F8F6"
        },
        terracotta: {
          DEFAULT: "#C2542D",
          dark: "#9E3E1C",
          light: "#FCEEE8"
        },
        ochre: {
          DEFAULT: "#B8860B",
          light: "#FDF6E2"
        },
        ink: {
          DEFAULT: "#121816",
          muted: "#44514C",
          subtle: "#6B7873"
        },
        border: {
          DEFAULT: "#DCD6CA",
          strong: "#BFB7A8"
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(18, 24, 22, 0.04), 0 8px 24px -4px rgba(18, 24, 22, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
