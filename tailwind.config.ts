import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { cream: "#FBF7EF", ivory: "#FFFDF8", champagne: "#F3E5CB", beige: "#E6D9C3", ink: "#141210", gold: "#B8975A", "gold-deep": "#8F7239" },
    fontFamily: { serif: ["var(--font-serif)", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] }
  } },
  plugins: []
};
export default config;
