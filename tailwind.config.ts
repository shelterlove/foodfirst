import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF6E5",
        card: "#FFFFFF",
        brown: "#5A2D0C",
        orange: "#FF8A00",
        sun: "#FFC300",
        divider: "#F0E4D2",
        like: "#FF6B00",
        dislike: "#B0B0B0",
        rice: "#FFF6E5",
        soy: "#5A2D0C",
        ember: "#FF8A00",
        yolk: "#FFC300",
        tea: "#FFD484",
        lake: "#FFE0A6",
        peach: "#FFF0CC",
        sand: "#F0E4D2"
      },
      boxShadow: {
        card: "0 18px 44px rgba(90, 45, 12, 0.14)",
        soft: "0 12px 26px rgba(90, 45, 12, 0.08)",
        float: "0 10px 20px rgba(255, 138, 0, 0.18)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "\"Source Han Sans SC\"",
          "\"PingFang SC\"",
          "\"Hiragino Sans GB\"",
          "\"Microsoft YaHei\"",
          "sans-serif"
        ],
        display: [
          "Poppins",
          "Nunito",
          "\"PingFang SC\"",
          "sans-serif"
        ]
      },
      backgroundImage: {
        "hero-wave":
          "radial-gradient(circle at top left, rgba(255, 195, 0, 0.34), transparent 32%), radial-gradient(circle at top right, rgba(255, 138, 0, 0.18), transparent 28%), linear-gradient(135deg, rgba(255, 246, 229, 0.98), rgba(255, 240, 204, 0.94))"
      }
    }
  },
  plugins: []
};

export default config;
