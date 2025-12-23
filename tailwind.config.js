/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        error: "var(--error-color)",
        success: "var(--success-color)",
      },
      screens: {
        xs: "575px",
        sm: "767px",
        md: "991px",
        lg: "1199px",
        xl: "1920px",
      },
    },
  },
  plugins: [],
};
