import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  alternates: { canonical: "/business-solutions/factories" },
  title: "מכונת קפה תעשייתית למפעלים ולחברות",
  description:
    "מכונת קפה תעשייתית למפעל בהשאלה: Melitta Solo ו-JURA E8, X8 ו-X10, מ-250 ש\"ח לחודש לפני מע\"מ, וקפה ב-100 ש\"ח לק\"ג בלי מינימום. תקלות ברוב המקרים באותו יום, מכונה חלופית, ופולים טריים מבית הקלייה שלנו מאז 2005.",
  openGraph: {
    title: "מכונת קפה תעשייתית למפעלים ולחברות | קפה גינץ",
    description: "פתרון קפה למפעלים ולמתקני ייצור - מכונות עמידות ושירות טכני זמין.",
    url: "https://www.gintz.co.il/business-solutions/factories",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const ANSWER =
  "מכונת קפה תעשייתית בנויה לעבודה רצופה ולכמות גדולה של כוסות ביום. קפה גינץ מציבה מכונות כאלה בהשאלה במפעלים ובחברות, מחיפה עד יבנה ומתל אביב עד ירושלים. דמי הטיפול והאחזקה מתחילים מ-250 ש\"ח לחודש למכונה, לפני מע\"מ, והקפה עולה 100 ש\"ח לק\"ג לפי מה שמספקים בפועל.";

const NEW_FAQ = [
  {
    q: "קונים את המכונה או מקבלים אותה בהשאלה?",
    a: "בהשאלה. משלמים דמי טיפול ואחזקה חודשיים, שכוללים התקנה, הדרכה, שירות ותחזוקה.",
  },
  {
    q: "תוך כמה זמן מגיעים כשיש תקלה?",
    a: "ברוב המקרים באותו יום, ולכל היותר תוך 48 שעות מהקריאה. השעות נספרות בימים ראשון עד חמישי, בלי חגים. אם אי אפשר לתקן במקום, מביאים מכונה חלופית.",
  },
  {
    q: "כמה עולה הקפה עצמו?",
    a: "100 ש\"ח לק\"ג לפני מע\"מ, מכל סוגי הקפה שלנו, לפי מה שמספקים בפועל ובלי מינימום.",
  },
];

const MACHINES: [string, string, string, string][] = [
  ["עד 20 עובדים", "Melitta Solo", "כולל מקציף חלב", "250 ש\"ח"],
  ["עד 70 עובדים", "JURA E8", "כולל מקרר חלב", "350 ש\"ח"],
  ["עד 150 עובדים", "JURA X8", "כולל מקרר חלב", "550 ש\"ח"],
  ["עד 150 עובדים", "JURA X10", "כולל מקרר חלב", "650 ש\"ח"],
];

const CLIENT_LOGOS = [
  { src: "/lp/logos/electra.png", alt: "Electra" },
  { src: "/lp/logos/electra-group.png", alt: "Electra Group" },
  { src: "/lp/logos/electra-fm.svg", alt: "Electra FM" },
  { src: "/lp/logos/electra-construction.png", alt: "Electra Construction" },
  { src: "/lp/logos/electra-me.png", alt: "Electra M&E" },
  { src: "/lp/logos/electra-power.png", alt: "Electra Power" },
  { src: "/lp/logos/amazon.svg", alt: "Amazon" },
  { src: "/lp/logos/aws.svg", alt: "AWS" },
  { src: "/lp/logos/meitar.png", alt: "Meitar Law Offices" },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { q: "מה זו מכונת קפה תעשייתית, וכמה היא עולה?", a: ANSWER },
    {
      q: "המכונה עומדת בשימוש של עשרות עובדים במשמרות?",
      a: "כן - אנחנו מתאימים דגם לפי נפח הצריכה בפועל, לא רק לפי מספר העובדים הרשום. לצוותים גדולים במיוחד נמליץ על JURA X10.",
    },
    ...NEW_FAQ,
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FactoriesCoffeePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section
        className="page-hero"
        aria-labelledby="factories-heading"
      >
        <div className="max-w-2xl mx-auto px-4">
          <h1 id="factories-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">
            מכונת קפה תעשייתית למפעלים ולחברות
          </h1>
          <p className="text-cream/70 text-lg leading-relaxed">
            מכונה שעומדת בעבודה מרובת משמרות, שירות טכני זמין כשמשהו נתקע,
            וקפה טרי שמגיע לעובדים בלי סיפורים.
          </p>
        </div>
      </section>

      <section className="py-10 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-brown/50 mb-4">בין הלקוחות שלנו</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 opacity-80">
            {CLIENT_LOGOS.map((logo) => (
              <Image key={logo.src} src={logo.src} alt={logo.alt} width={140} height={48} className="h-8 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-brown leading-relaxed space-y-5">
          <h2 className="text-2xl font-bold text-brown mb-3">מה זו מכונת קפה תעשייתית, וכמה היא עולה?</h2>
          <p>{ANSWER}</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">איזו מכונה מתאימה למפעל שלכם?</h2>
          <p>אנחנו בוחרים את המכונה לפי מספר העובדים, מתוך הצעת המחיר שלנו:</p>
          <div className="overflow-x-auto not-prose">
            <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-brown text-cream"><th className="p-3 text-right">עובדים</th><th className="p-3 text-right">מכונה</th><th className="p-3 text-right">לחודש</th></tr>
              </thead>
              <tbody>
                {MACHINES.map(([who, machine, milk, price]) => (
                  <tr key={machine} className="border-b border-brown/10">
                    <td className="p-3 font-bold">{who}</td>
                    <td className="p-3"><bdi>{machine}</bdi><br /><span className="text-xs text-brown/60">{milk}</span></td>
                    <td className="p-3 whitespace-nowrap">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-brown/70">
            המחירים הם דמי טיפול ואחזקה לחודש, לפני מע&quot;מ. הקפה עולה 100 ש&quot;ח לק&quot;ג לפני מע&quot;מ, מכל סוגי הקפה שלנו ובלי מינימום.
            ההתחייבות היא ל-3 שנים במכונה חדשה, או לשנה במכונה משומשת. במפעל עם כמה מטבחים משלבים כמה מכונות, ומתאימים לכל מטבח את המכונה שלו.
            עוד פרטים ב<Link href="/business-solutions" className="text-gold-dark font-bold underline">עמוד מכונות הקפה לעסקים</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">קפה שעומד בקצב של מתקן ייצור</h2>
          <p>
            במפעל אין זמן לחכות למכונה שנתקעת, ואין מקום לפינוקים מסובכים.
            צריך מכונה פשוטה לתפעול, עמידה לשימוש אינטנסיבי במשמרות
            מרובות, ושירות שמגיע כשצריך - לא אחרי שבוע.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה זה כולל</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>מכונה אוטומטית עמידה, מותאמת לעבודה רציפה ומרובת עובדים</li>
            <li>פולים טריים שאנחנו קולים מדי יום בבית הקלייה שלנו בבני ברק, מאז 2005</li>
            <li>ביקור קבוע פעם בחודש או בחודשיים, לטיפול במכונה ולאספקת קפה, בלי דמי משלוח</li>
            <li>התקנה, הדרכה לצוות, תמיכה בטלפון וחומרי ניקוי בלי תשלום</li>
            <li>טיפול בתקלות ברוב המקרים באותו יום, ולכל היותר 48 שעות מהקריאה בימים א׳ עד ה׳, ומכונה חלופית אם אי אפשר לתקן במקום</li>
          </ul>
          <p>
            יש שאלה? עונים לכם אישית בטלפון{" "}
            <a href="tel:039600550" className="text-gold-dark font-bold whitespace-nowrap">03-9600550</a>, בימים א׳ עד ה׳, 9:00 עד 16:00.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">שאלות נפוצות</h2>
          <div className="space-y-3 not-prose">
            <details className="group bg-white rounded-xl border border-cream overflow-hidden">
              <summary className="cursor-pointer list-none p-5 font-bold text-brown flex items-center justify-between gap-4 hover:bg-cream-dark/40 transition-colors">
                <span>המכונה עומדת בשימוש של עשרות עובדים במשמרות?</span>
                <span className="text-gold text-xl shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <div className="px-5 pb-5 text-brown/70 text-sm leading-relaxed">
                כן - אנחנו מתאימים דגם לפי נפח הצריכה בפועל, לא רק לפי מספר
                העובדים הרשום. לצוותים גדולים במיוחד נמליץ על{" "}
                <Link href="/machines/jura-x10" className="text-gold-dark font-bold underline">JURA X10</Link>.
              </div>
            </details>
            {NEW_FAQ.map(({ q, a }) => (
              <details key={q} className="group bg-white rounded-xl border border-cream overflow-hidden">
                <summary className="cursor-pointer list-none p-5 font-bold text-brown flex items-center justify-between gap-4 hover:bg-cream-dark/40 transition-colors">
                  <span>{q}</span>
                  <span className="text-gold text-xl shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <div className="px-5 pb-5 text-brown/70 text-sm leading-relaxed">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream-dark" id="contact">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brown mb-2">קבלו הצעה מותאמת למפעל שלכם</h2>
            <p className="text-brown/65">נחזור אליכם תוך יום עסקים.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <LeadForm title="" />
          </div>
        </div>
      </section>
    </>
  );
}
