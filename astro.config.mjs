import { defineConfig } from "astro/config";
import rehypePlanned from "./src/lib/rehype-planned.mjs";

// Static build: every page is prerendered HTML.
export default defineConfig({
  site: "https://www.realestatebookscharlottenc.com",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: { rehypePlugins: [rehypePlanned] },
});
