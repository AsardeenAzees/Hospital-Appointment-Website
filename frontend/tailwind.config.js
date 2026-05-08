export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        hospital: {
          50: "#eefdfb",
          100: "#d4f8f2",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          900: "#134e4a"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 118, 110, 0.12)"
      }
    }
  },
  plugins: []
};
