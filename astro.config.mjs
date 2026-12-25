// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arielext.org",
  server: {
    port: 8080,
  },
  // the site used to live entirely under /talk-list/
  redirects: {
    "/talk-list/sessions": "/sessions/",
    "/talk-list/projects": "/projects/",
  },
});
