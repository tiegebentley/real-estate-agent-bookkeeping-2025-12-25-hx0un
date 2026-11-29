// Site-wide facts in one place. Pages that are not published yet show as plain text (see rehype-planned).
// @ts-ignore: plain JS helper shared with the Markdown pipeline
import { liveSlugs } from "./rehype-planned.mjs";

export const SITE = {
  name: "Real Estate Books Charlotte",
  short: "RE Books Charlotte",
  url: "https://www.realestatebookscharlottenc.com",
  tagline: "Books that close as clean as your deals.",
  description:
    "Monthly bookkeeping for real estate agents and small teams in Charlotte and Mecklenburg County: commission and split tracking, agent expense categories, mileage, reconciliations and year-end books ready for your tax preparer.",
  phone: "704-323-6417",
  phoneHref: "tel:+17043236417",
  email: "contact@realestatebookscharlottenc.com",
  booking: "https://calendar.app.google/KpDTpf615BnNUmNEA",
  areaServed: ["Charlotte, NC", "Huntersville, NC", "Cornelius, NC", "Davidson, NC", "Matthews, NC", "Mint Hill, NC", "Pineville, NC", "Concord, NC", "Mooresville, NC"],
};

export const PAGES = {
  pillar: "bookkeeping-charlotte-real-estate-agents",
  monthly: "monthly-bookkeeping-charlotte-real-estate-agents",
  behind: "behind-on-bookkeeping-charlotte-real-estate-agent",
  teams: "real-estate-team-bookkeeping-charlotte",
  propertyTax: "mecklenburg-county-property-tax-rate",
  listing: "mecklenburg-county-business-personal-property-listing-agents",
  license: "charlotte-business-license-real-estate-agent",
  canopy: "canopy-mls-dues-bookkeeping",
  deductions: "charlotte-real-estate-agent-tax-deductions",
  mileage: "mileage-log-charlotte-real-estate-agents",
  yearEnd: "year-end-bookkeeping-checklist-charlotte-real-estate-agents",
};

export const AREAS = [
  { name: "Charlotte", note: "Uptown, South End, Dilworth, Myers Park, NoDa, Plaza Midwood, Ballantyne, University City", slug: PAGES.pillar },
  { name: "Lake Norman", note: "Huntersville, Cornelius, Davidson, Mooresville", slug: "lake-norman-real-estate-agent-bookkeeping" },
  { name: "Matthews and Mint Hill", note: "Matthews, Mint Hill, Indian Trail, Stallings", slug: "matthews-mint-hill-real-estate-agent-bookkeeping" },
  { name: "Concord", note: "Concord, Harrisburg, Kannapolis, Cabarrus County", slug: "concord-nc-real-estate-agent-bookkeeping" },
];

const live: Set<string> = liveSlugs();
export const isLive = (slug: string) => live.has(slug);
