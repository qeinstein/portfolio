import type { Config } from "tailwindcss";

// Only Tailwind's base reset is used; the site's own styles live in src/styles.css.
const config: Config = {
  content: ["./index.html", "./components/**/*.tsx", "./src/**/*.tsx"]
};

export default config;
