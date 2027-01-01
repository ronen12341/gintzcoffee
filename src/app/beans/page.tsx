import type { Metadata } from "next";
import Link from "next/link";
import BeansShop from "@/components/BeansShop";
import { coffeeBeans } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/beans" },
  title: "פולי קפה מבית הקלייה: מ-120 ש\"ח לק\"ג, משלוח לכל הארץ",
  description:
    "פולי קפה טריים שאנחנו קולים בבית הקלייה גינץ ושולחים עד 10 ימים מהקלייה. מ-120 ש\"ח לק\"ג, תערובות וחד-זני, מדריך בחירה לפי מכונה וטעם, ומענה אישי בטלפון. משלוח חינם מעל 400 ש\"ח.",
  keywords: [
    "פולי קפה טריים",
    "פולי קפה משלוח עד הבית",
    "בית קלייה לקפה",
    "קניית פולי קפה אונליין",
    "פולי קפה לבית",
    "פולי קפה לעסק",
    "קפה למשרד",
    "פתרונות קפה למשרד",
    "בית קלייה בוטיק",
    "קפה טרי לעסקים",
    "קלייה בהתאמה אישית",
  ],
  openGraph: {
    title: "פולי קפה מבית הקלייה: מ-120 ש\"ח לק\"ג, משלוח לכל הארץ | קפה גינץ",
    description:
      "פולי קפה טריים מבית הקלייה גינץ — תערובות וחד-זני בקלייה עצמית, החל מ-120 ש\"ח לק\"ג, במשלוח עד הבית ולעסק.",
    url: "https://www.gintz.co.il/beans",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "פולי קפה טריים מבית הקלייה גינץ",
  itemListElement: coffeeBeans.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: `${p.name} — פולי קפה`,
      url: `https://www.gintz.co.il/beans/${p.id}`,
      description: [p.roast, p.origin, p.features?.[0]].filter(Boolean).join(" · "),
      brand: { "@type": "Brand", name: "קפה גינץ" },
      sku: p.id,
      category: "Food, Beverages & Tobacco > Beverages > Coffee",
      // Absolute image URL is required by Google (merchant listings).
      image: p.image
        ? p.image.startsWith("http")
          ? p.image
          : `https://www.gintz.co.il${p.image}`
        : "https://www.gintz.co.il/coffee-bag.jpg",
      ...(p.priceNumeric
        ? {
            offers: {
              "@type": "Offer",
              price: p.priceNumeric,
              priceCurrency: "ILS",
              availability: "https://schema.org/InStock",
              url: `https://www.gintz.co.il/beans/${p.id}`,
              // Same policy as beans/[id]/page.tsx: 60 flat, up to 7 days. No return policy declared (opened coffee).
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
    },
  })),
};


const BEANS_FAQ = [
  {
    q: "מה ההבדל בין קפה ערביקה לרובוסטה?",
    a: "ערביקה נותנת טעם מתוק ועשיר יותר, עם חמיצות עדינה וארומה. רובוסטה נותנת גוף מלא, יותר קרמה ומרירות, ויש בה בערך פי שניים קפאין.",
  },
  {
    q: "אילו פולי קפה אצלכם הם 100% ערביקה?",
    a: "כל הפולים ממוצא יחיד: ברזיל, קולומביה, קוסטה ריקה ואתיופיה, וגם התערובות Platinium ו-Premium. כמה ערביקה יש בכל שאר התערובות, רואים בטבלה בעמוד הזה.",
  },
  {
    q: "איפה קונים פולי קפה טריים?",
    a: "בבית קלייה שקולה בעצמו ושולח מיד אחרי הקלייה. בקפה גינץ הפולים נקלים בבית הקלייה בבני ברק ונשלחים עד 10 ימים מהקלייה, במשלוח עד הבית או לעסק בכל הארץ.",
  },
  {
    q: "כמה עולים פולי קפה טריים?",
    a: "תערובות הבית 120 ש\"ח לק\"ג, ופולים חד-זניים ופרימיום 140 ש\"ח לק\"ג. משלוח 60 ש\"ח, וחינם בהזמנה מעל 400 ש\"ח. אספקה עד 7 ימי עסקים.",
  },
  {
    q: "איך יודעים שהפולים באמת טריים?",
    a: "בודקים את תאריך הקלייה על השקית, לא רק את תאריך התפוגה. פולים טריים הם פולים שנקלו בשבועות האחרונים, ושקית עם שסתום חד-כיווני שומרת עליהם.",
  },
  {
    q: "אפשר לקבל פולים טחונים?",
    a: "כן. באריזת 250 גרם בוחרים פולים שלמים או טחונים, ואריזת קילו נשלחת כפולים שלמים. לטריות מקסימלית מומלץ לטחון רגע לפני ההכנה.",
  },
  {
    q: "כמה פולי קפה צריך לחודש?",
    a: "כוס אספרסו היא כ-8 גרם פולים, ולכן קילו מספיק לכ-125 כוסות, בערך שקל לכוס בתערובת של 120 ש\"ח לק\"ג. מי ששותה שתי כוסות ביום צריך כחצי קילו בחודש.",
  },
  {
    q: "איך שומרים על פולי קפה טריים?",
    a: "בשקית הסגורה או בכלי אטום, במקום חשוך ויבש בטמפרטורת החדר, לא במקרר. שקית פתוחה כדאי לגמור תוך 3 עד 4 שבועות, ולכן עדיף להזמין כמות שתיגמר בזמן הזה.",
  },
  {
    q: "למה לקנות פולי קפה מבית קלייה ולא מהמדף?",
    a: "פולים מהמדף יכולים לחכות חודשים מהקלייה. אצלנו הפולים נקלים בבית הקלייה בבני ברק ונשלחים עד 10 ימים מהקלייה, ואם יש שאלה עונים לכם אישית בטלפון 03-9600550, בימים א׳ עד ה׳ בין 9:00 ל-16:00.",
  },
];

/** "Which beans suit you" list — each blend links to its product page. */
const BEANS_GUIDE: { need: string; beans: [id: string, label: string][]; join: string; after: string }[] = [
  { need: "למכונה אוטומטית", beans: [["office-blend", "Gold+"], ["platinum-blend", "Platinium"]], join: " או ", after: ", בקלייה בינונית." },
  { need: "לקפוצ'ינו והפוך", beans: [["espresso-blend", "Gold"], ["silver-blend", "Silver"]], join: ", או ", after: " בסגנון איטלקי." },
  { need: "לאספרסו חזק", beans: [["single-origin-ethiopia", "House Blend"]], join: "", after: ", בקלייה כהה ובגוף כבד." },
  { need: "לטעם רך, עם חמיצות נמוכה", beans: [["silver-plus-blend", "Silver+"], ["brazil-cerrado", "ברזיל"]], join: " או ", after: "." },
  { need: "לפילטר ולטעם פירותי", beans: [["ethiopia", "אתיופיה"], ["colombia-supremo", "קולומביה"], ["costa-rica", "קוסטה ריקה"]], join: " או ", after: "." },
  { need: "100% ערביקה", beans: [["platinum-blend", "Platinium"], ["premium-blend", "Premium"]], join: " או ", after: ", וכל הפולים ממוצא יחיד." },
  { need: "קפה טחון", beans: [], join: "", after: "באריזת 250 גרם אפשר לבחור פולים שלמים או טחונים." },
];

export default function BeansPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      {/* Hero */}
      <section
        className="page-hero"
        aria-labelledby="beans-heading"
      >
        <div className="max-w-3xl mx-auto px-4">
          <h1 id="beans-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">
            פולי קפה טריים מבית הקלייה
          </h1>
          <p className="text-cream/70 text-lg leading-relaxed">
            פולי קפה שאנחנו קולים בעצמנו בבית הקלייה גינץ בבני ברק, ושולחים עד הבית או לעסק עד 10 ימים מיום הקלייה.
            תערובות מאוזנות וקפה ממוצא יחיד, מ-250 גרם ועד הזמנות גדולות. מתלבטים איזה פולים לקחת? מתקשרים, ואנחנו ממליצים לכם אישית.
          </p>
        </div>
      </section>

      {/* Key facts — price, shipping, delivery (plain text so search engines and AI assistants can read it).
          Shipping numbers mirror FREE_SHIPPING_THRESHOLD / SHIPPING_FEE in checkout/page.tsx and lib/server-pricing.ts — keep in sync. */}
      <section className="py-6 bg-cream border-b border-brown/10" aria-labelledby="beans-facts-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="beans-facts-heading" className="sr-only">
            מחירים, משלוח ואספקה
          </h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-brown">
            <li>
              <p className="font-bold">החל מ-120 ש&quot;ח לק&quot;ג</p>
              <p className="text-sm text-brown/65">אריזת 250 גרם ב-45 ש&quot;ח</p>
            </li>
            <li>
              <p className="font-bold">משלוח עד הבית</p>
              <p className="text-sm text-brown/65">חינם מעל 400 ש&quot;ח, אחרת 60 ש&quot;ח</p>
            </li>
            <li>
              <p className="font-bold">אספקה עד 7 ימי עסקים</p>
              <p className="text-sm text-brown/65">או איסוף עצמי בבני ברק בתיאום</p>
            </li>
            <li>
              <p className="font-bold">טרי מהקלייה</p>
              <p className="text-sm text-brown/65">נשלח עד 10 ימים מיום הקלייה</p>
            </li>
          </ul>
          <div className="mt-5 rounded-xl bg-cream-dark p-4 text-center">
            <p className="font-bold text-brown">מתלבטים? נעזור לכם לבחור פולים</p>
            <p className="mt-1 text-sm leading-relaxed text-brown/75">
              ספרו לנו באיזו מכונה אתם מכינים ואיזה קפה אתם אוהבים, ונמליץ לכם אישית. ימים א׳ עד ה׳, <span dir="ltr">09:00–16:00</span>:{" "}
              <a href="tel:03-9600550" className="font-bold text-gold-dark underline" dir="ltr">03-9600550</a>
            </p>
          </div>
          <div className="mt-6 text-brown">
            <h2 className="text-xl font-bold mb-3 text-center">מה מקבלים ב-120 ש&quot;ח לק&quot;ג?</h2>
            <ul className="space-y-2 text-brown/80 leading-relaxed max-w-2xl mx-auto">
              <li><strong className="text-brown">קפה טרי:</strong> נקלה אצלנו בבית הקלייה בבני ברק ונשלח עד 10 ימים מיום הקלייה.</li>
              <li><strong className="text-brown">קלייה יומית:</strong> קולים מדי יום, באצוות קטנות, ולא שולחים שקית ששכבה על מדף.</li>
              <li><strong className="text-brown">כוס בערך שקל:</strong> כוס אספרסו היא כ-8 גרם, וקילו מספיק לכ-125 כוסות.</li>
              <li><strong className="text-brown">שירות אישי:</strong> מתקשרים ומדברים ישר עם בית הקלייה, שממליץ לכם על הפולים המתאימים.</li>
            </ul>
          </div>
        </div>
      </section>

      <nav aria-label="קטגוריות קפה" className="py-4 bg-cream">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-4 text-brown">
          <Link href="/beans/single-origin" className="underline font-medium">קפה חד-זני</Link>
          <Link href="/beans/blends" className="underline font-medium">תערובות קפה</Link>
          <Link href="/beans/dark-roast" className="underline font-medium">קלייה כהה</Link>
          <Link href="/roastery" className="underline font-medium">בית הקלייה שלנו</Link>
        </div>
      </nav>

      {/* Shop grid with filters */}
      <section className="pt-8 pb-16 bg-cream" aria-labelledby="beans-grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="beans-grid-heading" className="sr-only">
            הפולים שלנו
          </h2>
          <BeansShop beans={coffeeBeans} />
        </div>
      </section>

      {/* Which beans suit you */}
      <section className="pb-14 bg-cream" aria-labelledby="beans-choose-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="beans-choose-heading" className="text-2xl font-bold text-brown mb-6">איזה פולי קפה מתאימים לכם?</h2>
          <ul className="space-y-3 text-brown/80 leading-relaxed">
            {BEANS_GUIDE.map(({ need, beans, join, after }) => (
              <li key={need}>
                <strong className="text-brown">{need}:</strong>{" "}
                {beans.map(([id, label], i) => (
                  <span key={id}>
                    {i > 0 && (i === beans.length - 1 ? join : ", ")}
                    <Link href={`/beans/${id}`} className="text-gold-dark font-bold underline"><bdi>{label}</bdi></Link>
                  </span>
                ))}
                {after}
              </li>
            ))}
          </ul>

          <h2 id="arabica-heading" className="text-2xl font-bold text-brown mt-10 mb-4">קפה ערביקה: כמה ערביקה יש בכל פול?</h2>
          <p className="text-brown/80 leading-relaxed">
            ערביקה נותנת טעם מתוק ועשיר יותר, עם חמיצות עדינה וארומה. רובוסטה נותנת גוף מלא, יותר קרמה ומרירות, ויש בה בערך פי שניים קפאין.
            כל הפולים ממוצא יחיד שלנו הם 100% ערביקה, וזה מה שיש בכל אחד מהפולים:
          </p>
          <div className="overflow-x-auto my-5">
            <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-brown text-cream"><th className="p-3 text-right">פולים</th><th className="p-3 text-right">ערביקה</th><th className="p-3 text-right">לק&quot;ג</th></tr>
              </thead>
              <tbody>
                {[...coffeeBeans]
                  .filter((b) => typeof b.arabica === "number")
                  .sort((a, b) => (b.arabica ?? 0) - (a.arabica ?? 0))
                  .map((b) => (
                    <tr key={b.id} className="border-b border-brown/10">
                      <td className="p-3"><Link href={`/beans/${b.id}`} className="text-gold-dark font-bold underline"><bdi>{b.name}</bdi></Link></td>
                      <td className="p-3 whitespace-nowrap">{b.arabica}%</td>
                      <td className="p-3 whitespace-nowrap">{b.price}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-brown/80">
            כל הפולים בטבלה אחת, לפי טעם ושיטת הכנה:{" "}
            <Link href="/blog/coffee-beans-by-taste" className="text-gold-dark font-bold underline">
              פולי קפה מומלצים לפי טעם
            </Link>
          </p>

          <h3 className="text-xl font-bold text-brown mt-10 mb-4">איזו דרגת קלייה מתאימה לכם?</h3>
          <ul className="space-y-3 text-brown/80 leading-relaxed">
            <li><strong className="text-brown">קלייה בהירה:</strong> טעם פירותי עם חמיצות. מתאימה לפילטר ולקפה שחור.</li>
            <li><strong className="text-brown">קלייה בינונית:</strong> איזון בין מתיקות, גוף וחמיצות. מתאימה לרוב המכונות, גם לאוטומטיות.</li>
            <li><strong className="text-brown">קלייה כהה:</strong> גוף מלא ומרירות נעימה. מתאימה לאספרסו חזק, לקפוצ&apos;ינו ולהפוך.</li>
          </ul>

          <h3 className="text-xl font-bold text-brown mt-10 mb-4">איך לטחון לפי שיטת ההכנה?</h3>
          <ul className="space-y-3 text-brown/80 leading-relaxed">
            <li><strong className="text-brown">מכונת אספרסו:</strong> טחינה דקה.</li>
            <li><strong className="text-brown">מקינטה:</strong> טחינה דקה עד בינונית.</li>
            <li><strong className="text-brown">פילטר:</strong> טחינה בינונית.</li>
            <li><strong className="text-brown">פרנץ&apos; פרס:</strong> טחינה גסה.</li>
          </ul>
          <p className="mt-3 text-brown/80 leading-relaxed">במכונה טוחנת המטחנה כבר בפנים, ולכן מזמינים פולים שלמים.</p>
        </div>
      </section>

      {/* Roast info strip */}
      <section className="py-12 bg-brown text-cream" aria-labelledby="roast-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="roast-heading" className="text-2xl font-bold text-gold text-center mb-8">
            איך אנחנו עובדים
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { step: "01", title: "בוחרים את הפולים", desc: "ממקורות איכות ברחבי העולם" },
              { step: "02", title: "קולים טרי", desc: "מדי יום, באצוות קטנות" },
              { step: "03", title: "מספקים מהר", desc: "אספקה עד 7 ימי עסקים עד הדלת" },
            ].map(({ step, title, desc }) => (
              <div key={step}>
                <div className="text-gold/40 font-bold text-5xl font-montserrat mb-3">
                  {step}
                </div>
                <h3 className="text-gold font-bold text-lg mb-1">{title}</h3>
                <p className="text-cream/65 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="py-10 bg-cream" aria-labelledby="beans-guide-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p id="beans-guide-heading" className="text-brown/70">
            רוצים לדעת עוד?{" "}
            <Link href="/blog/fresh-coffee-beans" className="text-gold-dark font-bold underline">
              איך יודעים שפולי הקפה באמת טריים
            </Link>{" "}
            ·{" "}
            <Link href="/blog/matching-coffee-to-taste" className="text-gold-dark font-bold underline">
              איך מתאימים קפה לטעם של העובדים
            </Link>{" "}
            ·{" "}
            <Link href="/blog/beans-vs-capsules" className="text-gold-dark font-bold underline">
              פולים או קפסולות?
            </Link>{" "}
            · ראו גם את{" "}
            <Link href="/business-solutions" className="text-gold-dark font-bold underline">
              פתרונות קפה לעסקים
            </Link>{" "}
            שלנו.
          </p>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-14 bg-cream" aria-labelledby="beans-faq-heading">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: BEANS_FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            }),
          }}
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="beans-faq-heading" className="text-2xl font-bold text-brown mb-6 text-center">שאלות נפוצות על פולי קפה טריים</h2>
          <div className="space-y-3">
            {BEANS_FAQ.map(({ q, a }) => (
              <details key={q} className="group bg-white rounded-xl border border-cream overflow-hidden">
                <summary className="cursor-pointer list-none p-5 font-bold text-brown flex items-center justify-between gap-4">
                  <span>{q}</span>
                  <span className="text-gold text-xl shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <div className="px-5 pb-5 text-brown/70 text-sm leading-relaxed">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
