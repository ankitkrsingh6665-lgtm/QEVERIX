/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        qx: {
          bg: "#0B1220",          // main background
          card: "#121C2F",        // cards
          border: "#1E2A44",

          primary: "#3B82F6",     // actions
          primaryDark: "#2563EB", // hover

          text: "#E5E7EB",
          textSecondary: "#9CA3AF",
          textMuted: "#6B7280",

          success: "#22C55E",
          warning: "#FACC15",
          error: "#EF4444",
        },
      },
    },
  },
  plugins: [],
};
