import Link from "next/link";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import BusinessSolutionCard from "@/components/BusinessSolutionCard";
import ProductCard from "@/components/ProductCard";
import { businessSolutions, coffeeBeans, coffeeMachines } from "@/data/products";

// Products shown in the homepage "הנמכרים שלנו" strip. Hidden products drop out
// automatically (coffeeBeans/coffeeMachines already filter them).
const SHOP_BEAN_IDS = ["espresso-blend", "single-origin-ethiopia"];
const SHOP_MACHINE_IDS = ["jura-e8", "melitta-solo-silver"];
const shopBeans = coffeeBeans.filter((b) => SHOP_BEAN_IDS.includes(b.id));
const shopMachines = coffeeMachines.filter((m) => SHOP_MACHINE_IDS.includes(m.id));

const CATEGORIES = [
  { href: "/beans", title: "פולי קפה", sub: "קלויים טרי אצלנו", image: "/coffee-bag.jpg", cta: "לקנייה" },
  { href: "/business-solutions", title: "פתרונות קפה לעסקים", sub: "מכונה, פולים ושירות", image: "/images/jura-x10.jpg", badge: "הצעת מחיר", cta: "לפרטים" },
  { href: "/machines", title: "מכונות חדשות", sub: "JURA, Lelit ועוד", image: "/images/products/machine-ena8.jpg", cta: "לקנייה" },
  { href: "/bargains", title: "מכונות משומשות", sub: "בדיקה טכנית מלאה", image: "/images/products/used-jura-x8.jpg", badge: "מציאון", cta: "לקנייה" },
];


const HOME_FAQ = [
  {
    q: "איך עובד פתרון קפה למשרד של קפה גינץ?",
    a: "אנחנו מציבים במשרד מכונת קפה בהשאלה, בלי לקנות אותה. משלמים דמי טיפול ואחזקה חודשיים לפי דגם המכונה, ועל פולי הקפה לפי צריכה. ההתקנה, ההדרכה, השירות והתחזוקה כלולים.",
  },
  {
    q: "באילו אזורים אתם נותנים שירות למשרדים?",
    a: "הצבת מכונה במשרד עם שירות שוטף ניתנת מחיפה ועד יבנה ומתל אביב ועד ירושלים. פולי קפה ומכונות שנקנות באתר נשלחים לכל הארץ.",
  },
  {
    q: "כמה עולים פולי קפה באתר?",
    a: "תערובות הבית 120 ש\"ח לק\"ג, ופולים חד-זניים ופרימיום 140 ש\"ח לק\"ג. משלוח חינם בהזמנה מעל 400 ש\"ח, אחרת 60 ש\"ח. אספקה עד 7 ימי עסקים.",
  },
  {
    q: "למי מתאים פתרון הקפה למשרד?",
    a: "לחברות ולארגונים מ-50 עובדים ועד אלפי עובדים, כולל כמה קומות ואתרים. אנחנו לא מציבים מכונות בבתי קפה ובמסעדות.",
  },
];

export default function HomePage() {
  const site = "https://www.gintz.co.il";
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "קפה גינץ",
    alternateName: "Gintz Coffee",
    url: site,
    logo: `${site}/logo.png`,
    description:
      "בית קלייה בוטיק מאז 2005. פתרונות קפה למשרד ולעסק: מכונות קפה, פולי קפה טריים וכוסות ממותגות בהתאמה אישית.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+97239600550",
      contactType: "sales",
      areaServed: "IL",
      availableLanguage: ["he"],
    },
    sameAs: [
      "https://wa.me/97239600550",
      "https://www.facebook.com/gintzcoffee",
      "https://www.instagram.com/gintzcoffee",
    ],
  };
  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site}/#localbusiness`,
    name: "קפה גינץ",
    alternateName: "Gintz Coffee",
    url: site,
    logo: `${site}/logo.png`,
    image: `${site}/logo.png`,
    telephone: "+97239600550",
    email: "sales@gintz.co.il",
    description:
      "בית קלייה בוטיק מאז 2005 בבני ברק. פתרונות קפה למשרדים ולארגונים: מכונות קפה, פולי קפה טריים קלויים אצלנו, מכונות קפה חדשות ומשומשות, והשכרת מכונות לאירועים.",
    foundingDate: "2005",
    address: {
      "@type": "PostalAddress",
      streetAddress: "הירקון 39, קומה 3",
      addressLocality: "בני ברק",
      addressCountry: "IL",
    },
    sameAs: [
      "https://www.facebook.com/gintzcoffee",
      "https://www.instagram.com/gintzcoffee",
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "קפה גינץ",
    url: site,
    inLanguage: "he-IL",
    publisher: { "@type": "Organization", name: "קפה גינץ" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {/* ── Hero — category tiles ── */}
      <section className="bg-white pb-10 pt-8 sm:pb-14 sm:pt-12" aria-labelledby="home-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center sm:mb-10">
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold-dark sm:text-sm">
              בית קלייה בוטיק · מאז 2005
            </p>
            <h1 id="home-heading" className="text-2xl font-bold text-brown sm:text-3xl">
              קפה לעסקים ולמשרד, פולי קפה טריים ומכונות קפה
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brown/70 sm:text-base">
              <Link href="/roastery" className="underline">בית קלייה לקפה</Link> בבני ברק מאז 2005.{" "}
              <Link href="/business-solutions" className="font-semibold text-gold-dark underline-offset-2 hover:underline">
                מכונת קפה למשרד בהשאלה
              </Link>
              , בלי לקנות אותה. משלמים דמי טיפול ואחזקה חודשיים, החל מ-350 ש&quot;ח למכונה לפני מע&quot;מ, ועל פולי הקפה לפי צריכה. השירות כלול.{" "}
              <Link href="/business-solutions/large-office" className="font-semibold text-gold-dark underline-offset-2 hover:underline">
                פתרונות קפה לחברות גדולות
              </Link>
              , מ-50 עובדים ועד אלפי עובדים.
              מה תרצו להזמין היום?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative flex flex-col items-center overflow-hidden rounded-3xl bg-gradient-to-b from-cream to-cream-dark px-3 pb-5 pt-4 text-center shadow-sm ring-1 ring-brown/[0.06] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-gold/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-5 sm:pb-7 sm:pt-6"
              >
                {c.badge && (
                  <span className="absolute start-3 top-3 z-10 rounded-full bg-gold px-3 py-1 text-xs font-bold text-white shadow-sm sm:text-sm">
                    {c.badge}
                  </span>
                )}
                <div className="relative aspect-square w-full">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    priority
                    className="object-contain p-2 mix-blend-multiply transition duration-500 group-hover:scale-105 sm:p-4"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <h2 className="mt-2 text-lg font-bold leading-tight text-brown sm:mt-4 sm:text-2xl">{c.title}</h2>
                <p className="mt-1 text-sm text-brown/65 sm:text-base">{c.sub}</p>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-brown px-4 py-1.5 text-sm font-bold text-cream transition group-hover:bg-gold sm:mt-4 sm:px-6 sm:py-2 sm:text-base">
                  {c.cta} ←
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Shop — direct purchase ── */}
      <section className="scroll-mt-20 bg-cream py-16 sm:py-20" id="shop" aria-labelledby="shop-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <h2 id="shop-heading" className="text-3xl font-bold text-brown sm:text-4xl">
              הנמכרים שלנו
            </h2>
            <div className="flex gap-3">
              <Link href="/beans" className="btn btn-secondary btn-sm">כל הפולים ←</Link>
              <Link href="/machines" className="btn btn-secondary btn-sm">כל המכונות ←</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {shopBeans.map((b) => (
              <ProductCard
                key={b.id}
                name={b.name}
                description={b.description}
                image={b.image}
                priceRange={b.price ? `${b.price} לק"ג` : b.price}
                ctaHref={`/beans/${b.id}`}
                ctaLabel="לקנייה ←"
              />
            ))}
            {shopMachines.map((m) => (
              <ProductCard
                key={m.id}
                name={m.name}
                description={m.description}
                image={m.image}
                priceRange={m.price}
                detailHref={`/machines/${m.id}`}
                {...(m.colors?.length
                  ? { ctaHref: `/machines/${m.id}`, ctaLabel: "בחירת צבע ←" }
                  : {
                      cartItem: {
                        id: m.id,
                        name: m.name,
                        price: m.price,
                        priceNumeric: m.priceNumeric,
                        category: "machine" as const,
                        image: m.image,
                      },
                    })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Business Solutions — the headline pitch ── */}
      <section
        className="bg-white py-16 sm:py-20"
        id="business-solutions"
        aria-labelledby="home-solutions-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2
                id="home-solutions-heading"
                className="mb-2 text-3xl font-bold text-brown sm:text-4xl"
              >
                פתרונות קפה למשרד
              </h2>
              <p className="text-brown/70">
                מכונה, פולים, התקנה ושירות, לפי גודל המשרד.
              </p>
            </div>
            <Link
              href="/business-solutions"
              className="hidden flex-shrink-0 items-center gap-2 font-bold text-brown transition-colors hover:text-gold md:inline-flex"
            >
              לכל הפתרונות ←
            </Link>
          </div>

          {businessSolutions.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
              {businessSolutions.slice(0, 3).map((s) => (
                <BusinessSolutionCard key={s.id} solution={s} variant="home" />
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link href="/business-solutions" className="btn btn-secondary btn-lg">
              כל הפתרונות לעסקים ←
            </Link>
          </div>

          {/* Quote form — for office coffee solutions only */}
          <div
            id="contact"
            className="mx-auto mt-12 max-w-2xl scroll-mt-24"
            aria-labelledby="contact-heading"
          >
            <div className="text-center mb-8">
              <h2 id="contact-heading" className="text-2xl font-bold text-brown mb-2">
                פתרון קפה למשרד? קבלו הצעת מחיר
              </h2>
              <p className="text-brown/65">השאירו פרטים ונחזור אליכם תוך שעות ספורות</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <LeadForm title="" />
            </div>
          </div>
        </div>
      </section>


      {/* ── FAQ ── */}
      <section className="py-14 bg-cream" aria-labelledby="home-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="home-faq-heading" className="text-2xl font-bold text-brown mb-6 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-3">
            {HOME_FAQ.map(({ q, a }) => (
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
