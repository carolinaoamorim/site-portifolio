import { defineConfig } from "vite";

// Build to ./docs so GitHub Pages can serve the site from the docs/ folder.
// `base: "./"` keeps asset URLs relative, so it works both at a custom domain
// and at a project-pages path like /site_portifolio/.
export default defineConfig({
  base: "./",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
