import { getCollection } from "astro:content";
import { SITE } from "../lib/site";
export async function GET() {
  const arts = await getCollection("articles");
  const today = new Date().toISOString().slice(0, 10);
  const stat = ["/", "/consult", "/guides", "/areas"].map((p) => ({ loc: p, mod: today }));
  const all = [...stat, ...arts.map((a) => ({ loc: `/${a.id}`, mod: String(a.data.updated || a.data.date || today).slice(0, 10) }))];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((u) => `  <url><loc>${SITE.url}${u.loc === "/" ? "/" : u.loc}</loc><lastmod>${u.mod}</lastmod></url>`).join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
