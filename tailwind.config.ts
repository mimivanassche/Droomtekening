import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: "#d9def7",
        night: "#07101f"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(255,255,255,0.12)",
        card: "0 24px 80px rgba(2,6,23,0.45)"
      },
      backgroundImage: {
        stars:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 80% 12%, rgba(186,215,255,0.16), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))"
      }
    }
  },
  plugins: []
};

export default config;
