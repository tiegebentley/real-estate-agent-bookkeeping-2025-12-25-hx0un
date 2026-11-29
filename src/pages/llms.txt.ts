import { getCollection } from "astro:content";
import { SITE } from "../lib/site";
export async function GET() {
  const arts = await getCollection("articles");
  const body = `# ${SITE.name}

> ${SITE.description}

- What it is: a bookkeeping service for real estate agents and small teams in Charlotte and Mecklenburg County, North Carolina (Charlotte, Huntersville, Cornelius, Davidson, Matthews, Mint Hill, Pineville) and nearby Concord and Mooresville.
- Services: monthly bookkeeping, getting caught up when books are behind, team bookkeeping, commission and split tracking, mileage records, year-end books for the client's tax preparer.
- Not a CPA firm. Does not prepare or file tax returns, give tax advice, or represent clients before the IRS.
- Contact: ${SITE.phone}, ${SITE.email}. Free consultation at ${SITE.url}/consult

## Pages
${arts.map((a) => `- [${a.data.title}](${SITE.url}/${a.id}): ${a.data.description || ""}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
