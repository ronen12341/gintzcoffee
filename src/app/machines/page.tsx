import type { Metadata } from "next";
import Link from "next/link";
import MachinesShop from "@/components/MachinesShop";
import { minPrice, nis } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/machines" },
  title: "מכונות קפה לבית: דלונגי, JURA, פיליפס ועוד, עם מחירים",
  description:
    "מכונת קפה לבית: טוחנות אוטומטיות ומכונות אספרסו ידניות של דלונגי, JURA, פיליפס, גאג'יה, מליטה ולליט. מחירים באתר ומשלוח עד הדלת.",
  keywords: [
    "מכונות קפה למכירה",
    "מכונת קפה JURA",
    "מכונת קפה אוטומטית",
    "מכונת אספרסו",
    "מכונת קפה מחיר",
    "מכונת קפה לבית",
  ],
  openGraph: {
    title: "מכונות קפה לבית | קפה גינץ",
    description:
      "מכונות קפה אוטומטיות וידניות — JURA, Gaggia, De'Longhi, Melitta ועוד, במשלוח עד הבית.",
    url: "https://www.gintz.co.il/machines",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

// Entry prices come from the catalogue, so the answer stays correct after price syncs.
const manualFrom = minPrice(coffeeMachines.filter((m) => m.machineType === "manual" && !/מטחנת/.test(m.name)), /./);
const autoFrom = minPrice(coffeeMachines.filter((m) => (m.machineType ?? "automatic") === "automatic"), /./);

const MACHINES_FAQ = [
  {
    q: "כמה עולה מכונת קפה לבית?",
    a: `מכונת אספרסו ידנית מתחילה ב-${nis(manualFrom as number)}, ומכונה אוטומטית שטוחנת פולים מתחילה ב-${nis(autoFrom as number)}.`,
  },
  {
    q: "מה עדיף לבית, מכונה אוטומטית או ידנית?",
    a: "אוטומטית מתאימה למי שרוצה קפה מהיר בלחיצת כפתור. ידנית מתאימה למי שנהנה להכין לבד ומוכן להשקיע עוד כמה דקות.",
  },
];

const machinesFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MACHINES_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "מכונות קפה לבית",
  itemListElement: coffeeMachines.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `https://www.gintz.co.il/machines/${p.id}`,
  })),
};

export default function MachinesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(machinesFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Hero */}
      <section
        className="page-hero"
        aria-labelledby="machines-heading"
      >
        <div className="max-w-3xl mx-auto px-4">
          <h1 id="machines-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">
            מכונות קפה לבית
          </h1>
          <p className="text-cream/70 text-lg leading-relaxed">
            מכונת קפה טוחנת אוטומטית או מכונת אספרסו ידנית, עם מחירים באתר ומשלוח עד הדלת.
          </p>
          <p className="text-cream/80 mt-3">
            מכונה למשרד בלי לקנות?{" "}
            <Link href="/business-solutions" className="text-gold underline hover:no-underline font-bold">
              מכונת קפה לעסקים ולמשרד
            </Link>{" "}
            — בהשאלה, בדמי אחזקה חודשיים ותשלום על הקפה.
          </p>
          <p className="text-cream/80 mt-3">
            לפי סוג:{" "}
            <Link href="/machines/automatic" className="text-gold underline hover:no-underline font-bold">
              מכונות קפה טוחנות ואוטומטיות
            </Link>{" "}
            ·{" "}
            <Link href="/machines/espresso" className="text-gold underline hover:no-underline font-bold">
              מכונות אספרסו ידניות
            </Link>
          </p>
          <p className="text-cream/80 mt-3">
            לפי מותג:{" "}
            <Link href="/machines/jura" className="text-gold underline hover:no-underline font-bold">
              מכונות קפה JURA (יורה)
            </Link>{" "}
            ·{" "}
            <Link href="/machines/delonghi" className="text-gold underline hover:no-underline font-bold">
              מכונות קפה דלונגי
            </Link>
          </p>
        </div>
      </section>

      {/* Products grid */}
      <section className="pt-8 pb-14 bg-cream" aria-labelledby="machines-grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="machines-grid-heading" className="sr-only">
            כל המכונות שלנו
          </h2>
          <MachinesShop machines={coffeeMachines} />
        </div>
      </section>

      {/* Choosing a machine for home */}
      <section className="py-14 bg-cream" aria-labelledby="home-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="home-heading" className="text-2xl md:text-3xl font-bold text-brown mb-5">
            איך בוחרים מכונת קפה לבית
          </h2>
          <div className="space-y-4 text-brown/75 leading-relaxed">
            <p>
              רוצים קפה בלחיצת כפתור? בחרו{" "}
              <Link href="/machines/automatic" className="text-gold underline hover:no-underline">
                מכונת קפה טוחנת אוטומטית
              </Link>
              , שטוחנת פולים טריים לכל כוס. אוהבים להכין לבד ולשלוט בטעם? בחרו{" "}
              <Link href="/machines/espresso" className="text-gold underline hover:no-underline">
                מכונת אספרסו ידנית
              </Link>
              .
            </p>
            <p>
              אחר כך שאלו שתי שאלות: כמה מקום יש על השיש, והאם אתם שותים קפה עם חלב. לשותי קפה שחור
              מספיקה מכונה פשוטה וזולה. מי ששותה קפוצ&apos;ינו כל יום ייהנה ממכונה עם הקצפת חלב אוטומטית.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-cream" aria-labelledby="machines-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="machines-faq-heading" className="text-3xl font-bold text-brown mb-8 text-center">
            שאלות נפוצות על מכונות קפה לבית
          </h2>
          <div className="space-y-3">
            {MACHINES_FAQ.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-white rounded-xl border border-cream overflow-hidden"
              >
                <summary className="cursor-pointer list-none p-5 font-bold text-brown flex items-center justify-between gap-4 hover:bg-cream-dark/40 transition-colors">
                  <span>{q}</span>
                  <span className="text-gold text-xl shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-brown/70 text-sm leading-relaxed">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related guide */}
      <section className="py-10 bg-cream-dark" aria-labelledby="machines-guide-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p id="machines-guide-heading" className="text-brown/70">
            מחפשים מכונה למשרד או לעסק?{" "}
            <Link href="/business-solutions" className="text-gold-dark font-bold underline">
              מכונת קפה לעסקים ולמשרד, בהשאלה
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
