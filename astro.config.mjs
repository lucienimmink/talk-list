// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arielext.org",
  base: "/talk-list",
  server: {
    port: 8080,
  },
});
