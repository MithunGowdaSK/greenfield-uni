export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        foreground: "#0f172a",

        primary: "#0f172a",     // dark navy
        accent: "#2563eb",      // blue

        border: "#e5e7eb",
        input: "#e5e7eb",
        ring: "#2563eb",

        card: "#ffffff",
        "card-foreground": "#0f172a",

        secondary: "#f1f5f9",
        "secondary-foreground": "#0f172a",

        muted: "#f8fafc",
        "muted-foreground": "#64748b",

        destructive: "#ef4444",
        "destructive-foreground": "#ffffff",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};