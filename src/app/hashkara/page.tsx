import type { Metadata } from "next";
import RentalForm from "./RentalForm";
import {
  CENTER_DELIVERY_EACH_WAY,
  COFFEE_PER_KG,
  GUESTS_PER_KG,
  MACHINE_FEE,
  quoteRental,
} from "@/lib/rental";

const URL = "https://www.gintz.co.il/hashkara";
const TITLE = "השכרת מכונת קפה לאירועים: מחיר והזמנה אונליין";
const DESCRIPTION = `השכרת מכונת קפה אוטומטית עם מקרר לחלב לאירוע: ${MACHINE_FEE} ₪ למכונה, לפני מע"מ. הובלה, התקנה ואיסוף או איסוף עצמי. רואים מחיר מדויק ומזמינים אונליין.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/hashkara" },
  openGraph: {
    title: `${TITLE} | קפה גינץ`,
    description: DESCRIPTION,
    url: URL,
    type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

// Every number comes from the price list the form charges by.
const sample = quoteRental(100, 1, "חולון")!;
const n = (x: number) => x.toLocaleString("he-IL");

const FAQ = [
  {
    q: "כמה עולה להשכיר מכונת קפה לאירוע?",
    a: `${n(MACHINE_FEE)} ₪ למכונה עם מקרר קטן לחלב, ${COFFEE_PER_KG} ₪ לק"ג קפה, והובלה, התקנה ואיסוף מ-${CENTER_DELIVERY_EACH_WAY * 2} ₪. למשל, אירוע של 100 אורחים במרכז עולה ${n(sample.net)} ₪ לפני מע"מ, שהם ${n(sample.total)} ₪ כולל מע"מ.`,
  },
  {
    q: "כמה קפה צריך לאירוע?",
    a: `ק"ג קפה לכל ${GUESTS_PER_KG} אורחים. הכמות מחושבת בטופס לפי מספר האורחים. חלב לא כלול, וקרטון מספיק לכ-6 כוסות.`,
  },
  {
    q: "לאן אתם מגיעים?",
    a: "לערי המרכז, השרון והשפלה, ולירושלים. בוחרים עיר בטופס ורואים את מחיר ההובלה. אפשר גם לאסוף את המכונה מבני ברק ולהחזיר אותה לבד, בלי דמי הובלה.",
  },
  {
    q: "מתי ההזמנה סופית?",
    a: "אחרי שאנחנו מאשרים בטלפון שיש מכונה פנויה בתאריך האירוע. אם אין, כל הסכום ששולם מוחזר.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "השכרת מכונת קפה לאירועים",
    serviceType: "השכרת מכונת קפה לאירועים",
    description: DESCRIPTION,
    url: URL,
    provider: { "@type": "LocalBusiness", name: "קפה גינץ", telephone: "+972-3-9600550", url: "https://www.gintz.co.il" },
    offers: {
      "@type": "Offer",
      url: URL,
      priceCurrency: "ILS",
      priceSpecification: { "@type": "PriceSpecification", minPrice: MACHINE_FEE, priceCurrency: "ILS", valueAddedTaxIncluded: false },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "בית", item: "https://www.gintz.co.il" },
      { "@type": "ListItem", position: 2, name: "השכרת מכונת קפה לאירועים", item: URL },
    ],
  },
];

export default function RentalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RentalForm />
      <section className="bg-cream pb-16" aria-labelledby="rental-faq">
        <div className="max-w-3xl mx-auto px-4">
          <h2 id="rental-faq" className="text-2xl font-bold text-brown mb-4">שאלות נפוצות</h2>
          <div className="space-y-3">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group bg-white rounded-xl overflow-hidden">
                <summary className="cursor-pointer list-none p-5 font-bold text-brown flex items-center justify-between gap-4">
                  <span>{q}</span>
                  <span className="text-gold text-xl shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 text-brown/75 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
