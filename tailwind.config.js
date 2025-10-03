// eslint-disable-next-line @typescript-eslint/no-require-imports
const tailwindAnimate = require("tailwindcss-animate");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const tailwindTypography = require("@tailwindcss/typography");

const config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sanity/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "475px",
      },
      colors: {
        primary: {
          "100": "#FFE8F0",
          DEFAULT: "#EE2B69",
        },
        secondary: "#FBE843",
        black: {
          "100": "#333333",
          "200": "#141413",
          "300": "#7D8087",
          DEFAULT: "#000000",
        },
        white: {
          "100": "#F7F7F7",
          DEFAULT: "#FFFFFF",
        },
      },
      fontFamily: {
        lexend: ["var(--font-lexend)"], // ✅ Lexend font
      },
      fontSize: {
        small: ["0.875rem", { lineHeight: "1.25rem" }],   // ~14px
        medium: ["1rem", { lineHeight: "1.5rem" }],       // ~16px
        large: ["1.25rem", { lineHeight: "1.75rem" }],    // ~20px
        xlarge: ["1.5rem", { lineHeight: "2rem" }],       // ~24px
      },
      fontWeight: {
        light: "300",
        normal: "400",
        medium: "500",
        bold: "700",
        extrabold: "800",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        100: "2px 2px 0px 0px rgb(0, 0, 0)",
        200: "2px 2px 0px 2px rgb(0, 0, 0)",
        300: "2px 2px 0px 2px rgb(238, 43, 105)",
      },
    },
  },
  plugins: [tailwindAnimate, tailwindTypography],
};

export default config;
module.exports = config;
