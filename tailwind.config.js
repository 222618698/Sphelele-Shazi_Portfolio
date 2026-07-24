/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0908",
          light: "#141210",
        },
        charcoal: {
          DEFAULT: "#17151A",
          light: "#211E24",
        },
        gold: {
          DEFAULT: "#CDA434",
          light: "#E8C468",
          dim: "#8A7226",
        },
        maroon: {
          DEFAULT: "#5C1626",
          light: "#7A2035",
          dark: "#3D0E19",
        },
        parchment: {
          DEFAULT: "#F3EAD8",
          dim: "#C9BFAE",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Work Sans", "sans-serif"],
        script: ["Petit Formal Script", "cursive"],
      },
      backgroundImage: {
        spotlight: "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(205,164,52,0.18), transparent 60%)",
        "stage-glow": "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(122,32,53,0.35), transparent 70%)",
      },
    },
  },
  plugins: [],
}

