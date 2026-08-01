import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: "#152233", deep: "#0E1824" },
        sand: { DEFAULT: "#F4EEE2", dim: "#EAE1CE" },
        terracotta: { DEFAULT: "#B0532E", soft: "#C97A50" },
        olive: { DEFAULT: "#6B7255", deep: "#4E5540" },
        brass: { DEFAULT: "#B98F3E", soft: "#D8B76A" },
        ink: { DEFAULT: "#1B2430", soft: "#4B5665" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        arch: "999px 999px 4px 4px",
      },
    },
  },
  plugins: [],
};
export default config;
