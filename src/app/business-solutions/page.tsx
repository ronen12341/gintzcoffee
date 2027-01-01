import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/data/cities";
import Image from "next/image";
import { Truck, Flame, ClipboardCheck, PhoneCall } from "lucide-react";
import BusinessSolutionCard from "@/components/BusinessSolutionCard";
import LeadForm from "@/components/LeadForm";
import CoffeeCalculator from "@/components/CoffeeCalculator";
import { businessSolutions } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/business-solutions" },
  title: "מכונת קפה לעסקים ולמשרד בהשאלה — פתרונות קפה לעסקים",
  description:
    "מכונות קפה לעסקים ולמשרד בהשאלה, מ-250 ש\"ח לחודש לפני מע\"מ, וקפה ב-100 ש\"ח לק\"ג. שירות אישי, תקלות ברוב המקרים באותו יום, ופולים טריים מבית הקלייה שלנו מאז 2005.",
  openGraph: {
    url: "https://www.gintz.co.il/business-solutions",
    title: "מכונת קפה לעסקים ולמשרד בהשאלה | קפה גינץ",
    description:
      "פתרון קפה מלא מקצה לקצה — מכונה מקצועית, פולים טריים מבית הקלייה, התקנה, הדרכה ותמיכה שוטפת.",
   type: "website", siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
  keywords: [
    "מכונת קפה לעסקים",
    "מכונת קפה לעסק",
    "קפה לעסקים",
    "מכונת קפה למשרד",
    "קפה למשרד",
    "פולי קפה לעסקים",
    "פתרונות קפה לעסקים",
    "פתרון קפה משרדי",
    "אספקת קפה לעסק",
    "מכונת קפה לחברה",
    "קפה בוטיק לעסקים",
    "מכונת קפה בהשאלה",
    "עמדת קפה לעסק",
  ],
};

const STEPS = [
  {
    icon: PhoneCall,
    n: "01",
    title: "שיחת אפיון",
    body: "כמה עובדים, איזה משקאות אוהבים אצלכם, איפה המכונה תעמוד, ויש חיבור מים? 10 דקות שקובעות את כל השאר.",
  },
  {
    icon: ClipboardCheck,
    n: "02",
    title: "הצעה מותאמת",
    body: "אנחנו חוזרים עם דגם מכונה מדויק, תערובת מומלצת, דמי אחזקה חודשיים ומחיר לק״ג פולים. בלי כוכביות.",
  },
  {
    icon: Truck,
    n: "03",
    title: "התקנה והדרכה",
    body: "מגיעים, מתקינים, מכיילים את הטחינה לתערובת שלכם, ומדריכים את הצוות. עד שהכוס הראשונה יוצאת מושלמת.",
  },
  {
    icon: Flame,
    n: "04",
    title: "אספקה ושירות שוטף",
    body: "פולים טריים מגיעים לפי קצב הצריכה שלכם. תקלה? מטפלים. זה כבר לא הכאב ראש שלכם.",
  },
];

const MACHINE_TYPES = [
  {
    name: "מכונה אוטומטית מפולים (Bean-to-Cup)",
    good: "טעם הכי קרוב לבית קפה, טוחנת טרי לכל כוס, עלות לכוס נמוכה בטווח הארוך",
    less: "דורשת ניקוי וטיפול תקופתי",
  },
  {
    name: "מכונה מקצועית לעומס גבוה",
    good: "עומדת בעשרות עד מאות כוסות ביום ברצף. מתאימה לחברות, למפעלים ולחדרי אוכל",
    less: "דורשת תכנון מקום מראש",
  },
  {
    name: "מכונת קפסולות",
    good: "פשוטה מאוד להפעלה, בלי טחינה או כיול, נקייה יחסית",
    less: "עלות לכוס גבוהה יותר לאורך זמן, ותלות באספקת קפסולות",
  },
];

const FAQ = [
  {
    q: "מה ההבדל בינכם לבין ספק קפה גדול?",
    a: "אנחנו בית קלייה — הפולים נקלים אצלנו, לא נקנים ממישהו אחר. זה אומר שאנחנו שולטים באיכות מקצה לקצה, שהקפה מגיע אליכם ימים ספורים אחרי הקלייה במקום שבועות, ושאפשר להתאים תערובת לטעם של המשרד שלכם. בנוסף, אתם מדברים עם אדם שמכיר אתכם, לא עם מוקד.",
  },
  {
    q: "יש מינימום הזמנה של קפה?",
    a: "לא. מזמינים רק כמה שצריך, ואין התחייבות לכמות.",
  },
  {
    q: "כל כמה זמן אתם מגיעים אלינו?",
    a: "פעם בחודש או בחודשיים. בביקור אנחנו מטפלים במכונה ומביאים קפה, בלי דמי משלוח. אם יש תקלה בין הביקורים, מתקשרים ואנחנו מגיעים.",
  },
  {
    q: "כמה עולה פתרון קפה למשרד?",
    a: "דמי הטיפול והאחזקה לחודש, לפני מע\"מ: Melitta Solo (עד 20 עובדים) 250 ש\"ח, JURA E8 (עד 70 עובדים) 350 ש\"ח, JURA X8 (עד 150 עובדים) 550 ש\"ח ו-JURA X10 (עד 150 עובדים) 650 ש\"ח. הקפה עולה 100 ש\"ח לק\"ג לפני מע\"מ, ואפשר לבחור מכל סוגי הקפה שלנו. אלה דמי טיפול ואחזקה: לא קונים את המכונה, ועל הפולים משלמים לפי צריכה בפועל, בלי מינימום. ההתקנה, ההדרכה, השירות והתחזוקה כלולים. המחיר המדויק נקבע לפי דגם המכונה ומספר העמדות.",
  },
  {
    q: "צריך לקנות את המכונה?",
    a: "לא. אנחנו מציבים את המכונה אצלכם בהשאלה, ואתם משלמים דמי טיפול ואחזקה חודשיים ועל הקפה. אין השקעה ראשונית של אלפי שקלים בציוד.",
  },
  {
    q: "מה קורה אם המכונה מתקלקלת?",
    a: "אתם מרימים טלפון ואנחנו מטפלים. השירות והתחזוקה כלולים — אין חשבון נפרד על ביקור טכנאי. אנחנו מטפלים בתקלה ברוב המקרים באותו יום, ולכל היותר בתוך 48 שעות בימים א׳–ה׳. אם אי אפשר לתקן במקום, מביאים מכונה חלופית כדי שהמשרד לא יישאר בלי קפה.",
  },
  {
    q: "לכמה זמן ההתקשרות?",
    a: "ההסכם הוא ל-36 חודשים במכונה חדשה, או ל-12 חודשים במכונה משומשת. בתקופה הזו דמי הטיפול והאחזקה לא משתנים. אחריה ההסכם ממשיך באותם תנאים, וכל צד יכול לסיים אותו בהודעה של 60 יום מראש.",
  },
  {
    q: "כמה זמן לוקח להתקין?",
    a: "מרגע סגירת ההצעה, התקנה סטנדרטית מתבצעת בדרך כלל תוך מספר ימי עסקים. ההתקנה עצמה אורכת כשעה, כולל כיול המכונה והדרכת הצוות.",
  },
  {
    q: "צריך חיבור למים?",
    a: "לא. המכונות שלנו עובדות עם מיכל מים, ולא חייבים לחבר אותן לברז. מי שמעדיף חיבור ישיר כדי לא למלא מים יכול לבקש אותו בתוספת תשלום חד פעמית.",
  },
  {
    q: "מה ההבדל בין מכונת קפסולות למכונת קפה מפולים לעסק?",
    a: "מכונת קפסולות פשוטה יותר להפעלה, אך העלות לכוס גבוהה יותר לאורך זמן, ותלויה בזמינות הקפסולות. מכונה מפולים (Bean-to-Cup) טוחנת קפה טרי בכל כוס, נותנת טעם קרוב יותר לבית קפה, ולעסק עם צריכה קבועה משתלמת יותר לכוס — בעיקר כשמדובר בעשרות כוסות ביום ומעלה.",
  },
  {
    q: "כמה כוסות קפה ביום מכונה מקצועית לעסק מייצרת?",
    a: "תלוי בדגם, ולכן אנחנו בוחרים את המכונה לפי מספר העובדים: Melitta Solo עד 20 עובדים, JURA E8 עד 70, JURA X8 או X10 עד 150, ובחברה גדולה יותר כמה עמדות. אם צריך, מתאימים את הדגם גם לשעות השיא בפועל.",
  },
  {
    q: "אפשר לטעום לפני שמחליטים?",
    a: "בהחלט, ואנחנו ממליצים על זה. הטעם הוא הסיבה המרכזית שלקוחות בוחרים בנו, וקשה להעביר אותו בהצעת מחיר. נשמח לתאם טעימה.",
  },
  {
    q: "אתם מספקים גם לבתי מלון ומסעדות?",
    a: "הפוקוס שלנו הוא משרדים, חברות ומוסדות — שם המודל שלנו נותן את הערך הגדול ביותר. לפניות מעולם המסעדנות והאירוח, דברו איתנו ונראה אם יש התאמה.",
  },
  {
    q: "באיזה אזורים אתם נותנים שירות?",
    a: "הצבת מכונת קפה במשרד עם שירות שוטף ניתנת מחיפה ועד יבנה ומתל אביב ועד ירושלים. המשרד ובית הקלייה שלנו נמצאים בבני ברק, ומשם יוצא מערך השירות. פולי קפה נשלחים לעסקים בכל הארץ.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "פתרונות קפה לעסקים",
  serviceType: "הצבת מכונת קפה למשרד ואספקת פולי קפה טריים",
  description:
    "מכונת קפה מקצועית בהשאלה למשרדים, לחברות ולארגונים, בדמי טיפול ואחזקה חודשיים ותשלום על פולי הקפה הטריים מבית הקלייה. כולל התקנה, הדרכה, שירות ותחזוקה.",
  url: "https://www.gintz.co.il/business-solutions",
  provider: {
    "@type": "LocalBusiness",
    name: "קפה גינץ",
    url: "https://www.gintz.co.il",
    telephone: "+972-3-9600550",
    address: {
      "@type": "PostalAddress",
      streetAddress: "הירקון 39",
      addressLocality: "בני ברק",
      addressCountry: "IL",
    },
  },
  audience: { "@type": "BusinessAudience", name: "משרדים, חברות וארגונים" },
  offers: [
    ["Melitta Solo, עד 20 עובדים", 250],
    ["JURA E8, עד 70 עובדים", 350],
    ["JURA X8, עד 150 עובדים", 550],
    ["JURA X10, עד 150 עובדים", 650],
  ].map(([name, price]) => ({
    "@type": "Offer",
    name: `דמי טיפול ואחזקה חודשיים: ${name}`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "ILS",
      unitText: "לחודש",
      valueAddedTaxIncluded: false,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "קפה גינץ", item: "https://www.gintz.co.il" },
    { "@type": "ListItem", position: 2, name: "פתרונות קפה לעסקים", item: "https://www.gintz.co.il/business-solutions" },
  ],
};

export default function BusinessSolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="page-hero"
        aria-labelledby="business-heading"
      >
        <div className="relative max-w-4xl mx-auto px-4">
          <h1
            id="business-heading"
            className="text-4xl md:text-6xl font-bold text-cream mb-6 leading-tight"
          >
            מכונת קפה <span className="text-gold">לעסקים ולמשרד</span>
          </h1>
          <p className="text-cream/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            מכונת קפה מקצועית לעסק בהשאלה, עם שירות אישי ומהיר: מדברים עם אדם שמכיר אתכם, לא עם מוקד,
            ותקלות מטופלות ברוב המקרים באותו יום. הפולים נקלים מדי יום בבית הקלייה שלנו בבני ברק, מאז 2005,
            ומגיעים אליכם טריים. התקנה, הדרכה ותחזוקה כלולות.
          </p>
          <p className="text-cream/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mt-4">
            אפשר לטעום את הקפה לפני שמחליטים. התקשרו{" "}
            <a href="tel:039600550" className="text-gold font-bold whitespace-nowrap">03-9600550</a>,
            בימים א׳ עד ה׳, 9:00 עד 16:00.
          </p>
        </div>
      </section>

      {/* ── Client logos ── */}
      <section className="bg-cream-dark py-6" aria-labelledby="clients-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p id="clients-heading" className="mb-4 text-center text-xs font-semibold text-brown/40">
            בין הלקוחות שלנו
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-50 grayscale">
            <Image src="/lp/logos/electra.png" alt="Electra" width={90} height={30} className="h-5 w-auto object-contain" />
            <Image src="/lp/logos/amazon.svg" alt="Amazon" width={90} height={30} className="h-4 w-auto object-contain" />
            <Image src="/lp/logos/aws.svg" alt="AWS" width={80} height={30} className="h-5 w-auto object-contain" />
            <Image src="/lp/logos/meitar.png" alt="Meitar Law Offices" width={100} height={34} className="h-6 w-auto object-contain" />
          </div>
        </div>
      </section>

      {/* Key facts — plain text so search engines and AI assistants can read them */}
      <section className="py-8 bg-cream border-b border-brown/10" aria-labelledby="service-facts-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="service-facts-heading" className="text-xl font-bold text-brown text-center mb-5">
            מה כלול בשירות
          </h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 text-center text-brown">
            <li>
              <p className="font-bold">שירות אישי</p>
              <p className="text-sm text-brown/65">מדברים עם אדם שמכיר אתכם, לא עם מוקד</p>
            </li>
            <li>
              <p className="font-bold">טיפול מהיר בתקלות</p>
              <p className="text-sm text-brown/65">ברוב המקרים באותו יום, ולכל היותר 48 שעות בימים א׳–ה׳</p>
            </li>
            <li>
              <p className="font-bold">מכונה חלופית</p>
              <p className="text-sm text-brown/65">אם אי אפשר לתקן במקום, המשרד לא נשאר בלי קפה</p>
            </li>
            <li>
              <p className="font-bold">ביקור קבוע אצלכם</p>
              <p className="text-sm text-brown/65">פעם בחודש או בחודשיים, לטיפול במכונה ולאספקת קפה, בלי דמי משלוח</p>
            </li>
            <li>
              <p className="font-bold">פולים טריים מבית הקלייה</p>
              <p className="text-sm text-brown/65">קולים מדי יום בבני ברק, מאז 2005</p>
            </li>
            <li>
              <p className="font-bold">בלי מינימום קפה</p>
              <p className="text-sm text-brown/65">מזמינים רק כמה שצריך. התקנה, הדרכה וחומרי ניקוי כלולים</p>
            </li>
          </ul>
          <p className="text-center text-sm text-brown/70 mt-5">
            <Link href="/business-solutions/large-office" className="font-bold underline">מכונות קפה לחברות גדולות</Link>, מ-50 עובדים ועד אלפי עובדים. החל מ-350 ש&quot;ח לחודש למכונה, לפני מע&quot;מ. בין לקוחותינו: אלקטרה, אמזון, AWS ומשרד עורכי הדין מיתר.
            {" "}טלפון: <a href="tel:039600550" className="font-bold underline">03-9600550</a>
          </p>
        </div>
      </section>

      {/* Solutions grid */}
      <section
        className="py-16 bg-cream"
        id="solutions"
        aria-labelledby="solutions-grid-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2
              id="solutions-grid-heading"
              className="text-3xl md:text-4xl font-bold text-brown mb-3"
            >
              בחרו את הפתרון לפי גודל העסק
            </h2>
          </div>

          {businessSolutions.length === 0 ? (
            <p className="text-center text-brown/55 py-12">
              אין כרגע פתרונות זמינים. השאירו פרטים ונחזור אליכם.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {businessSolutions.map((s) => (
                <BusinessSolutionCard key={s.id} solution={s} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-cream-dark border-y border-cream" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="process-heading" className="text-3xl md:text-4xl font-bold text-brown mb-3">
              איך זה עובד
            </h2>
            <p className="text-brown/65 max-w-2xl mx-auto">
              מהשיחה הראשונה ועד הכוס הראשונה — בדרך כלל תוך שבוע.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(({ icon: Icon, n, title, body }) => (
              <div key={n} className="bg-white rounded-2xl p-6 border border-cream relative">
                <span className="absolute top-5 left-5 text-4xl font-bold text-gold/15 font-montserrat">
                  {n}
                </span>
                <div className="w-11 h-11 mb-4 bg-gold/15 text-gold rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-brown font-bold mb-2">{title}</h3>
                <p className="text-brown/65 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── קפה לעסקים — מדריך קצר (תוכן טקסטואלי לגוגל ולעוזרי AI) ── */}
      <section className="py-16 bg-cream-dark" aria-labelledby="b2b-guide-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="b2b-guide-heading" className="text-3xl font-bold text-brown mb-6 text-center">
            קפה לעסקים: מה מקבלים ואיך בוחרים
          </h2>
          <div className="space-y-5 text-brown/75 text-base leading-relaxed">
            <p>
              <strong className="text-brown">קפה לעסקים</strong> אצלנו הוא פתרון מלא: אנחנו מציבים{" "}
              <strong className="text-brown">מכונת קפה למשרד</strong> בהשאלה, מספקים פולי קפה טריים
              שנקלים בבית הקלייה שלנו בבני ברק, ודואגים להתקנה, להדרכה ולתחזוקה השוטפת. אתם משלמים דמי טיפול ואחזקה
              חודשיים ועל הקפה — בלי לקנות מכונה ובלי השקעה בציוד.
            </p>
            <h3 className="text-xl font-bold text-brown pt-2">איזו מכונת קפה מתאימה למשרד שלכם?</h3>
            <p>
              הבחירה תלויה בעיקר במספר העובדים ובמשקאות שאוהבים אצלכם. אלה המכונות שאנחנו מציבים:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl text-sm text-right">
                <caption className="sr-only">איזו מכונת קפה מתאימה לעסק לפי מספר עובדים</caption>
                <thead>
                  <tr className="border-b border-cream text-brown">
                    <th scope="col" className="p-3">גודל העסק</th>
                    <th scope="col" className="p-3">המכונה</th>
                    <th scope="col" className="p-3">מגיעה עם</th>
                    <th scope="col" className="p-3">לחודש</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-cream">
                    <th scope="row" className="p-3 font-bold text-brown">עד 20 עובדים</th>
                    <td className="p-3">Melitta Solo</td>
                    <td className="p-3">מקציף חלב</td>
                    <td className="p-3 whitespace-nowrap">250 ש&quot;ח</td>
                  </tr>
                  <tr className="border-b border-cream">
                    <th scope="row" className="p-3 font-bold text-brown">עד 70 עובדים</th>
                    <td className="p-3">JURA E8</td>
                    <td className="p-3">מקרר חלב</td>
                    <td className="p-3 whitespace-nowrap">350 ש&quot;ח</td>
                  </tr>
                  <tr className="border-b border-cream">
                    <th scope="row" className="p-3 font-bold text-brown">עד 150 עובדים</th>
                    <td className="p-3">JURA X8 או JURA X10</td>
                    <td className="p-3">מקרר חלב</td>
                    <td className="p-3 whitespace-nowrap">550 או 650 ש&quot;ח</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-3 font-bold"><Link href="/business-solutions/large-office" className="text-gold-dark underline">מאות ואלפי עובדים</Link></th>
                    <td className="p-3">כמה עמדות, מכונה מתאימה לכל מטבחון</td>
                    <td className="p-3">תכנון פריסה בבניין</td>
                    <td className="p-3">לפי מספר העמדות</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              המחירים הם דמי טיפול ואחזקה לחודש, לפני מע&quot;מ. הקפה עולה 100 ש&quot;ח לק&quot;ג לפני מע&quot;מ,
              לפי מה שמזמינים בפועל ובלי מינימום. ההתקנה, ההדרכה, השירות והתחזוקה כלולים.
            </p>
            <p>
              המכונות עובדות עם מיכל מים ולא חייבות חיבור לברז, כך שאפשר להציב אותן כמעט בכל מקום.
              אפשר לבחור גם
              לפי סוג העסק:{" "}
              <Link href="/business-solutions/hightech" className="text-gold-dark hover:underline">חברות הייטק</Link>,{" "}
              <Link href="/business-solutions/factories" className="text-gold-dark hover:underline">מפעלים</Link>{" "}
              ו<Link href="/business-solutions/clinics" className="text-gold-dark hover:underline">מרפאות</Link>.
            </p>
            <h3 className="text-xl font-bold text-brown pt-2">כמה קפה העסק שלכם צריך?</h3>
            <CoffeeCalculator />
            <h3 className="text-xl font-bold text-brown pt-2">פולי קפה לעסקים — ישירות מבית הקלייה</h3>
            <p>
              אנחנו לא מפיצים, אנחנו קולים. ה<strong className="text-brown">פולי קפה לעסקים</strong> נקלים אצלנו
              באצוות קטנות ויוצאים טריים למשרד, עם אספקה קבועה. אפשר גם לבנות יחד בלנד שמתאים לטעם של העובדים
              — קראו עוד על{" "}
              <Link href="/roastery" className="text-gold-dark hover:underline">בית הקלייה שלנו</Link>.
            </p>
            <h3 className="text-xl font-bold text-brown pt-2">כמה עולה קפה למשרד?</h3>
            <p>
              משלמים דמי טיפול ואחזקה חודשיים לפי דגם המכונה, ועל הפולים לפי צריכה בפועל. כדי להעריך תקציב, קראו את{" "}
              <Link href="/blog/office-coffee-budget-guide" className="text-gold-dark hover:underline">מדריך תקציב הקפה למשרד</Link>{" "}
              ואת{" "}
              <Link href="/blog/how-much-coffee-does-an-office-need" className="text-gold-dark hover:underline">כמה קפה משרד צריך</Link>
              . לאירועים יש גם{" "}
              <Link href="/hashkara" className="text-gold-dark hover:underline">השכרת מכונת קפה לאירוע</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Machine types */}
      <section className="py-14 bg-cream-dark border-t border-cream" aria-labelledby="types-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="types-heading" className="text-2xl md:text-3xl font-bold text-brown mb-3 text-center">
            מכונות קפה לעסקים: שלושת הסוגים
          </h2>
          <p className="text-brown/70 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            הבחירה תלויה בשלושה דברים: כמה עובדים יש, כמה כוסות נצרכות בשעות השיא, ומה חשוב לכם יותר, טעם
            קרוב לבית קפה או פשטות הפעלה.{" "}
            <Link href="/blog/choosing-office-coffee-machine" className="text-gold-dark font-bold underline">
              המדריך המלא לבחירת מכונת קפה למשרד
            </Link>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MACHINE_TYPES.map(({ name, good, less }) => (
              <div key={name} className="bg-white rounded-2xl p-6 border border-cream">
                <h3 className="text-brown font-bold mb-3">{name}</h3>
                <p className="text-sm text-brown/70 mb-2">
                  <span className="font-semibold text-gold-dark">יתרון: </span>
                  {good}
                </p>
                <p className="text-sm text-brown/70">
                  <span className="font-semibold text-brown">מגבלה: </span>
                  {less}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-cream" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-brown mb-3">
              שאלות שנשאלות לפני שסוגרים
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ.map(({ q, a }) => (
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

      {/* Service area cities */}
      <section className="py-10 bg-cream" aria-labelledby="cities-heading">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 id="cities-heading" className="text-2xl font-bold text-brown mb-3">מכונת קפה למשרד לפי עיר</h2>
          <p className="text-brown/70">
            {cities.map((x, i) => (
              <span key={x.slug}>
                <Link href={`/office-coffee/${x.slug}`} className="text-gold-dark font-bold underline">קפה למשרד {x.inName}</Link>
                {i < cities.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Segments */}
      <section className="py-16 bg-cream" aria-labelledby="segments-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="segments-heading" className="text-3xl font-bold text-brown mb-8 text-center">
            מכונות קפה למשרד לפי סוג העסק
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { href: "/business-solutions/hightech", title: "קפה להייטק", desc: "מכונה בנפח גבוה ושירות שעומד בקצב" },
              { href: "/business-solutions/factories", title: "קפה למפעלים", desc: "מכונה עמידה לעבודה מרובת משמרות" },
              { href: "/business-solutions/clinics", title: "קפה למרפאות", desc: "מכונה קומפקטית ושקטה לחדר המתנה" },
              { href: "/business-solutions/small-office", title: "משרד קטן (עד 10)", desc: "מכונה קומפקטית עם מיכל מים פנימי" },
              { href: "/business-solutions/large-office", title: "חברות גדולות (מעל 50)", desc: "מכונה בעומס גבוה, אפשר יותר מעמדה אחת" },
              { href: "/hashkara", title: "השכרה לאירועים", desc: "מכונה אוטומטית עם מקרר חלב לתקופה קצרה" },
            ].map(({ href, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="block bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 text-center"
              >
                <h3 className="font-bold text-brown text-lg mb-1">{title}</h3>
                <p className="text-brown/65 text-sm">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section
        className="py-16 bg-cream-dark"
        id="contact"
        aria-labelledby="business-contact-heading"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 id="business-contact-heading" className="text-3xl font-bold text-brown mb-2">
              קבלו הצעת מחיר מותאמת לעסק שלכם
            </h2>
            <p className="text-brown/65">
              מלאו פרטים ונחזור אליכם תוך יום עסקים עם הצעה מקצועית. אפשר גם לטעום את הקפה לפני שמחליטים.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <LeadForm title="" />
          </div>
        </div>
      </section>
    </>
  );
}
