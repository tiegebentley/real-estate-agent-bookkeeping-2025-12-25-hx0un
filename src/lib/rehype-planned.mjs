// Internal links to pages that are not published yet render as plain text, so the site never links to a 404.
// They turn into links on the build after the page's Markdown file lands in content/articles.
import fs from "node:fs";
import path from "node:path";

export const STATIC_ROUTES = new Set(["", "consult", "guides", "areas", "privacy", "terms"]);

export function liveSlugs() {
  const dir = path.join(process.cwd(), "content", "articles");
  return new Set(fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)) : []);
}

export default function rehypePlanned() {
  return (tree) => {
    const live = liveSlugs();
    // the page template already prints the title as the H1; drop any H1 inside the Markdown
    const dropH1 = (node) => { if (node.children) node.children = node.children.filter((c) => !(c.type === "element" && c.tagName === "h1")).map((c) => (dropH1(c), c)); };
    dropH1(tree);
    const walk = (node) => {
      if (node.type === "element" && node.tagName === "a") {
        const href = String(node.properties?.href || "");
        const m = /^\/([a-z0-9-]*)\/?(#.*)?$/.exec(href);
        if (m && !STATIC_ROUTES.has(m[1]) && !live.has(m[1])) {
          node.tagName = "span";
          node.properties = { className: ["planned"] };
        }
      }
      (node.children || []).forEach(walk);
    };
    walk(tree);
  };
}
