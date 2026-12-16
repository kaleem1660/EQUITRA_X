
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#080D18",
        panel: "#111A2B",
        accent: "#16D6A1",
        muted: "#91A0B7"
      }
    }
  },
  plugins: []
};

export default config;
