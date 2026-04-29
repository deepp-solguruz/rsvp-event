import type { Config } from "tailwindcss";
import { tokens } from "./src/lib/tokens";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: tokens.color.primary,
          hover: tokens.color.primaryHover,
          foreground: "#FFFFFF",
        },
        success: tokens.color.success,
        warning: tokens.color.warning,
        danger: tokens.color.danger,
        surface: tokens.color.surface,
        background: tokens.color.bg,
        border: tokens.color.border,
        text: {
          DEFAULT: tokens.color.text,
          muted: tokens.color.textMuted,
        },
      },
      borderRadius: {
        sm: tokens.radius.sm,
        md: tokens.radius.md,
        lg: tokens.radius.lg,
      },
      boxShadow: {
        card: tokens.shadow.card,
      },
      fontFamily: {
        sans: [tokens.font.body],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

