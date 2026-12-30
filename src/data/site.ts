/**
 * site.ts: single source for identity + contact details.
 * Kept out of components so copy/links change in one place.
 */
export const site = {
  name: "Hani Yacoub",
  /* Role names the discipline first and the domain second. He is a data
     generalist across platform, BI, ML and forecasting, whose deepest domain
     happens to be fraud. Leading with "Fraud Analyst" pigeonholed him into one
     of the four sectors he has actually worked in. */
  role: "Fraud Prevention Analyst",
  shortRole: "Fraud prevention analyst",
  location: "Berlin",
  email: "hani_yacoub@hotmail.com",
  linkedin: "https://linkedin.com/in/hani1995",
  linkedinLabel: "linkedin.com/in/hani1995",
  url: "https://haniyacoub.com",
  description:
    "Hani Yacoub, fraud prevention analyst at AWS in Berlin. Five years in data analytics at AUTO1, Zalando and AWS. I find what the fraud model misses, write the rules that close the gap, and build the tools the work runs on.",
  /* Stated once and reused by the hero, the OG card and the footer, so the
     three can never drift apart. States what was built rather than making a
     claim about the person who built it. */
  tagline:
    "I find what the fraud model misses, write the rules that close the gap, and build the tools the work runs on.",
} as const;

/* Shipped products, linked so a reader can go and use them. Two independently
   designed, built and released products are the most verifiable thing on this
   site, and they were previously named without being clickable. */
export const products = [
  {
    name: "Renitor",
    url: "https://renitor.com",
    label: "renitor.com",
    note: "VS Code extension. Your coding task survives when one AI agent stops.",
  },
  {
    name: "Preflights",
    url: "https://preflights.app",
    label: "preflights.app",
    note: "Catches the Shopify import mistakes that cannot be undone.",
  },
  {
    name: "Stilsmith",
    url: "https://stilsmith.com",
    label: "stilsmith.com",
    note: "Plans a small, matching wardrobe within a budget and writes the shopping list.",
  },
  {
    name: "Southern Levant Through Time",
    url: "https://levantthroughtime.com",
    label: "levantthroughtime.com",
    note: "An interactive history map from 10,000 BCE to today, with a source for every statement.",
  },
] as const;

/* One page plus the case studies. About and Contact were separate routes that
   each held a few lines. Both now live on the home page, so the nav points at
   sections rather than sending the reader away to read one paragraph.
   Email is a persistent button in the nav instead of a page of its own. */
export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Work with me", href: "/#hire" },
  // Opens in a new tab (see Nav.astro): a PDF viewer has none of the site's
  // chrome, so navigating the current tab into it is a dead end.
  // The PDF is the current CV without the phone number.
  { label: "Résumé", href: "/Hani_Yacoub_CV.pdf", external: true },
] as const;

/* Freelance offers. Each one points at the case that proves it, so a client
   reads a claim and its evidence in the same place. No rates and no client
   names: nothing here that the work below does not show. */
export const services = [
  {
    name: "Fraud and abuse analysis",
    note: "I find where fraud or refund abuse gets through, put a figure on it, and design the rule or policy that stops it without hurting good customers.",
    slug: "refund-abuse-policy",
    proof: "150,000 groups narrowed to 35,000 suspects, 95% confirmed",
  },
  {
    name: "Dashboards and data pipelines",
    note: "One set of numbers everyone trusts: the dashboard, the data behind it, and pipelines that run in minutes.",
    slug: "esc-fraud-dashboard",
    proof: "The first fraud and revenue dashboard for a new AWS region",
  },
  {
    name: "AI agents and internal tools",
    note: "Agents that do the first pass of repetitive analysis, and small tools a team uses every day.",
    slug: "ai-investigation-agents",
    proof: "An investigation cut from about a week to about a day",
  },
  {
    name: "Customer scoring",
    note: "A score that tells a sales or retention team who to contact first.",
    slug: "auto1-customer-scoring",
    proof: "15% more customers became active",
  },
] as const;
