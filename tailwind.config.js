import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backdropBlur: {
        custom: "20px",
      },
      colors: {
        primary: "#619ADB",
        secondary: "#FFC261",
        background: "#F2F8FC",
        "background-light": "#D9EBFF",
        "background-alt": "#FAFAFA",
        "text-dark": "#151C3C",
        "blue-primary": "#619ADB",
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      defaultTheme: {
        colors: {
          primary: {
            DEFAULT: "#619ADB",
            foreground: "#FFFFFF",
          },
        },
      },
    }),
  ],
};
