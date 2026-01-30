module.exports = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}", "./src/**/*.{html}", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        sage: "#A7BFA3",
        champagne: "#CBA77A",
        ivory: "#F7F4F0",
        anthracite: "#222222",
        accent: "#956F3F"
      },
      fontFamily: {
        title: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"]
      },
      boxShadow: {
        subtle: "0 6px 20px rgba(34,34,34,0.08)"
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding'
      }
    }
  },
  plugins: []
};