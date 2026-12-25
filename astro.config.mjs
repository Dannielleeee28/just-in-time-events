import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://justintimeevents.ph",
  compressHTML: false, // keeps the spaces between words and images, as in the original
  vite: { plugins: [tailwindcss()] },
});
