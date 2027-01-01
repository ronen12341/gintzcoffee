import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/where-to-buy-fresh-coffee-beans" },
  title: "פולי קפה מחיר — כמה עולה ק״ג ואיפה לקנות?",
  description:
    "פולי קפה מחיר: קילו תערובת 120 ש״ח, ממוצא יחיד 140 ש״ח ו-250 גרם ב-45 ש״ח, בערך שקל לכוס אספרסו. מה משפיע על המחיר, כמה צריך לחודש ואיפה לקנות, עם משלוח חינם מעל 400 ש״ח.",
  openGraph: {
    title: "פולי קפה מחיר — כמה עולה ק״ג ואיפה לקנות? | קפה גינץ",
    description: "סופר, רשתות או בית קלייה — איפה קונים פולי קפה טריים ומה לבדוק.",
    url: "https://www.gintz.co.il/blog/where-to-buy-fresh-coffee-beans",
    type: "article",
   siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const ARTICLE_LD = {"@context": "https://schema.org", "@type": "Article", "headline": "פולי קפה: כמה עולה ק״ג ואיפה כדאי לקנות?", "author": {"@type": "Organization", "name": "קפה גינץ"}, "publisher": {"@type": "Organization", "name": "קפה גינץ"}, "datePublished": "2026-11-28", "dateModified": "2027-01-01", "mainEntityOfPage": {"@type": "WebPage", "@id": "https://www.gintz.co.il/blog/where-to-buy-fresh-coffee-beans"}, "inLanguage": "he"};

const FAQ_LD = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "איפה הכי כדאי לקנות פולי קפה טריים?", "acceptedAnswer": {"@type": "Answer", "text": "בבית קלייה שמציין תאריך קלייה ושולח זמן קצר אחרי הקלייה. בסופרמרקט בדרך כלל יש רק תאריך תפוגה, בלי תאריך קלייה."}}, {"@type": "Question", "name": "כמה עולים פולי קפה טריים בישראל?", "acceptedAnswer": {"@type": "Answer", "text": "בבית הקלייה גינץ ק״ג פולי קפה עולה 120 ש״ח לתערובת, ו-140 ש״ח לפולים ממוצא יחיד ול-Premium. שקית של 250 גרם עולה 45 ש״ח. המשלוח לכל הארץ עולה 60 ש״ח, וחינם בהזמנה מעל 400 ש״ח."}}, {"@type": "Question", "name": "האם אפשר להזמין פולי קפה טריים עם משלוח עד הבית?", "acceptedAnswer": {"@type": "Answer", "text": "כן. קפה גינץ שולח פולים טריים לכל הארץ תוך עד 7 ימי עסקים — 60 ש״ח משלוח, וחינם בהזמנה מעל 400 ש״ח."}}, {"@type": "Question", "name": "כמה זמן פולי קפה נשארים טריים?", "acceptedAnswer": {"@type": "Answer", "text": "חלון הטעם הטוב ביותר הוא בשבועות הראשונים אחרי הקלייה. אחסנו בכלי אטום, במקום קריר וחשוך — לא במקרר."}}, {"@type": "Question", "name": "כמה עולה כוס קפה מפולים?", "acceptedAnswer": {"@type": "Answer", "text": "לכוס אספרסו צריך כ-8 גרם פולים. בקילו תערובת של 120 ש״ח כוס עולה בערך שקל, בקילו של 140 ש״ח בערך 1.10 ש״ח, ובשקית של 250 גרם ב-45 ש״ח בערך 1.45 ש״ח."}}, {"@type": "Question", "name": "משתלם יותר לקנות קילו או 250 גרם?", "acceptedAnswer": {"@type": "Answer", "text": "קילו משתלם יותר: קילו תערובת עולה 120 ש״ח, וארבע שקיות של 250 גרם עולות 180 ש״ח. שקית של 250 גרם מתאימה כדי לטעום סוג חדש, או למי ששותה מעט ורוצה לגמור את השקית כשהיא עוד טרייה."}}]};

export default function WhereToBuyFreshCoffeeBeansPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <section className="page-hero" aria-labelledby="post-heading">
        <div className="max-w-2xl mx-auto px-4">
          <h1 id="post-heading" className="text-3xl md:text-4xl font-bold text-cream mb-4">
            פולי קפה: כמה עולה ק״ג ואיפה כדאי לקנות?
          </h1>
          <p className="text-cream/60 text-sm">6 דקות קריאה · 28 בנובמבר 2026</p>
          <div className="mt-6 rounded-2xl bg-cream/10 border border-gold/40 p-5 text-center">
            <p className="text-cream font-bold mb-3">פולי קפה טריים מבית הקלייה גינץ, החל מ-120 ש״ח לק״ג</p>
            <Link
              href="/beans"
              className="inline-flex items-center justify-center bg-gold text-brown font-bold px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
            >
              לכל פולי הקפה ולהזמנה
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-brown leading-relaxed space-y-5">
          <h2 className="text-2xl font-bold text-brown mb-3">כמה עולים פולי קפה?</h2>

          <p>בבית הקלייה גינץ ק״ג פולי קפה עולה 120 ש״ח לתערובת, ו-140 ש״ח לפולים ממוצא יחיד ול-Premium. שקית של 250 גרם עולה 45 ש״ח. המשלוח לכל הארץ עולה 60 ש״ח, וחינם בהזמנה מעל 400 ש״ח.</p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brown text-cream"><th className="p-3 text-right">אריזה</th><th className="p-3 text-right">מחיר</th><th className="p-3 text-right">לק״ג</th><th className="p-3 text-right">לכוס אספרסו</th></tr>
              </thead>
              <tbody>
                <tr className="border-b border-brown/10"><td className="p-3">קילו תערובת</td><td className="p-3 whitespace-nowrap">120 ש״ח</td><td className="p-3 whitespace-nowrap">120 ש״ח</td><td className="p-3 whitespace-nowrap">בערך שקל</td></tr>
                <tr className="border-b border-brown/10 bg-white/50"><td className="p-3">קילו ממוצא יחיד או Premium</td><td className="p-3 whitespace-nowrap">140 ש״ח</td><td className="p-3 whitespace-nowrap">140 ש״ח</td><td className="p-3 whitespace-nowrap">בערך 1.10 ש״ח</td></tr>
                <tr className="border-b border-brown/10"><td className="p-3">שקית 250 גרם</td><td className="p-3 whitespace-nowrap">45 ש״ח</td><td className="p-3 whitespace-nowrap">180 ש״ח</td><td className="p-3 whitespace-nowrap">בערך 1.45 ש״ח</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-brown/70">המחיר לכוס מחושב לפי <span className="whitespace-nowrap">כ-8 גרם</span> פולים לכוס אספרסו. המחירים סופיים, לפני משלוח.</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">כמה פולי קפה צריך לחודש?</h2>

          <p>מי ששותה שתי כוסות אספרסו ביום צריך כחצי קילו פולים בחודש. קילו תערובת ב-120 ש״ח מספיק לו לכחודשיים, כלומר בערך 60 ש״ח לחודש. אם קונים שתי שקיות של 250 גרם כל חודש, יוצא 90 ש״ח לחודש.</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה משפיע על המחיר של פולי קפה?</h2>

          <ul className="list-disc list-inside space-y-2">
            <li><strong>גודל האריזה:</strong> בקילו המחיר לק״ג נמוך בשליש מאשר בשקיות של 250 גרם.</li>
            <li><strong>סוג הפולים:</strong> תערובת עולה 120 ש״ח לק״ג, ופולים ממוצא יחיד ו-Premium עולים 140 ש״ח.</li>
            <li><strong>המשלוח:</strong> 60 ש״ח, וחינם מעל 400 ש״ח. כלומר <span className="whitespace-nowrap">מ-4 קילו</span> תערובת המשלוח כבר חינם.</li>
            <li><strong>הטריות:</strong> פולים זולים שחיכו חודשים על המדף איבדו חלק מהטעם, ולכן כדאי לבדוק תאריך קלייה ולא רק מחיר.</li>
          </ul>

          <p>לא בטוחים כמה להזמין או איזה סוג? התקשרו ונעזור לכם אישית: <a href="tel:039600550" className="text-gold-dark font-bold whitespace-nowrap">03-9600550</a>, בימים א׳ עד ה׳, 9:00 עד 16:00.</p>

          <p><Link href="/beans" className="text-gold-dark text-lg font-bold underline">פולי קפה מבית הקלייה — לכל הסוגים ולהזמנה</Link></p>

          <p>מחפשים <Link href="/blog/fresh-coffee-beans" className="text-gold-dark font-bold underline">פולי קפה טריים</Link> בישראל? יש כמה מקומות לקנות — והם לא שווים. ההבדל העיקרי הוא <strong>כמה זמן עבר מהקלייה</strong>: פולי קפה מתחילים לאבד ארומה כבר בשבועות שאחרי הקלייה, ושקית שנקלתה בחו״ל ועברה משלוח, מחסן ומדף כבר רחוקה מהשיא שלה. הנה המדריך לבחירה.</p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">איפה אפשר לקנות פולי קפה בישראל?</h2>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brown text-cream"><th className="p-3 text-right">איפה</th><th className="p-3 text-right">טריות</th><th className="p-3 text-right">מה לבדוק</th></tr>
              </thead>
              <tbody>
                <tr className="border-b border-brown/10"><td className="p-3">סופרמרקט</td><td className="p-3">בדרך כלל אין תאריך קלייה — רק תאריך תפוגה</td><td className="p-3">אם אין תאריך קלייה על השקית, סביר שהיא ישנה</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3">רשתות ובתי קפה</td><td className="p-3">משתנה</td><td className="p-3">לשאול מתי נקלו הפולים ואם נקלים במקום</td></tr><tr className="border-b border-brown/10"><td className="p-3">בית קלייה עם משלוח</td><td className="p-3">הכי טרי — נקלה קרוב למשלוח</td><td className="p-3">תאריך קלייה, מקור הפולים ורמת קלייה מפורטת</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה לבדוק לפני שקונים פולי קפה</h2>

          <ul className="list-disc list-inside space-y-2">
            <li><strong>תאריך קלייה</strong> — לא תאריך תפוגה. זה הנתון שקובע את הטעם.</li>
            <li><strong>רמת קלייה</strong> — בהירה (פירותי וחומצי), בינונית (מאוזן), כהה (מר וגוף כבד).</li>
            <li><strong>טעמים</strong> — בית קלייה רציני מפרט טעמים: שוקולד, אגוזים, פירות, הדרים.</li>
            <li><strong>התאמה למכונה</strong> — למכונה אוטומטית עדיפה קלייה בינונית. <Link href="/blog/coffee-beans-for-automatic-machine" className="text-gold-dark font-bold underline">אילו פולים מתאימים למכונה אוטומטית</Link>.</li>
            <li><strong>משלוח</strong> — כמה זמן לוקח ומאיזה סכום הוא חינם.</li>
          </ul>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">פולי קפה טריים מבית הקלייה גינץ</h2>

          <p>קפה גינץ הוא בית קלייה בבני ברק מאז 2005. הפולים נקלים אצלנו ונשלחים טריים — עד 10 ימים מהקלייה — במשלוח עד הבית או לעסק בכל הארץ.</p>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brown text-cream"><th className="p-3 text-right">מה</th><th className="p-3 text-right">פרטים</th></tr>
              </thead>
              <tbody>
                <tr className="border-b border-brown/10"><td className="p-3">מחיר</td><td className="p-3">תערובות מ-120 ש״ח לק״ג, פולים ממוצא יחיד 140 ש״ח לק״ג</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3">משלוח</td><td className="p-3">60 ש״ח, וחינם בהזמנה מעל 400 ש״ח</td></tr><tr className="border-b border-brown/10"><td className="p-3">זמן אספקה</td><td className="p-3">עד 7 ימי עסקים</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3">תערובות</td><td className="p-3">Gold, Gold+, Silver, Silver+, Platinium, Titanium, Premium, Premium+, House Blend</td></tr><tr className="border-b border-brown/10"><td className="p-3">ממוצא יחיד</td><td className="p-3">ברזיל, קולומביה, קוסטה ריקה, אתיופיה</td></tr>
              </tbody>
            </table>
          </div>
          <p>לא בטוחים מה לבחור? <Link href="/blog/coffee-beans-by-taste" className="text-gold-dark font-bold underline">מדריך פולי קפה לפי טעם</Link> · <Link href="/beans" className="text-gold-dark font-bold underline">לכל הפולים ולהזמנה</Link></p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">שאלות נפוצות</h2>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">איפה הכי כדאי לקנות פולי קפה טריים?</h3>

          <p>בבית קלייה שמציין תאריך קלייה ושולח זמן קצר אחרי הקלייה. בסופרמרקט בדרך כלל יש רק תאריך תפוגה, בלי תאריך קלייה.</p>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">כמה עולים פולי קפה טריים בישראל?</h3>

          <p>בבית הקלייה גינץ ק״ג פולי קפה עולה 120 ש״ח לתערובת, ו-140 ש״ח לפולים ממוצא יחיד ול-Premium. שקית של 250 גרם עולה 45 ש״ח. המשלוח לכל הארץ עולה 60 ש״ח, וחינם בהזמנה מעל 400 ש״ח.</p>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">האם אפשר להזמין פולי קפה טריים עם משלוח עד הבית?</h3>

          <p>כן. קפה גינץ שולח פולים טריים לכל הארץ תוך עד 7 ימי עסקים — 60 ש״ח משלוח, וחינם בהזמנה מעל 400 ש״ח.</p>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">כמה זמן פולי קפה נשארים טריים?</h3>

          <p>חלון הטעם הטוב ביותר הוא בשבועות הראשונים אחרי הקלייה. אחסנו בכלי אטום, במקום קריר וחשוך — לא במקרר.</p>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">כמה עולה כוס קפה מפולים?</h3>

          <p>לכוס אספרסו צריך <span className="whitespace-nowrap">כ-8 גרם</span> פולים. בקילו תערובת של 120 ש״ח כוס עולה בערך שקל, בקילו של 140 ש״ח בערך 1.10 ש״ח, ובשקית של 250 גרם ב-45 ש״ח בערך 1.45 ש״ח.</p>

          <h3 className="text-xl font-bold text-brown mt-6 mb-2">משתלם יותר לקנות קילו או 250 גרם?</h3>

          <p>קילו משתלם יותר: קילו תערובת עולה 120 ש״ח, וארבע שקיות של 250 גרם עולות 180 ש״ח. שקית של 250 גרם מתאימה כדי לטעום סוג חדש, או למי ששותה מעט ורוצה לגמור את השקית כשהיא עוד טרייה.</p>

          <div className="bg-white rounded-2xl shadow-sm p-6 text-center mt-10">
            <h3 className="text-xl font-bold text-brown mb-2">פולים טריים, ישר מבית הקלייה</h3>
            <p className="text-brown/65 mb-4">תערובות מ-120 ש״ח לק״ג · משלוח חינם מעל 400 ש״ח</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link
                href="/beans"
                className="inline-flex items-center justify-center gap-2 bg-gold text-brown font-bold px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
              >
                להזמנת פולי קפה
              </Link>
              <a
                href="tel:039600550"
                className="inline-flex items-center justify-center gap-2 border border-brown/20 text-brown px-6 py-3 rounded-full hover:border-gold transition-colors"
              >
                📞 03-9600550
              </a>
            </div>
          </div>

          <h2 className="text-xl font-bold text-brown mt-10 mb-3">פוסטים קשורים</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><Link href="/beans" className="text-gold-dark font-bold underline">פולי קפה טריים מבית הקלייה — להזמנה באתר</Link></li>
            <li><Link href="/blog/fresh-coffee-beans" className="text-gold-dark font-bold underline">פולי קפה טריים: 4 סימנים שהקפה באמת טרי</Link></li>
            <li><Link href="/blog/coffee-beans-by-taste" className="text-gold-dark font-bold underline">פולי קפה לפי טעם — איזה פולים לבחור</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
