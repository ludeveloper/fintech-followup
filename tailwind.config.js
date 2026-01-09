/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "ui-serif", "serif"],
      },
      colors: {
        ink: {
          50: "#f5f7fb",
          100: "#e7ecf5",
          200: "#cdd6e7",
          300: "#a9b8d4",
          400: "#7f97be",
          500: "#5e77a7",
          600: "#475e8a",
          700: "#374b70",
          800: "#2b3b59",
          900: "#232f47",
        },
        primary: {
          50: "#f7fee7",
          100: "#ecfccb",
          200: "#d9f99d",
          300: "#bef264",
          400: "#a3e635",
          500: "#84cc16",
          600: "#65a30d",
          700: "#4d7c0f",
          800: "#3f6212",
          900: "#365314",
        },
        jade: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        sunset: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        surface: "#f1f5f9",
      },
      boxShadow: {
        "soft-lg": "0 24px 60px -32px rgba(15, 23, 42, 0.6)",
        "card": "0 18px 45px -30px rgba(15, 23, 42, 0.35)",
      },
      borderRadius: {
        card: "24px",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.25), transparent 55%), radial-gradient(circle at 80% 0%, rgba(249, 115, 22, 0.2), transparent 45%)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
}
