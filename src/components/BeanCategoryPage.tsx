import Link from "next/link";
import BeansShop from "@/components/BeansShop";
import type { Bean } from "@/data/products";

export interface BeanCategoryProps {
  slug: string;
  h1: string;
  intro: string;
  beans: Bean[];
  sections: { title: string; body: string }[];
}

const SIBLINGS = [
  { href: "/beans/single-origin", label: "קפה חד-זני" },
  { href: "/beans/blends", label: "תערובות קפה" },
  { href: "/beans/dark-roast", label: "פולי קפה בקלייה כהה" },
  { href: "/beans", label: "כל פולי הקפה" },
];

export default function BeanCategoryPage({ slug, h1, intro, beans, sections }: BeanCategoryProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "קפה גינץ", item: "https://www.gintz.co.il" },
      { "@type": "ListItem", position: 2, name: "פולי קפה", item: "https://www.gintz.co.il/beans" },
      { "@type": "ListItem", position: 3, name: h1, item: `https://www.gintz.co.il/beans/${slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="page-hero" aria-labelledby="cat-heading">
        <div className="max-w-3xl mx-auto px-4">
          <h1 id="cat-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">{h1}</h1>
          <p className="text-cream/70 text-lg leading-relaxed">{intro}</p>
        </div>
      </section>
      <section className="pt-8 pb-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">המוצרים</h2>
          <BeansShop beans={beans} />
        </div>
      </section>
      <section className="py-12 bg-cream-dark">
        <div className="max-w-3xl mx-auto px-4 space-y-8 text-brown">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl font-bold mb-3">{s.title}</h2>
              <p className="leading-relaxed text-brown/80">{s.body}</p>
            </div>
          ))}
          <nav aria-label="קטגוריות נוספות" className="pt-4 flex flex-wrap gap-3">
            {SIBLINGS.filter((x) => x.href !== `/beans/${slug}`).map((x) => (
              <Link key={x.href} href={x.href} className="underline text-brown font-medium">{x.label}</Link>
            ))}
            <Link href="/business-solutions" className="underline text-brown font-medium">קפה לעסקים</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
