import type { Metadata } from "next";
import Link from "next/link";
import MachinesShop from "@/components/MachinesShop";
import { coffeeMachines } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/machines" },
  title: "מכונות קפה לבית ולמשרד — דלונגי, JURA, פיליפס ועוד, עם מחירים",
  description:
    "מכונת קפה לבית או למשרד: טוחנות אוטומטיות ומכונות אספרסו ידניות של דלונגי, JURA, פיליפס, גאג'יה, מליטה ולליט. מחירים באתר ומשלוח עד הדלת.",
  keywords: [
    "מכונות קפה למכירה",
    "מכונת קפה JURA",
    "מכונת קפה אוטומטית",
    "מכונת אספרסו",
    "מכונת קפה מחיר",
    "מכונת קפה לבית",
  ],
  openGraph: {
    title: "מכונות קפה למכירה | קפה גינץ",
    description:
      "מכונות קפה אוטומטיות וידניות — JURA, Gaggia, De'Longhi, Melitta ועוד, במשלוח עד הבית.",
    url: "https://www.gintz.co.il/machines",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const TYPES = [
  {
    name: "מכונה אוטומטית מפולים (Bean-to-Cup)",
    good: "טעם הכי קרוב לבית קפה, טוחנת טרי לכל כוס, עלות לכוס נמוכה בטווח הארוך",
    less: "השקעה ראשונית גבוהה יותר, דורשת ניקוי וטיפול תקופתי",
    fit: "משרדים מ-15 עובדים ומעלה שרוצים שדרוג אמיתי בחוויית הקפה",
  },
  {
    name: "מכונת קפסולות",
    good: "פשוטה מאוד להפעלה, אין צורך בטחינה או כיול, נקייה יחסית",
    less: "עלות לכוס גבוהה יותר לאורך זמן, תלות באספקת קפסולות מתאימות",
    fit: "משרדים קטנים או חדרי ישיבות עם צריכה מזדמנת",
  },
  {
    name: "מכונה מקצועית לעומס גבוה",
    good: "עומדת בעשרות עד מאות כוסות ביום ברצף, בנויה לעבודה תעשייתית",
    less: "דורשת חיבור מים קבוע ותכנון מקום מראש",
    fit: "חברות, מפעלים וחדרי אוכל עם 80+ עובדים",
  },
];

const MACHINES_FAQ = [
  {
    q: "עדיף לקנות מכונת קפה למשרד או לשכור אותה?",
    a: "לרוב המשרדים משתלם יותר לקבל מכונה בהשאלה בדמי אחזקה חודשיים ולשלם על הקפה לפי צריכה: אין השקעה ראשונית, והשירות והתחזוקה כלולים. רכישה ישירה מתאימה בעיקר לעסקים שכבר יודעים בדיוק איזה דגם הם רוצים ומעדיפים שהמכונה תהיה בבעלותם.",
  },
  {
    q: "מה ההבדל בין מכונת קפסולות למכונת קפה מפולים לעסק?",
    a: "מכונת קפסולות פשוטה יותר להפעלה אך העלות לכוס גבוהה יותר לאורך זמן, ותלויה בזמינות הקפסולות. מכונה מפולים (Bean-to-Cup) טוחנת קפה טרי בכל כוס, נותנת טעם קרוב יותר לבית קפה, ולעסק עם צריכה קבועה משתלמת יותר לכוס — בעיקר כשמדובר בעשרות כוסות ביום ומעלה.",
  },
  {
    q: "כמה כוסות קפה ביום מכונה מקצועית לעסק מייצרת?",
    a: "תלוי בדגם: מכונה קומפקטית למשרד קטן מייצרת כ-20–50 כוסות ביום, מכונה מקצועית בינונית עד כ-130 כוסות, ומכונה לעומס גבוה 100+ כוסות ברצף לאורך יום עבודה מלא. אנחנו מתאימים את הדגם למספר העובדים ולשעות השיא בפועל.",
  },
  {
    q: "האם צריך תחזוקה שוטפת למכונת קפה במשרד?",
    a: "כן — ניקוי יומי קצר על ידי הצוות, וטיפול תקופתי (הסרת אבנית, החלפת מסננים) לפי הוראות היצרן. מכונה שמתוחזקת כמו שצריך שומרת על טעם הקפה ומאריכה משמעותית את חיי הציוד.",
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
  name: "מכונות קפה לעסקים ולמשרד",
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
            מכונות קפה לבית ולמשרד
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
      <section className="pt-14 bg-cream" aria-labelledby="home-heading">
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

      {/* Intro — how to choose */}
      <section className="py-14 bg-cream" aria-labelledby="choose-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="choose-heading" className="text-2xl md:text-3xl font-bold text-brown mb-5">
            איך בוחרים מכונת קפה למשרד
          </h2>
          <div className="space-y-4 text-brown/75 leading-relaxed">
            <p>
              הבחירה הנכונה תלויה בשלושה גורמים בעיקר: כמה עובדים יש במשרד, כמה
              כוסות קפה נצרכות ביום (בעיקר בשעות השיא בבוקר), ואיזה סוג חוויית
              קפה חשוב לכם — טעם קרוב לבית קפה, או פשטות הפעלה מקסימלית.
              מכונה קטנה מדי לעומס יומי גבוה תיתקע בשעות השיא; מכונה גדולה מדי
              למשרד קטן היא בזבוז מיותר.
            </p>
            <p>
              אנחנו שולחים מכונות קפה בכל הארץ — מבני ברק וגוש דן ועד תל אביב,
              ירושלים וחיפה — עם שליח עד הדלת.
            </p>
            <p>
              מחפשים פתרון מלא למשרד — מכונה, פולים ושירות במקום אחד? ראו{" "}
              <Link href="/business-solutions" className="text-gold underline hover:no-underline">
                מכונות קפה למשרד ופתרונות קפה לעסקים
              </Link>
              . מתלבטים בין סוגי מכונות?{" "}
              <Link href="/blog/automatic-vs-professional-coffee-machine" className="text-gold underline hover:no-underline">
                מכונה אוטומטית או מקצועית לעסק
              </Link>
              .
            </p>
            <p>
              לא חייבים לקנות: רוב הלקוחות שלנו בוחרים במסלול{" "}
              <Link href="/business-solutions/rental" className="text-gold underline hover:no-underline">
                השכרת מכונת קפה לעסק
              </Link>{" "}
              — המכונה בהשאלה אצלכם בדמי אחזקה חודשיים, בלי השקעה ראשונית בציוד,
              והתחזוקה כלולה.
            </p>
          </div>
        </div>
      </section>

      {/* Machine types comparison */}
      <section className="py-14 bg-cream-dark border-y border-cream" aria-labelledby="types-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="types-heading" className="text-2xl md:text-3xl font-bold text-brown mb-8 text-center">
            שלושת סוגי מכונות הקפה לעסק
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TYPES.map(({ name, good, less, fit }) => (
              <div key={name} className="bg-white rounded-2xl p-6 border border-cream flex flex-col">
                <h3 className="text-brown font-bold mb-3">{name}</h3>
                <p className="text-sm text-brown/70 mb-2">
                  <span className="font-semibold text-gold">יתרון: </span>
                  {good}
                </p>
                <p className="text-sm text-brown/70 mb-2">
                  <span className="font-semibold text-brown/50">מגבלה: </span>
                  {less}
                </p>
                <p className="text-sm text-brown/60 mt-auto pt-3 border-t border-cream">
                  <span className="font-semibold text-brown">מתאים ל: </span>
                  {fit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-cream" aria-labelledby="machines-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="machines-faq-heading" className="text-3xl font-bold text-brown mb-8 text-center">
            שאלות נפוצות על מכונות קפה למשרד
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
            עוד לא בטוחים מה מתאים לכם?{" "}
            <Link
              href="/blog/choosing-office-coffee-machine"
              className="text-gold-dark font-bold underline"
            >
              קראו את המדריך המלא לבחירת מכונת קפה למשרד
            </Link>
            {" "}או ראו את{" "}
            <Link href="/business-solutions" className="text-gold-dark font-bold underline">
              פתרונות קפה לעסקים
            </Link>{" "}
            שלנו לפי גודל הצוות.
          </p>
        </div>
      </section>
    </>
  );
}
