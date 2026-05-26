import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050705",
        card: "#101510",
        border: "#1F2A24",
        primary: "#16A34A",
        accent: "#22C55E",
        muted: "#A1A1AA"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        panel: "0 20px 45px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        pitch:
          "radial-gradient(circle at top left, rgba(34, 197, 94, 0.12), transparent 30%), linear-gradient(180deg, rgba(5, 7, 5, 0.98), rgba(5, 7, 5, 1))"
      }
    }
  },
  plugins: []
};

export default config;
