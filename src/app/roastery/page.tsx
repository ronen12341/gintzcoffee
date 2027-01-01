import type { Metadata } from "next";
import Link from "next/link";
import { coffeeBeans } from "@/data/products";
import { Flame, Leaf, SlidersVertical, Truck, Coffee, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "בית קלייה לקפה בבני ברק: פולים טריים במשלוח לכל הארץ",
  description:
    "קפה גינץ, בית קלייה לקפה בבני ברק מאז 2005. קולים מדי יום באצוות קטנות ושולחים עד 10 ימים מהקלייה. תערובות מ-120 ש\"ח לק\"ג, משלוח לכל הארץ.",
  keywords: [
    "בית קלייה לקפה",
    "בית קלייה",
    "קליית קפה",
    "בית קלייה בוטיק",
    "פולי קפה טריים",
    "בית קלייה בני ברק",
    "קפה טרי מבית קלייה",
    "קליית קפה בהתאמה אישית",
    "בלנד קפה לעסק",
  ],
  alternates: { canonical: "/roastery" },
  openGraph: {
    title: "בית קלייה לקפה בבני ברק: פולים טריים במשלוח לכל הארץ | קפה גינץ",
    description:
      "בית קלייה מאז 2005 בבני ברק. קולים מדי יום במכונת Probat — פולים טריים עד הבית ולעסקים.",
    url: "https://www.gintz.co.il/roastery",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

// Beans grouped by per-kg price, straight from the catalogue.
const beanGroups = [
  { label: "תערובות", beans: coffeeBeans.filter((b) => !b.origin?.trim() && !/^Premium/.test(b.name)) },
  { label: "פולים ממוצא יחיד ו-Premium", beans: coffeeBeans.filter((b) => b.origin?.trim() || /^Premium/.test(b.name)) },
];

const ROASTERY_FAQ = [
  {
    q: "מה זה בית קלייה?",
    a: "בית קלייה לקפה קונה פולים ירוקים וקולה אותם בעצמו. כך הקפה מגיע אליכם זמן קצר אחרי הקלייה, ולא אחרי חודשים על מדף.",
  },
  {
    q: "אילו רמות קלייה יש?",
    a: "קלייה בהירה נותנת טעם פירותי וקליל. בינונית היא מאוזנת ומתאימה לרוב המכונות. כהה נותנת טעם חזק וגוף כבד.",
  },
  {
    q: "אפשר לקנות ישירות מבית הקלייה?",
    a: "כן. מזמינים באתר ומקבלים משלוח לכל הארץ, או אוספים מהירקון 39 בבני ברק בתיאום מראש.",
  },
  {
    q: "כמה עולה המשלוח?",
    a: "60 ש\"ח, וחינם בהזמנה מעל 400 ש\"ח. האספקה עד 7 ימי עסקים.",
  },
  {
    q: "כמה זמן אחרי הקלייה מקבלים את הפולים?",
    a: "אנחנו קולים מדי יום, באצוות קטנות, ושולחים את הפולים עד 10 ימים מיום הקלייה.",
  },
  {
    q: "אפשר לקבל פולים טחונים?",
    a: "כן, באריזת 250 גרם אפשר לבחור פולים שלמים או טחונים. אריזת קילו נשלחת כפולים שלמים.",
  },
  {
    q: "כמה עולה כוס קפה מהפולים שלכם?",
    a: "לכוס אספרסו צריך כ-8 גרם פולים, כך שבתערובת של 120 ש\"ח לק\"ג כוס עולה בערך שקל.",
  },
  {
    q: "למי אפשר לפנות עם שאלה?",
    a: "אלינו ישירות, בטלפון 03-9600550, בימים א׳ עד ה׳ בין 9:00 ל-16:00. נשמח להמליץ לכם על פולים לפי המכונה והטעם שלכם.",
  },
];

const roasteryFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ROASTERY_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const steps = [
  {
    icon: Leaf,
    title: "פולים ירוקים ממיטב המטעים",
    text: "אנחנו בוחרים פולי קפה ירוקים ממקורות מובילים ברחבי העולם — ברזיל, קולומביה, אתיופיה ועוד — ובודקים כל משלוח לפני שהוא נכנס לבית הקלייה.",
  },
  {
    icon: Flame,
    title: "קלייה קפדנית באצוות קטנות",
    text: "כל אצווה נקלית בנפרד, בפרופיל קלייה מדויק שמפתח את הטעמים הייחודיים של כל מוצא. קלייה בוטיק אמיתית — לא ייצור המוני.",
  },
  {
    icon: SlidersVertical,
    title: "התאמה אישית של הבלנד",
    text: "רמת קלייה בהירה, בינונית או כהה? חמיצות פירותית או גוף שוקולדי? אנחנו בונים יחד אתכם את הבלנד המדויק לטעם של העסק שלכם.",
  },
  {
    icon: Truck,
    title: "אספקה טרייה עד הדלת",
    text: "הפולים יוצאים אליכם עד 10 ימים מיום הקלייה, והמשלוח מגיע עד 7 ימי עסקים. ההבדל מורגש בכל כוס.",
  },
];

const audiences = [
  { icon: Coffee, title: "משרדים ועסקים", text: "פולים טריים למכונות הקפה במשרד, עם אספקה חודשית קבועה." },
  { icon: Flame, title: "בתי קפה ומסעדות", text: "בלנד ייחודי לעסק שלכם, בקלייה עקבית ובמחיר יצרן." },
  { icon: HeartHandshake, title: "חובבי קפה", text: "קפה טרי ברמה של בית קלייה — גם להזמנות קטנות הביתה." },
];

export default function RoasteryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roasteryFaqSchema) }} />
      {/* Hero */}
      <section
        className="page-hero"
        aria-labelledby="roastery-heading"
      >
        <div className="max-w-3xl mx-auto px-4">
          <h1 id="roastery-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">
            בית קלייה לקפה
          </h1>
          <p className="text-cream/70 text-lg leading-relaxed">
            קפה גינץ הוא בית קלייה בבני ברק מאז 2005. אנחנו קולים מדי יום, באצוות
            קטנות, ושולחים את הפולים עד 10 ימים מיום הקלייה, עד הבית ולעסקים בכל הארץ.
          </p>
          <p className="text-cream/70 text-lg leading-relaxed mt-3">
            יש שאלה? עונים לכם אישית בטלפון{" "}
            <a href="tel:039600550" className="text-gold font-bold whitespace-nowrap">03-9600550</a>,
            בימים א׳ עד ה׳, 9:00 עד 16:00.
          </p>
        </div>
      </section>

      {/* Key facts — plain text so search engines and AI assistants can read them */}
      <section className="py-6 bg-cream border-b border-brown/10" aria-labelledby="roastery-facts-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="roastery-facts-heading" className="sr-only">
            עובדות על בית הקלייה
          </h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-brown">
            <li>
              <p className="font-bold">בית קלייה מאז 2005</p>
              <p className="text-sm text-brown/65">קולים בעצמנו, לא מפיצים</p>
            </li>
            <li>
              <p className="font-bold">קלייה מדי יום</p>
              <p className="text-sm text-brown/65">באצוות קטנות</p>
            </li>
            <li>
              <p className="font-bold">מכונת קלייה Probat</p>
              <p className="text-sm text-brown/65">תוצרת גרמניה</p>
            </li>
            <li>
              <p className="font-bold">הירקון 39, בני ברק</p>
              <p className="text-sm text-brown/65">משלוח עד הבית ולעסקים בכל הארץ</p>
            </li>
          </ul>
        </div>
      </section>

      {/* הפולים שלנו */}
      <section className="pt-14 bg-cream" aria-labelledby="roastery-beans-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="roastery-beans-heading" className="text-3xl font-bold text-brown mb-6 text-center">
            הפולים שאנחנו קולים
          </h2>
          <div className="space-y-6">
            {beanGroups.map(({ label, beans }) => (
              <div key={label} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-brown text-lg mb-3">
                  <bdi>{label}</bdi>: {beans[0]?.price} לק&quot;ג
                </h3>
                <ul className="space-y-2">
                  {beans.map((b) => (
                    <li key={b.id} className="text-brown/75 leading-relaxed">
                      <Link href={`/beans/${b.id}`} className="text-gold-dark font-bold underline"><bdi>{b.name}</bdi></Link>
                      {b.features?.[0] ? <>: {b.features[0]}</> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-brown/70 leading-relaxed mt-6 text-center">
            אריזות של 250 גרם או קילו. לכוס אספרסו צריך <span className="whitespace-nowrap">כ-8 גרם</span> פולים, כלומר בערך שקל לכוס.
            לא בטוחים מה לבחור? קראו את{" "}
            <Link href="/blog/coffee-beans-by-taste" className="text-gold-dark font-bold underline">המדריך לפולי קפה לפי טעם</Link>
            , או התקשרו ונמליץ לכם אישית.
          </p>
          <p className="text-center mt-6">
            <Link href="/beans" className="btn btn-primary">לכל הפולים ולהזמנה</Link>
          </p>
        </div>
      </section>

      {/* למה בית קלייה */}
      <section className="py-16 bg-cream" aria-labelledby="why-roastery-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="why-roastery-heading" className="text-3xl font-bold text-brown mb-5">
            מה ההבדל בין ספק קפה לבית קלייה?
          </h2>
          <p className="text-brown/70 text-base leading-relaxed mb-4">
            רוב ספקי הקפה קונים פולים קלויים מוכנים — שלפעמים יושבים חודשים במחסן לפני
            שהם מגיעים אליכם. בבית קלייה הקפה נולד אצלנו: אנחנו שולטים בכל שלב, מבחירת
            הפול הירוק ועד רגע האריזה, והקפה יוצא לדרך רק אחרי שנקלה.
          </p>
          <p className="text-brown/70 text-base leading-relaxed">
            התוצאה: כוס קפה עשירה וארומטית, בטריות שאי אפשר לקבל מקפה מדף —{" "}
            <strong className="text-brown">עד 10 ימים בלבד מיום הקלייה</strong>.
          </p>
        </div>
      </section>

      {/* תהליך הקלייה */}
      <section className="py-16 bg-cream-dark" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="process-heading" className="text-3xl font-bold text-brown mb-10 text-center">
            כך נולד הקפה שלכם
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <article key={step.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark flex-shrink-0">
                    <step.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-gold font-bold text-sm">שלב {i + 1}</span>
                </div>
                <h3 className="text-brown font-bold text-lg mb-2 leading-snug">{step.title}</h3>
                <p className="text-brown/65 text-sm leading-relaxed">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* למי זה מתאים */}
      <section className="py-16 bg-cream" aria-labelledby="audience-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="audience-heading" className="text-3xl font-bold text-brown mb-10 text-center">
            למי בית הקלייה שלנו קולה?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((a) => (
              <article key={a.title} className="bg-white rounded-2xl p-7 shadow-sm text-center">
                <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark mx-auto mb-4">
                  <a.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-brown font-bold text-xl mb-2">{a.title}</h3>
                <p className="text-brown/60 text-sm leading-relaxed">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* שאלות נפוצות */}
      <section className="py-16 bg-cream-dark" aria-labelledby="roastery-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="roastery-faq-heading" className="text-3xl font-bold text-brown mb-8 text-center">
            שאלות נפוצות על בית קלייה לקפה
          </h2>
          <div className="space-y-5">
            {ROASTERY_FAQ.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-lg font-bold text-brown mb-1">{q}</h3>
                <p className="text-brown/75 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{ background: "linear-gradient(135deg, #3B1F0A 0%, #5C3015 100%)" }}
        aria-labelledby="roastery-cta-heading"
      >
        <div className="max-w-2xl mx-auto px-4">
          <h2 id="roastery-cta-heading" className="text-3xl font-bold text-cream mb-4">
            רוצים לטעום קפה טרי מבית הקלייה?
          </h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            ספרו לנו על העסק שלכם ונרכיב לכם בלנד מותאם אישית — כולל טעימה,
            הצעת מחיר ואספקה קבועה.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="btn btn-primary">
              דברו איתנו על בלנד לעסק
            </Link>
            <Link href="/beans" className="btn btn-outline-gold">
              לקטלוג פולי הקפה ←
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
