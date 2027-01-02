import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronLeft, Check } from "lucide-react";
import BeanPurchase from "@/components/BeanPurchase";
import MachineGallery from "@/components/MachineGallery";
import TrackViewContent from "@/components/TrackViewContent";
import { coffeeBeans, allCoffeeBeans } from "@/data/products";

// Search wording for the detail page only. The product name stays untouched, so
// cart, orders and Merchant Center keep the same names.
const BEAN_SEO: Record<string, { title: string; h1: string; intro: string; question: string; answer: string; faqs?: { q: string; a: string }[] }> = {
  ethiopia: {
    title: "קפה אתיופי – פולי קפה טריים מאתיופיה (סידמו)",
    h1: "קפה אתיופי – פולי קפה מאתיופיה",
    intro:
      "פולי קפה אתיופי ממוצא יחיד מאזור סידמו, בעיבוד טבעי ובקלייה בינונית. כוס פרחונית ופירותית עם חמיצות עדינה. נקלים בבני ברק ונשלחים עד 10 ימים מהקלייה. 140 ש\"ח לק\"ג או 45 ש\"ח ל-250 גרם.",
    question: "מה הטעם של קפה אתיופי ולמה הוא מתאים?",
    answer:
      "קפה אתיופי מאזור סידמו הוא פרחוני ופירותי, עם נגיעות של פרי יער והדרים, חמיצות עדינה וגוף קליל. הוא מתאים במיוחד לקפה פילטר ולכוס בוקר קלילה. מי שמעדיף אספרסו חזק עם גוף כבד ייהנה יותר מתערובת House Blend.",
    faqs: [
      {
        q: "מה זה עיבוד טבעי בקפה אתיופי?",
        a: "בעיבוד טבעי מייבשים את פרי הקפה בשמש כשהפול עדיין בתוכו, ורק אחר כך מוציאים אותו. הפול סופג מהפרי מתיקות, ולכן הכוס פירותית ומתוקה יותר מקפה בעיבוד שטוף. פולי אתיופיה שלנו הם בעיבוד טבעי.",
      },
      {
        q: "איך כדאי להכין קפה אתיופי?",
        a: "הכי טוב בפילטר, בכלי V60 או בקמקס, וגם בפרנץ' פרס. אפשר להכין ממנו גם אספרסו, והוא ייצא בהיר ופירותי יותר מאספרסו רגיל. טוחנים רגע לפני ההכנה, כ-8 גרם לכוס.",
      },
      {
        q: "כמה זמן אחרי הקלייה מגיע הקפה?",
        a: "אנחנו קולים מדי יום באצוות קטנות בבית הקלייה שלנו בבני ברק, ושולחים את הפולים עד 10 ימים מיום הקלייה. משלוח חינם מעל 400 ש\"ח.",
      },
    ],
  },
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return coffeeBeans.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const bean = coffeeBeans.find((b) => b.id === id);
  if (!bean) return { title: "פול קפה לא נמצא" };
  const seo = BEAN_SEO[bean.id];
  const metaDescription = (seo?.intro ?? bean.description).slice(0, seo ? 220 : 160);
  return {
    title: seo?.title ?? `${bean.name} — פולי קפה טריים לעסק`,
    description: metaDescription,
    alternates: { canonical: `/beans/${bean.id}` },
    openGraph: {
      title: seo?.title ?? bean.name,
      description: metaDescription,
      url: `https://www.gintz.co.il/beans/${bean.id}`,
      images: bean.image ? [bean.image] : [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
   type: "website", siteName: "קפה גינץ", locale: "he_IL",
  },
  };
}

export default async function BeanDetailPage({ params }: PageProps) {
  const { id } = await params;
  const bean = coffeeBeans.find((b) => b.id === id);
  if (!bean) {
    // Old/wrong-case URL of a live product (e.g. /machines/machine-MaraX) -> 308
    // to the canonical lowercase slug. Done here, not in next.config.mjs,
    // because Next.js redirect sources match case-insensitively and would loop.
    const key = decodeURIComponent(id).toLowerCase();
    const live = coffeeBeans.find((x) => x.id.toLowerCase() === key);
    if (live) permanentRedirect(`/beans/${live.id}`);
    // Product taken off the site (hidden in admin) -> 308 to the listing page
    // instead of a 404, so Google drops the old URL cleanly.
    if (allCoffeeBeans.some((x) => x.id.toLowerCase() === key)) permanentRedirect("/beans");
    notFound();
  }

  const seo = BEAN_SEO[bean.id];

  // Combine main image with extras for the gallery
  const galleryImages = [
    ...(bean.image ? [bean.image] : []),
    ...(bean.images ?? []),
  ];

  const paragraphs = (bean.longDescription ?? bean.description)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  // --- Structured data (Product + BreadcrumbList) for rich results ---
  const site = "https://www.gintz.co.il";
  // Google requires an absolute image URL — a site-relative path (e.g.
  // "/coffee-bag.jpg") was silently dropped here, which is why these
  // products' Product schema had no "image" field at all.
  const productImage = bean.image
    ? bean.image.startsWith("http")
      ? bean.image
      : `${site}${bean.image}`
    : undefined;
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: bean.name,
    description: (bean.longDescription ?? bean.description).slice(0, 500),
    // Google Product Taxonomy path, not free text — Merchant Center flags
    // an arbitrary category string as an invalid value.
    category: "Food, Beverages & Tobacco > Beverages > Coffee",
    brand: { "@type": "Brand", name: "קפה גינץ" },
    // Own-roasted product — no GTIN exists; brand + sku are the identifiers.
    sku: bean.id,
    // Machine-readable attributes so search engines and AI assistants can
    // answer "medium-roast beans with chocolate notes under ₪130" style asks.
    additionalProperty: [
      { "@type": "PropertyValue", name: "רמת קלייה", value: bean.roast },
      ...(bean.origin ? [{ "@type": "PropertyValue", name: "מקור", value: bean.origin }] : []),
      ...(typeof bean.arabica === "number" ? [{ "@type": "PropertyValue", name: "ערביקה", value: `${bean.arabica}%` }] : []),
      ...(bean.features?.[0] ? [{ "@type": "PropertyValue", name: "טעמים", value: bean.features[0] }] : []),
      ...(bean.features?.[2] ? [{ "@type": "PropertyValue", name: "מומלץ ל", value: bean.features[2].replace(/^מומלץ\s*/, "") }] : []),
      ...(bean.specs ?? []).map((sp) => ({ "@type": "PropertyValue", name: sp.label, value: sp.value })),
    ],
    weight: { "@type": "QuantitativeValue", value: 1, unitCode: "KGM" },
    ...(productImage ? { image: productImage } : {}),
    ...(bean.priceNumeric
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "ILS",
            price: bean.priceNumeric,
            availability: "https://schema.org/InStock",
            url: `${site}/beans/${bean.id}`,
            // Real site policy (src/app/checkout/page.tsx, src/app/terms):
            // ₪60 flat rate, free above ₪400, up to 7 business days; 14-day
            // cancellation window per Israeli consumer-protection law.
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: 60, currency: "ILS" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "IL" },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7, unitCode: "d" },
              },
            },
          },
        }
      : {}),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "דף הבית", item: site },
      { "@type": "ListItem", position: 2, name: "פולי קפה", item: `${site}/beans` },
      { "@type": "ListItem", position: 3, name: bean.name, item: `${site}/beans/${bean.id}` },
    ],
  };

  return (
    <>
      <TrackViewContent id={bean.id} name={bean.name} category="bean" priceNumeric={bean.priceNumeric} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {seo && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                { "@type": "Question", name: seo.question, acceptedAnswer: { "@type": "Answer", text: seo.answer } },
                ...(seo.faqs ?? []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              ],
            }),
          }}
        />
      )}
      {/* Breadcrumb / back link */}
      <div className="bg-cream-dark border-b border-cream py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/beans"
            className="inline-flex items-center gap-1 text-sm text-brown/70 hover:text-brown transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            חזרה לכל הפולים
          </Link>
        </div>
      </div>

      <section className="py-10 sm:py-14 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Gallery */}
            <MachineGallery images={galleryImages} alt={bean.name} />

            {/* Product info */}
            <div className="flex flex-col">
              {/* Roast + origin badges */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-xs bg-gold/15 text-gold-dark font-semibold px-2.5 py-1 rounded-full">
                  {bean.roast}
                </span>
                {bean.origin && (
                  <span className="text-xs bg-brown/10 text-brown font-medium px-2.5 py-1 rounded-full">
                    {bean.origin}
                  </span>
                )}
                {typeof bean.arabica === "number" && (
                  <span className="text-xs bg-brown/10 text-brown font-medium px-2.5 py-1 rounded-full">
                    {bean.arabica}% ערביקה
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-brown mb-3 leading-tight">
                {seo?.h1 ?? bean.name}
              </h1>

              {/* Purchase: weight + grind. Rendered unconditionally, same as
                  the /beans listing (BeansShop) — BeanPurchase already
                  handles a missing 1kg price gracefully (the flat-rate 250g
                  option still works), so gating it here only hid the entire
                  purchase widget for a quote-only bean on its own detail
                  page while the listing page still showed it. */}
              <div className="mb-6">
                <BeanPurchase
                  bean={{
                    id: bean.id,
                    name: bean.name,
                    price: bean.price,
                    priceNumeric: bean.priceNumeric,
                    image: bean.image,
                  }}
                />
              </div>

              {/* Short description */}
              <p className="text-brown/75 text-base leading-relaxed mb-5">
                {seo?.intro ?? bean.description}
              </p>

              {/* Feature highlights */}
              {bean.features && bean.features.length > 0 && (
                <ul className="mb-6 space-y-2">
                  {bean.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-brown"
                    >
                      <Check
                        className="w-4 h-4 text-gold flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {/* Freshness note */}
              <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 mb-6 text-sm text-brown/75">
                נקלה טרי בהזמנה אישית ומסופק עד 10 ימים מהקלייה.
              </div>

              {/* Specs table */}
              {bean.specs && bean.specs.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
                  <h2 className="text-brown font-bold text-lg mb-3">
                    פרטי הקפה
                  </h2>
                  <dl className="divide-y divide-cream">
                    {bean.specs.map((s) => (
                      <div
                        key={s.label}
                        className="py-2 grid grid-cols-2 gap-3 text-sm"
                      >
                        <dt className="text-brown/65">{s.label}</dt>
                        <dd className="text-brown font-medium">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Extended description */}
          {paragraphs.length > 0 && (
            <div className="mt-12 max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-brown mb-4">
                על הקפה
              </h2>
              <div className="space-y-4 text-brown/75 leading-relaxed">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {seo && (
                  <>
                    <h3 className="text-lg font-bold text-brown">{seo.question}</h3>
                    <p>{seo.answer}</p>
                    {(seo.faqs ?? []).map((f) => (
                      <div key={f.q}>
                        <h3 className="text-lg font-bold text-brown">{f.q}</h3>
                        <p>{f.a}</p>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
