import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090B10",
        panel: "#11151D",
        line: "#242B38",
        electric: "#6485FF",
      },
    },
  },
  plugins: [],
};

export default config;