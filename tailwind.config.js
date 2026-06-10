/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#005BAC",
        success: "#28A745",
        danger: "#DC3545",
        surface: "#F5F5F5",
        text: "#1F2937",
      },
      fontFamily: {
        title: ["Montserrat", "sans-serif"],
        body: ["Roboto", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(0, 91, 172, 0.18), transparent 36%), radial-gradient(circle at bottom right, rgba(40, 167, 69, 0.18), transparent 30%)",
      },
    },
  },
  plugins: [],
};
