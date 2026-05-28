import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07152C",
        deep: "#030B1D",
        charcoal: "#172033",
        slateText: "#334155",
        mist: "#F7FAFC",
        line: "#DDE6EE",
        steel: "#2F6F8F",
        teal: "#2F8C7E",
        success: "#15803D",
        warning: "#B7791F",
        danger: "#B42318"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(7, 21, 44, 0.10)",
        panel: "0 16px 50px rgba(7, 21, 44, 0.08)"
      },
      borderRadius: {
        panel: "8px"
      }
    }
  },
  plugins: []
};

export default config;
