// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://bmtorresc2004-sketch.github.io",
  base: "/tc2-blok",
  vite: {
    plugins: [tailwindcss()],
  },
});