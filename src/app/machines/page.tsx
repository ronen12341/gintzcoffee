import type { Metadata } from "next";
import Link from "next/link";
import MachinesShop from "@/components/MachinesShop";
import { minPrice, nis } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/machines" },
  title: "מכונות קפה לבית: דלונגי, JURA, פיליפס ועוד, עם מחירים",
  description:
    "מכונת קפה לבית של דלונגי, JURA, פיליפס, גאג'יה ועוד. משלוח חינם לכל הארץ, תשלומים, אחריות לפי הדגם וייעוץ אישי בטלפון. כל המחירים באתר.",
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

// Models for the "which machine suits you" table. Looked up by id so names and
// prices follow the catalogue; a model that is out of stock drops out by itself.
const PICKS: { need: string; id: string; label: string; why: string }[] = [
  { need: "קפה שחור בלחיצת כפתור", id: "kedma-philips-ep1200", label: "פיליפס 1200", why: "פשוטה, טוחנת פולים לכל כוס" },
  { need: "קפוצ'ינו, ומקציפים לבד", id: "delonghi-ecam22-117-b", label: "דלונגי מגניפיקה Start", why: "אוטומטית עם מקציף ידני" },
  { need: "קפוצ'ינו בלי מאמץ", id: "kedma-philips-ep2334", label: "פיליפס 2300 LatteGo", why: "מקציפה את החלב לבד" },
  { need: "כל אחד בבית אוהב פולים אחרים", id: "delonghi-exam420-55-bxl", label: "דלונגי ריבליה Start", why: "שני מכלי פולים והקצפה אוטומטית" },
  { need: "מגוון גדול של משקאות", id: "jura-e8", label: "JURA E8 דור 4", why: "27 משקאות" },
  { need: "מטבח קטן, ואוהבים להכין לבד", id: "coffeeman-delonghi-dedica-duo-white", label: "דלונגי דדיקה Duo", why: 'ידנית, ברוחב 14.9 ס"מ' },
];
const picks = PICKS.flatMap((p) => {
  const m = coffeeMachines.find((x) => x.id === p.id);
  return m?.priceNumeric ? [{ ...p, price: m.priceNumeric }] : [];
});

const BENEFITS = [
  { title: "משלוח חינם", text: "לכל מכונה, עד הבית, בכל הארץ. עד 7 ימי עסקים" },
  { title: "תשלומים", text: 'עד 3 מ-1,500 ש"ח, עד 6 מעל 5,000 ש"ח' },
  { title: "אחריות", text: "אחריות יצרן לפי הדגם, כתובה בעמוד המכונה" },
  { title: "פולים טריים", text: "אנחנו קולים בעצמנו, בבית הקלייה בבני ברק" },
];

const WHATSAPP_URL =
  "https://wa.me/97239600550?text=" + encodeURIComponent("היי, אשמח לעזרה בבחירת מכונת קפה לבית");

const MACHINES_FAQ = [
  {
    q: "כמה עולה מכונת קפה לבית?",
    a: `מכונת אספרסו ידנית מתחילה ב-${nis(manualFrom as number)}, ומכונה אוטומטית שטוחנת פולים מתחילה ב-${nis(autoFrom as number)}.`,
  },
  {
    q: "מה עדיף לבית, מכונה אוטומטית או ידנית?",
    a: "אוטומטית מתאימה למי שרוצה קפה מהיר בלחיצת כפתור. ידנית מתאימה למי שנהנה להכין לבד ומוכן להשקיע עוד כמה דקות.",
  },
  {
    q: "מה ההבדל בין מכונת קפה טוחנת למכונת קפסולות?",
    a: "מכונה טוחנת טוחנת פולים ממש לפני ההכנה, ואפשר לבחור בה כל פולים שאוהבים. מכונת קפסולות פשוטה לתפעול, אבל עובדת רק עם קפסולות שמתאימות לה. אצלנו יש מכונות לפולים ולקפה טחון.",
  },
  {
    q: "כמה עולה כוס קפה במכונה טוחנת?",
    a: 'בערך שקל לכוס. תערובת טרייה שלנו עולה 120 ש"ח לק"ג, וכוס אחת צריכה כ-8 גרם פולים.',
  },
  {
    q: "כמה עולה המשלוח ותוך כמה זמן המכונה מגיעה?",
    a: "המשלוח חינם לכל מכונת קפה, לכל הארץ. זמן האספקה הוא עד 7 ימי עסקים. אפשר גם לאסוף בעצמכם מבני ברק, בתיאום מראש.",
  },
  {
    q: "אפשר לשלם על מכונת קפה בתשלומים?",
    a: 'כן. בהזמנה מ-1,500 ש"ח אפשר לשלם בכרטיס אשראי עד 3 תשלומים, ומעל 5,000 ש"ח עד 6 תשלומים.',
  },
  {
    q: "איזו אחריות יש על מכונת קפה חדשה?",
    a: "מכונות חדשות מגיעות עם אחריות יצרן, והתקופה תלויה בדגם. למשל, ל-JURA E8 דור 4 יש 25 חודשי אחריות יבואן בשימוש ביתי. התנאים כתובים בעמוד של כל מכונה.",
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
            מכונת קפה טוחנת אוטומטית או מכונת אספרסו ידנית, עם משלוח חינם ועזרה אישית בבחירה.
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

      {/* Delivery, payments, warranty, fresh beans */}
      <section className="bg-cream pt-6" aria-label="מה מקבלים בקנייה אצלנו">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 sm:px-6 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <li key={b.title} className="rounded-xl border border-brown/[0.06] bg-white p-4">
              <p className="font-bold text-brown">{b.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-brown/70">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Which machine suits you */}
      <section className="bg-cream pt-10" aria-labelledby="picks-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="picks-heading" className="mb-4 text-2xl font-bold text-brown md:text-3xl">
            איזו מכונת קפה מתאימה לכם?
          </h2>
          <table className="w-full overflow-hidden rounded-xl bg-white text-right text-sm sm:text-base">
            <thead>
              <tr className="border-b border-cream-dark text-brown">
                <th scope="col" className="p-3">מה אתם מחפשים</th>
                <th scope="col" className="p-3">המכונה</th>
                <th scope="col" className="p-3">מחיר</th>
              </tr>
            </thead>
            <tbody>
              {picks.map((p) => (
                <tr key={p.id} className="border-b border-cream-dark align-top last:border-0">
                  <th scope="row" className="p-3 font-medium text-brown">{p.need}</th>
                  <td className="p-3">
                    <Link href={`/machines/${p.id}`} className="font-bold text-gold-dark underline">
                      {p.label}
                    </Link>
                    <span className="mt-0.5 block text-brown/70">{p.why}</span>
                  </td>
                  <td className="whitespace-nowrap p-3 font-bold text-brown">{nis(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-5 rounded-xl bg-cream-dark p-5">
            <p className="font-bold text-brown">מתלבטים? נעזור לכם לבחור</p>
            <p className="mt-1 leading-relaxed text-brown/75">
              ספרו לנו מה אתם שותים ומה התקציב, ונמליץ לכם אישית על דגם. ימים א׳ עד ה׳, <span dir="ltr">09:00–16:00</span>:{" "}
              <a href="tel:03-9600550" className="font-bold text-gold-dark underline" dir="ltr">03-9600550</a>{" "}
              או{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-gold-dark underline">
                בוואטסאפ
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="pt-8 pb-14 bg-cream" aria-labelledby="machines-grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="machines-grid-heading" className="mb-5 text-2xl font-bold text-brown md:text-3xl">
            כל מכונות הקפה והמחירים
          </h2>
          <MachinesShop machines={coffeeMachines} recommended={picks.map((p) => p.id)} />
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
            <p>
              עוד על הבחירה:{" "}
              <Link href="/blog/beans-vs-capsules" className="text-gold-dark underline">פולים או קפסולות</Link>{" "}
              ·{" "}
              <Link href="/blog/jura-e8-vs-z10" className="text-gold-dark underline">JURA E8 או Z10</Link>
            </p>
          </div>
          <h2 className="mb-4 mt-12 text-2xl font-bold text-brown md:text-3xl">
            הטעם מתחיל בפולים
          </h2>
          <div className="space-y-4 leading-relaxed text-brown/75">
            <p>
              גם מכונה מצוינת צריכה פולים טריים. אנחנו קולים את הקפה בעצמנו בבית הקלייה בבני ברק, ושולחים אותו
              עד 10 ימים מהקלייה. קילו תערובת עולה 120 ש&quot;ח, בערך שקל לכוס.
            </p>
            <p>
              <Link href="/beans" className="font-bold text-gold-dark underline">פולי קפה טריים מבית הקלייה</Link>{" "}
              ·{" "}
              <Link href="/blog/coffee-beans-for-automatic-machine" className="font-bold text-gold-dark underline">
                אילו פולים מתאימים למכונה אוטומטית
              </Link>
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
            , בדמי אחזקה חודשיים ותשלום על הקפה.
          </p>
        </div>
      </section>
    </>
  );
}
