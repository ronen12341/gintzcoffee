import type { MetadataRoute } from "next";
import { coffeeMachines, coffeeBeans, usedMachines } from "@/data/products";
import { cities } from "@/data/cities";

// Real modification dates instead of `new Date()` on every build. Stamping
// "today" on every URL each deploy trains Google to ignore <lastmod> entirely.
// Bump `lastContentUpdate` when catalogue / page content actually changes;
// the legal pages get their own (rarely-changing) date.
const lastContentUpdate = new Date("2026-10-12");
const legalLastUpdate = new Date("2026-06-01");
const blogLastUpdate = new Date("2026-10-12");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.gintz.co.il";
  const now = lastContentUpdate;

  return [
    ...cities.map((c) => ({
      url: `${base}/office-coffee/${c.slug}`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/machines`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...["jura", "delonghi", "automatic", "espresso"].map((b) => ({
      url: `${base}/machines/${b}`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/about`,
      lastModified: new Date("2026-11-06"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/roastery`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/business-solutions`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/business-solutions/hightech`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/business-solutions/factories`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/business-solutions/clinics`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/business-solutions/rental`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/hashkara`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/business-solutions/small-office`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/business-solutions/large-office`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...coffeeMachines.map((m) => ({
      url: `${base}/machines/${m.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...coffeeBeans.map((b) => ({
      url: `${base}/beans/${b.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...usedMachines.map((m) => ({
      url: `${base}/bargains/${m.id}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    {
      url: `${base}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/beans/single-origin`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/beans/blends`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/beans/dark-roast`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/beans`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/bargains`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/blog`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/coffee-beans-for-business`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/where-to-buy-fresh-coffee-beans`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/coffee-beans-for-automatic-machine`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/coffee-beans-by-taste`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/jura-e8-vs-z10`,
      lastModified: new Date("2026-10-30"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/choosing-office-coffee-machine`,
      lastModified: blogLastUpdate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/office-coffee-budget-guide`,
      lastModified: blogLastUpdate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/beans-vs-capsules`,
      lastModified: blogLastUpdate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/how-much-coffee-does-an-office-need`,
      lastModified: blogLastUpdate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/matching-coffee-to-taste`,
      lastModified: blogLastUpdate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/blog/free-office-coffee-machine`,
      lastModified: new Date("2026-09-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/automatic-vs-professional-coffee-machine`,
      lastModified: new Date("2026-09-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/fresh-coffee-beans`,
      lastModified: new Date("2026-09-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/rent-or-buy-office-coffee-machine`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/blog/choosing-office-coffee-supplier`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/terms`,
      lastModified: legalLastUpdate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/accessibility`,
      lastModified: legalLastUpdate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
