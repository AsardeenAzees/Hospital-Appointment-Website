export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        hospital: {
          50: "#eef9ff",
          100: "#d8f0ff",
          200: "#b9e5ff",
          500: "#1788d8",
          600: "#0b6fbd",
          700: "#075a9d",
          900: "#083b66"
        },
        clinic: {
          50: "#ecfdf5",
          100: "#d1fae5",
          500: "#10b981",
          600: "#059669",
          700: "#047857"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(8, 59, 102, 0.12)",
        lift: "0 10px 30px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
