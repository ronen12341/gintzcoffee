import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { cities, getCity } from "@/data/cities";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const c = getCity(params.city);
  if (!c) return {};
  const title = `מכונת קפה למשרד ${c.inName} — בהשאלה, עם פולים טריים ושירות`;
  const description = `פתרון קפה למשרדים ולעסקים ${c.inName}: מכונת קפה בהשאלה בדמי טיפול ואחזקה חודשיים, פולים טריים מבית הקלייה בבני ברק, התקנה, הדרכה ושירות שוטף.`;
  return {
    title,
    description,
    alternates: { canonical: `/office-coffee/${c.slug}` },
    openGraph: {
      title: `${title} | קפה גינץ`,
      description,
      url: `https://www.gintz.co.il/office-coffee/${c.slug}`,
      type: "website",
      siteName: "קפה גינץ",
      locale: "he_IL",
      images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
    },
  };
}

export default function CityOfficeCoffeePage({ params }: { params: { city: string } }) {
  const c = getCity(params.city);
  if (!c) notFound();

  const faq = [
    {
      q: `אתם נותנים שירות למשרדים ${c.inName}?`,
      a: `כן. ${c.name} נמצאת בתוך אזור השירות שלנו להצבת מכונות במשרדים: מחיפה ועד יבנה ומתל אביב ועד ירושלים. ההתקנה, ההדרכה והשירות יוצאים מבית הקלייה שלנו בבני ברק.`,
    },
    {
      q: `כמה עולה מכונת קפה למשרד ${c.inName}?`,
      a: "לא קונים את המכונה. משלמים דמי טיפול ואחזקה חודשיים לפי דגם המכונה, ועל פולי הקפה לפי צריכה בפועל. ההתקנה, ההדרכה, השירות והתחזוקה כלולים. אחרי שיחת אפיון קצרה נחזור עם הצעת מחיר מדויקת.",
    },
    {
      q: "איזו מכונה מתאימה למשרד שלנו?",
      a: "זה תלוי בעיקר במספר העובדים ובמשקאות שאתם אוהבים. למשרד קטן מתאימה מכונה אוטומטית קומפקטית עם מיכל מים, ולמשרד בינוני וגדול מכונה אוטומטית בנפח גבוה עם מקרר חלב, כמו JURA E8, X8 או X10.",
    },
    {
      q: "מאיפה מגיעים הפולים?",
      a: "מבית הקלייה שלנו בבני ברק. הפולים נקלים אצלנו ומגיעים למשרד טריים, עד 10 ימים מהקלייה, לפי קצב הצריכה שלכם.",
    },
  ];

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `פתרון קפה למשרד ${c.inName}`,
      serviceType: "הצבת מכונת קפה במשרד ואספקת פולי קפה",
      provider: { "@type": "LocalBusiness", "@id": "https://www.gintz.co.il/#localbusiness", name: "קפה גינץ", telephone: "+97239600550" },
      areaServed: { "@type": "City", name: c.name },
      url: `https://www.gintz.co.il/office-coffee/${c.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "דף הבית", item: "https://www.gintz.co.il" },
        { "@type": "ListItem", position: 2, name: "פתרונות קפה לעסקים", item: "https://www.gintz.co.il/business-solutions" },
        { "@type": "ListItem", position: 3, name: `קפה למשרד ${c.inName}`, item: `https://www.gintz.co.il/office-coffee/${c.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="page-hero" aria-labelledby="city-heading">
        <div className="max-w-2xl mx-auto px-4">
          <h1 id="city-heading" className="text-4xl md:text-5xl font-bold text-cream mb-4">
            מכונת קפה למשרד {c.inName}
          </h1>
          <p className="text-cream/70 text-lg leading-relaxed">
            מכונה בהשאלה, פולים טריים מבית הקלייה שלנו ושירות שוטף — למשרדים ולעסקים {c.inName}.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-brown leading-relaxed space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-cream">
            <h2 className="text-xl font-bold text-brown mb-2">בקצרה</h2>
            <p>
              קפה גינץ מציבה מכונות קפה במשרדים {c.inName}. לא קונים את המכונה: משלמים דמי טיפול ואחזקה
              חודשיים לפי דגם המכונה, ועל פולי הקפה לפי צריכה. ההתקנה, ההדרכה, השירות והתחזוקה כלולים.
              הפולים נקלים בבית הקלייה שלנו בבני ברק. טלפון: <a href="tel:039600550" dir="ltr" className="font-bold">03-9600550</a>.
            </p>
          </div>

          <p>{c.intro}</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">אזורים {c.inName} שאנחנו משרתים</h2>
          <ul className="list-disc list-inside space-y-1">
            {c.areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="text-brown/70">{c.note}</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה כלול</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>מכונת קפה אוטומטית שנבחרת לפי מספר העובדים, בהשאלה</li>
            <li>התקנה, כיול והדרכה לצוות</li>
            <li>שירות ותחזוקה שוטפים במסגרת דמי האחזקה</li>
            <li>פולים טריים מבית הקלייה שלנו, לפי קצב הצריכה</li>
            <li>מקרר חלב למכונות שצריכות אותו</li>
          </ul>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">לפי גודל המשרד</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <Link href="/business-solutions/small-office" className="text-gold-dark font-bold underline">מכונת קפה למשרד קטן</Link> — עד 10 עובדים
            </li>
            <li>
              <Link href="/business-solutions/medium-office" className="text-gold-dark font-bold underline">מכונת קפה למשרד בינוני</Link>
            </li>
            <li>
              <Link href="/business-solutions/large-office" className="text-gold-dark font-bold underline">מכונת קפה למשרד גדול</Link> — כולל ארגונים של אלפי עובדים
            </li>
          </ul>
          <p>
            כל הפרטים על המודל, המכונות והשירות בעמוד{" "}
            <Link href="/business-solutions" className="text-gold-dark font-bold underline">מכונת קפה לעסקים ולמשרד</Link>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream-dark border-y border-cream" aria-labelledby="city-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="city-faq-heading" className="text-3xl font-bold text-brown mb-8 text-center">שאלות נפוצות</h2>
          <div className="space-y-3">
            {faq.map(({ q, a }) => (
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

      <section className="py-10 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center text-brown/70">
          קפה למשרד בערים נוספות:{" "}
          {cities
            .filter((x) => x.slug !== c.slug)
            .map((x, i, arr) => (
              <span key={x.slug}>
                <Link href={`/office-coffee/${x.slug}`} className="text-gold-dark font-bold underline">{x.name}</Link>
                {i < arr.length - 1 ? " · " : ""}
              </span>
            ))}
        </div>
      </section>

      <section className="py-16 bg-cream-dark" id="contact" aria-labelledby="city-contact-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 id="city-contact-heading" className="text-3xl font-bold text-brown mb-2">
              הצעת מחיר למשרד {c.inName}
            </h2>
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
