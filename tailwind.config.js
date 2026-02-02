// const withMT = require("@material-tailwind/react/utils/withMT");
import withMT from "@material-tailwind/react/utils/withMT";

module.exports = withMT({
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        pendulum: {
          "0%": { transform: "rotate(-15deg)" },
          "50%": { transform: "rotate(15deg)" },
          "100%": { transform: "rotate(-15deg)" },
        },
        circular: {
          "0%": { transform: "translate(0, 0)", transform: "rotate(300deg)" },
          "25%": { transform: "translate(150px, 0)" },
          "50%": { transform: "translate(150px, 150px)" },
          "75%": { transform: "translate(0, 150px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        rotateScale: {
          "0%": { transform: "rotate(0deg) scale(1)" },
          "50%": { transform: "rotate(180deg) scale(1.5)" },
          "100%": { transform: "rotate(360deg) scale(1)" },
        },
        "pulse-circle": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.75" },
          "50%": { transform: "scale(2)", opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin 30s linear infinite",
        pendulum: "pendulum 10s ease-in-out infinite",
        circular: "circular 28s linear infinite",
        rotateScale: "rotateScale 10s ease-in-out infinite",
        "pulse-circle": "pulse-circle 1.5s infinite",
      },
    },
  },
  plugins: [],
});
