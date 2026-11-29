import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Pages are Markdown files published by the topical map (frontmatter: title, description, slug, date, updated,
// keyword, category, service, service_label). The file name is the URL: content/articles/<slug>.md -> /<slug>
const articles = defineCollection({
  loader: glob({ pattern: "*.md", base: "./content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(""),
    slug: z.string().optional(),
    date: z.coerce.string().optional(),
    updated: z.coerce.string().optional(),
    keyword: z.string().optional(),
    category: z.string().optional().default("Guides"),
    service: z.string().optional(),
    service_label: z.string().optional(),
  }),
});

export const collections = { articles };
