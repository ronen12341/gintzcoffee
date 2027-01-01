import Link from "next/link";
import type { ReactNode } from "react";
import MachinesShop from "@/components/MachinesShop";
import type { Machine } from "@/data/products";

const SITE = "https://www.gintz.co.il";

export interface MachineBrandPageProps {
  slug: string;
  h1: string;
  /** Short factual answer; prices in it are computed from the catalogue. */
  intro: string;
  machines: Machine[];
  /** Links to neighbouring category / brand pages. */
  siblings: { href: string; label: string }[];
  /** Short "which one suits you" blocks, shown under the grid. */
  guide?: { heading: string; items: { name: string; text: string }[] };
  faq?: { q: string; a: string }[];
  /** Short facts shown as a strip right under the hero (shipping, payments...). */
  benefits?: { title: string; text: string }[];
  /** Show the "which one suits you" guide above the grid instead of under it. */
  guideFirst?: boolean;
  /** Extra section shown after the guide and before the FAQ. */
  extra?: ReactNode;
  /** Optional block shown right under the hero, above the benefits strip (e.g. a current promo). */
  top?: ReactNode;
  /** Hide the brand chips row in the grid (single-brand pages). */
  hideBrands?: boolean;
  /** Block shown right above the grid (e.g. a short "which one suits me" box). */
  beforeGrid?: ReactNode;
  /** Cards shown in the grid before "show more". */
  pageSize?: number;
  /** Show FAQ answers closed, opening on tap (the text stays in the HTML). */
  faqCollapsed?: boolean;
}

/** Lowest catalogue price among the brand's machines whose name matches. */
export function minPrice(machines: Machine[], re: RegExp): number | undefined {
  const prices = machines
    .filter((m) => re.test(m.name) && m.priceNumeric)
    .map((m) => m.priceNumeric as number);
  return prices.length ? Math.min(...prices) : undefined;
}

export function priceRange(machines: Machine[]): { min: Machine; max: Machine } {
  const priced = machines
    .filter((m) => m.priceNumeric)
    .sort((a, b) => (a.priceNumeric as number) - (b.priceNumeric as number));
  return { min: priced[0], max: priced[priced.length - 1] };
}

export const nis = (n: number) => `${n.toLocaleString("en-US")} ש"ח`;

export default function MachineBrandPage({
  slug, h1, intro, machines, siblings, guide, faq, benefits, guideFirst, extra, top, hideBrands,
  beforeGrid, pageSize, faqCollapsed,
}: MachineBrandPageProps) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "דף הבית", item: SITE },
      { "@type": "ListItem", position: 2, name: "מכונות קפה", item: `${SITE}/machines` },
      { "@type": "ListItem", position: 3, name: h1, item: `${SITE}/machines/${slug}` },
    ],
  };
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: h1,
    itemListElement: machines.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.name,
      url: `${SITE}/machines/${m.id}`,
    })),
  };
  const faqSchema = faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const guideSection = guide && (
    <section className="py-12 bg-cream-dark" aria-labelledby="guide-heading">
          <div className="max-w-3xl mx-auto px-4">
            <h2 id="guide-heading" className="text-2xl md:text-3xl font-bold text-brown mb-6">{guide.heading}</h2>
            <div className="space-y-5">
              {guide.items.map((g) => (
                <div key={g.name}>
                  <h3 className="text-lg font-bold text-brown mb-1">{g.name}</h3>
                  <p className="text-brown/75 leading-relaxed">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
  );
  return (
    <>
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <section className="page-hero" aria-labelledby="brand-heading">
        <div className="max-w-3xl mx-auto px-4">
          <h1 id="brand-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">{h1}</h1>
          <p className="text-cream/80 text-lg leading-relaxed">{intro}</p>
        </div>
      </section>
      {top}
      {benefits && (
        <section className="bg-cream pt-8" aria-label="למה לקנות אצלנו">
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-3 px-4">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-xl border border-brown/[0.06] bg-white p-4">
                <p className="font-bold text-brown">{b.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-brown/70">{b.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {guide && guideFirst && guideSection}
      {beforeGrid}
      <section className="pt-8 pb-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">כל הדגמים</h2>
          <MachinesShop machines={machines} hideBrands={hideBrands} pageSize={pageSize} />
          <nav aria-label="מכונות נוספות" className="pt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {siblings.map((l) => (
              <Link key={l.href} href={l.href} className="underline text-brown font-medium">{l.label}</Link>
            ))}
            <Link href="/machines" className="underline text-brown font-medium">כל מכונות הקפה</Link>
          </nav>
        </div>
      </section>
      {guide && !guideFirst && guideSection}
      {extra}
      {faq && (
        <section className="py-12 bg-cream" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto px-4">
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-brown mb-6">שאלות נפוצות</h2>
            {faqCollapsed ? (
              <div className="divide-y divide-cream-dark rounded-xl bg-white">
                {faq.map(({ q, a }) => (
                  <details key={q} className="group px-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-base font-bold text-brown md:text-lg">{q}</h3>
                      <span aria-hidden className="text-xl text-gold-dark transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-4 text-brown/75 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {faq.map(({ q, a }) => (
                  <div key={q}>
                    <h3 className="text-lg font-bold text-brown mb-1">{q}</h3>
                    <p className="text-brown/75 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
