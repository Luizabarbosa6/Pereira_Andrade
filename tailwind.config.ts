import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B2A55", hover: "#143866" },
        gold: { DEFAULT: "#CDB07F", hover: "#BFA06B" },
        blue: { DEFAULT: "#3B5FAE" },
        background: "#F7F5F0",
        ink: "#1F2937",
        muted: "#4B5563",
        surface: { DEFAULT: "#FFFFFF", muted: "#F1F2F4" },
        notice: { DEFAULT: "#F7F1E4", border: "#E6D9BC", text: "#7A5C1E" },
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", ...defaultTheme.fontFamily.sans],
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11, 42, 85, 0.04), 0 8px 24px rgba(11, 42, 85, 0.06)",
        float: "0 10px 30px rgba(11, 42, 85, 0.25)",
      },
      letterSpacing: {
        eyebrow: "0.16em",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
