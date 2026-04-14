/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d8ecff",
          500: "#1677ff",
          600: "#0d5ed7",
          700: "#0f4fad",
          900: "#0c2d57",
        },
      },
      boxShadow: {
        soft: "0 20px 50px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(22,119,255,0.18), transparent 40%), linear-gradient(135deg, rgba(12,45,87,1), rgba(15,94,215,0.92))",
      },
    },
  },
  plugins: [],
};
