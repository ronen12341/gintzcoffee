import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/coffee-beans-for-business" },
  title: "פולי קפה לעסקים: איך מזמינים, כמה צריך וכמה זה עולה",
  description:
    "מדריך להזמנת פולי קפה לעסק ולמשרד: איזה פולים לבחור, כמה קילו בחודש לפי מספר עובדים, מחירים לק\"ג, משלוח וטריות - מבית קלייה גינץ, מאז 2005.",
  openGraph: {
    title: "פולי קפה לעסקים: איך מזמינים, כמה צריך וכמה זה עולה",
    description: "מדריך להזמנת פולי קפה לעסק ולמשרד: איזה פולים לבחור, כמה קילו בחודש לפי מספר עובדים, מחירים לק\"ג, משלוח וטריות - מבית קלייה גינץ, מאז 2005.",
    url: "https://www.gintz.co.il/blog/coffee-beans-for-business",
    type: "article",
    siteName: "קפה גינץ", locale: "he_IL", images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Post() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "פולי קפה לעסקים: איך מזמינים, כמה צריך וכמה זה עולה",
            description: "מדריך להזמנת פולי קפה לעסק ולמשרד: איזה פולים לבחור, כמה קילו בחודש לפי מספר עובדים, מחירים לק\"ג, משלוח וטריות - מבית קלייה גינץ, מאז 2005.",
            author: { "@type": "Organization", name: "קפה גינץ" },
            publisher: { "@type": "Organization", name: "קפה גינץ" },
            datePublished: "2026-12-01",
            dateModified: "2026-12-01",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://www.gintz.co.il/blog/coffee-beans-for-business",
            },
            inLanguage: "he",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {"@type": "Question", "name": "כמה עולה קילו פולי קפה לעסק בגינץ?", "acceptedAnswer": {"@type": "Answer", "text": "תערובות הבית עולות ₪120 לק\"ג, ופולים חד-זניים ותערובות פרימיום עולים ₪140 לק\"ג."}},
              {"@type": "Question", "name": "כמה עולה המשלוח?", "acceptedAnswer": {"@type": "Answer", "text": "משלוח עולה ₪60, וחינם בהזמנה מעל ₪400 - כלומר החל מכ-4 ק\"ג תערובת."}},
              {"@type": "Question", "name": "כמה טריים הפולים כשהם מגיעים?", "acceptedAnswer": {"@type": "Answer", "text": "הפולים נקלים אצלנו בבית הקלייה ומגיעים טריים - עד 10 ימים מהקלייה."}},
              {"@type": "Question", "name": "כמה פולים צריך משרד של 20 עובדים בחודש?", "acceptedAnswer": {"@type": "Answer", "text": "בערך 7–9 ק\"ג בחודש, לפי כ-2.5 כוסות לעובד ביום וכ-8 גרם לכוס. אחרי חודש-חודשיים מתאימים לפי הצריכה בפועל."}},
              {"@type": "Question", "name": "איזה פולים מתאימים למכונה אוטומטית במשרד?", "acceptedAnswer": {"@type": "Answer", "text": "בדרך כלל קלייה בינונית, כמו Gold+ או Titanium, שמתאימה גם לאספרסו וגם למשקאות חלב ולא משאירה שמנים במטחנה."}},
              {"@type": "Question", "name": "האם אפשר לקבל גם מכונת קפה למשרד?", "acceptedAnswer": {"@type": "Answer", "text": "כן. גינץ מציבה מכונות קפה במשרדים ובמקומות עבודה, ואתם משלמים על הפולים. פרטים בעמוד פתרונות לעסקים."}}
            ],
          }),
        }}
      />

      <section className="page-hero" aria-labelledby="post-heading">
        <div className="max-w-2xl mx-auto px-4">
          <h1 id="post-heading" className="text-3xl md:text-4xl font-bold text-cream mb-4">
            פולי קפה לעסקים: איך מזמינים, כמה צריך וכמה זה עולה
          </h1>
          <p className="text-cream/60 text-sm">6 דקות קריאה · 1 בדצמבר 2026</p>
        </div>
      </section>

      <section className="py-14 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-brown leading-relaxed space-y-5">
          <p>
            עסק שמגיש קפה לעובדים או ללקוחות מגיע מהר מאוד לאותה שאלה: מאיפה להזמין פולי קפה באופן קבוע, כמה להזמין וכמה זה יעלה. הסופר והרשתות נוחים לשקית אחת, אבל כשמדובר בכמה קילו בחודש, ההבדל בין פולים שנקלו לפני שבוע לבין פולים שעמדו על המדף חודשים מורגש בכל כוס. במדריך הזה ריכזנו את מה שחשוב לדעת לפני שמזמינים פולי קפה לעסק - מבית קלייה שעובד עם משרדים מאז 2005.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה ההבדל בין פולי קפה לעסקים לבין פולים לבית?</h2>
          <p>
            הפולים עצמם יכולים להיות זהים, אבל הצורך שונה. בעסק הקפה נשתה כל יום, בכמויות, ובדרך כלל במכונה אוטומטית שמשמשת עשרות אנשים. לכן שלושה דברים חשובים יותר מאשר בבית: טריות קבועה בכל משלוח, טעם עקבי שלא משתנה מהזמנה להזמנה, ומחיר לקילו שמאפשר לתכנן תקציב. כשמזמינים ישירות מבית קלייה, יודעים מתי הפולים נקלו ומי קלה אותם, ואפשר לקבל אותם בכמות שמתאימה לקצב השתייה במשרד.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">כמה פולי קפה צריך עסק בחודש?</h2>
          <p>
            כלל האצבע פשוט: כוס במכונה אוטומטית צורכת כ-7–9 גרם פולים, ועובד ממוצע שותה 2–3 כוסות ביום עבודה. מכפילים במספר העובדים ובכ-22 ימי עבודה בחודש ומקבלים הערכה. הטבלה מסכמת את המספרים, כולל עלות משוערת בתערובת בית:
          </p>
          <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-brown text-cream"><th className="p-3 text-right">מספר עובדים</th><th className="p-3 text-right">פולים לחודש (משוער)</th><th className="p-3 text-right">עלות חודשית בתערובת ₪120/ק&quot;ג</th><th className="p-3 text-right">משלוח</th></tr></thead><tbody><tr className="border-b border-brown/10"><td className="p-3">עד 10</td><td className="p-3">~4 ק&quot;ג</td><td className="p-3">~₪480</td><td className="p-3">חינם</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3">10–20</td><td className="p-3">~7 ק&quot;ג</td><td className="p-3">~₪840</td><td className="p-3">חינם</td></tr><tr className="border-b border-brown/10"><td className="p-3">20–50</td><td className="p-3">~18 ק&quot;ג</td><td className="p-3">~₪2,160</td><td className="p-3">חינם</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3">50–100</td><td className="p-3">~35 ק&quot;ג</td><td className="p-3">~₪4,200</td><td className="p-3">חינם</td></tr></tbody></table></div>
          <p>
            ההערכה תמיד משוערת: בחורף ובתקופות עומס שותים יותר, ויש עובדים ששותים כוס אחת ויש ששותים חמש. כדאי להתחיל בכמות זהירה ולהתאים אחרי חודש-חודשיים. הסבר מפורט על החישוב תמצאו במדריך <Link href="/blog/how-much-coffee-does-an-office-need" className="text-gold-dark font-bold underline">כמה קפה צריך למשרד בחודש</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">כמה עולים פולי קפה לעסק?</h2>
          <p>
            בגינץ המחירים קבועים ושקופים: תערובות הבית עולות ₪120 לק&quot;ג, ופולים חד-זניים ותערובות פרימיום עולים ₪140 לק&quot;ג. משלוח עולה ₪60 והוא חינם בהזמנה מעל ₪400. בפועל, משרד שמזמין 4 ק&quot;ג תערובת ומעלה כבר מקבל משלוח חינם, ולכן לרוב משתלם יותר להזמין פעם אחת כמות חודשית מסודרת מאשר כמה הזמנות קטנות.
          </p>
          <p>
            כשמשווים מחירים, חשוב להשוות קילו מול קילו ולבדוק גם את תאריך הקלייה. שקית זולה שנקלתה לפני חודשים תיתן קפה שטוח, והעובדים פשוט ישתו פחות או יביאו קפה מהבית. את התמונה המלאה של עלות הקפה במשרד, כולל מכונה ותחזוקה, פרסנו ב<Link href="/blog/office-coffee-budget-guide" className="text-gold-dark font-bold underline">מדריך תקציב הקפה למשרד</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">איזה פולים לבחור לעסק?</h2>
          <p>
            רוב המשרדים עובדים עם מכונה אוטומטית, ולכן קלייה בינונית היא בחירה בטוחה: היא נותנת אספרסו טעים, עובדת טוב עם חלב, ולא משאירה שמנים שסותמים את המטחנה. מי שאוהבים קפה חזק ומריר יעדיפו קלייה כהה בסגנון איטלקי. לאירוח לקוחות ולחדרי ישיבות אפשר להוסיף תערובת פרימיום או פולים חד-זניים.
          </p>
          <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-brown text-cream"><th className="p-3 text-right">פולים</th><th className="p-3 text-right">קלייה</th><th className="p-3 text-right">מחיר לק&quot;ג</th><th className="p-3 text-right">מתאים במיוחד ל</th></tr></thead><tbody><tr className="border-b border-brown/10"><td className="p-3"><Link href="/beans/office-blend" className="text-gold-dark font-bold underline">Gold+</Link></td><td className="p-3">בינונית</td><td className="p-3">₪120</td><td className="p-3">מכונה אוטומטית במשרד, שתייה יומיומית</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3"><Link href="/beans/titanium-blend" className="text-gold-dark font-bold underline">Titanium</Link></td><td className="p-3">בינונית</td><td className="p-3">₪120</td><td className="p-3">אספרסו חזק ומשקאות חלב</td></tr><tr className="border-b border-brown/10"><td className="p-3"><Link href="/beans/espresso-blend" className="text-gold-dark font-bold underline">Gold</Link></td><td className="p-3">בינונית</td><td className="p-3">₪120</td><td className="p-3">אספרסו וקפוצ׳ינו</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3"><Link href="/beans/silver-blend" className="text-gold-dark font-bold underline">Silver</Link></td><td className="p-3">כהה, סגנון איטלקי</td><td className="p-3">₪120</td><td className="p-3">מי שאוהבים קפה חזק ומריר</td></tr><tr className="border-b border-brown/10"><td className="p-3"><Link href="/beans/premium-blend" className="text-gold-dark font-bold underline">Premium</Link></td><td className="p-3">בינונית</td><td className="p-3">₪140</td><td className="p-3">חדרי ישיבות ואירוח לקוחות</td></tr><tr className="border-b border-brown/10 bg-white/50"><td className="p-3"><Link href="/beans/colombia-supremo" className="text-gold-dark font-bold underline">קולומביה</Link></td><td className="p-3">בינונית</td><td className="p-3">₪140</td><td className="p-3">חד-זני למי שמחפש טעם נקי ומאוזן</td></tr></tbody></table></div>
          <p>
            את כל הפולים, עם תיאור טעמים לכל אחד, אפשר לראות ב<Link href="/beans" className="text-gold-dark font-bold underline">עמוד פולי הקפה</Link>. אם עדיין לא בטוחים, ב<Link href="/blog/coffee-beans-by-taste" className="text-gold-dark font-bold underline">מדריך פולי קפה לפי טעם</Link> יש השוואה מלאה, ואנחנו גם עוזרים להתאים את הקפה לטעם של הצוות.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">איך שומרים על טריות כשמזמינים כמות?</h2>
          <p>
            אצלנו הפולים מגיעים טריים - עד 10 ימים מהקלייה. כדי שיישארו כך גם במשרד, כדאי לשמור את השקיות סגורות, הרחק מחום ומאור, ולא במקרר. פותחים שקית אחת בכל פעם ומוזגים למיכל המכונה רק כמות לכמה ימים. אם העסק צורך הרבה, עדיף לחלק את הכמות החודשית לשני משלוחים מאשר להחזיק מלאי גדול. עוד על הנושא במדריך <Link href="/blog/fresh-coffee-beans" className="text-gold-dark font-bold underline">איך יודעים שהקפה באמת טרי</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">הזמנה קבועה או לפי הצורך?</h2>
          <p>
            יש עסקים שמעדיפים להזמין רק כשהמלאי נגמר, ויש שמעדיפים אספקה קבועה. הזמנה לפי הצורך גמישה, אבל קל לשכוח ולהישאר יום-יומיים בלי קפה - וזה בדיוק היום שבו כולם שמים לב. אספקה קבועה, למשל פעם בחודש או פעם בשבועיים, שומרת על מלאי יציב ועל פולים טריים, ומקלה על הנהלת החשבונות כי ההוצאה צפויה. בשני המקרים כדאי למנות אחראי אחד במשרד שעוקב אחרי המלאי ומעדכן אותנו אם הצריכה עולה או יורדת, כך שהכמות תמיד מתאימה לקצב השתייה בפועל.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">מה לבדוק לפני שבוחרים ספק פולי קפה לעסק?</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>האם הספק קולה בעצמו, ומופיע תאריך קלייה על האריזה</li>
            <li>מחיר לקילו ועלות משלוח - כולל מאיזה סכום המשלוח חינם</li>
            <li>האם הטעם עקבי בין משלוח למשלוח</li>
            <li>אפשרות לטעום ולהתאים קלייה לפני שמתחייבים</li>
            <li>האם יש פתרון מלא שכולל גם מכונת קפה למשרד</li>
          </ul>
          <p>
            עוד שאלות שכדאי לשאול מופיעות במדריך <Link href="/blog/choosing-office-coffee-supplier" className="text-gold-dark font-bold underline">איך בוחרים ספק קפה למשרד</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">פולים ומכונה במקום אחד</h2>
          <p>
            משרדים שעוד אין להם מכונה יכולים לקבל מאיתנו מכונת קפה למשרד בהשאלה, בדמי טיפול ואחזקה חודשיים ותשלום על הפולים. כך יש כתובת אחת לקפה, לטריות ולשירות. כל הפרטים בעמוד <Link href="/business-solutions" className="text-gold-dark font-bold underline">פתרונות קפה לעסקים</Link>, ואפשר להכיר גם את <Link href="/roastery" className="text-gold-dark font-bold underline">בית הקלייה שלנו</Link>.
          </p>

          <h2 className="text-2xl font-bold text-brown mt-8 mb-3">שאלות נפוצות</h2>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">כמה עולה קילו פולי קפה לעסק בגינץ?</h3>
          <p>תערובות הבית עולות ₪120 לק&quot;ג, ופולים חד-זניים ותערובות פרימיום עולים ₪140 לק&quot;ג.</p>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">כמה עולה המשלוח?</h3>
          <p>משלוח עולה ₪60, וחינם בהזמנה מעל ₪400 - כלומר החל מכ-4 ק&quot;ג תערובת.</p>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">כמה טריים הפולים כשהם מגיעים?</h3>
          <p>הפולים נקלים אצלנו בבית הקלייה ומגיעים טריים - עד 10 ימים מהקלייה.</p>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">כמה פולים צריך משרד של 20 עובדים בחודש?</h3>
          <p>בערך 7–9 ק&quot;ג בחודש, לפי כ-2.5 כוסות לעובד ביום וכ-8 גרם לכוס. אחרי חודש-חודשיים מתאימים לפי הצריכה בפועל.</p>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">איזה פולים מתאימים למכונה אוטומטית במשרד?</h3>
          <p>בדרך כלל קלייה בינונית, כמו Gold+ או Titanium, שמתאימה גם לאספרסו וגם למשקאות חלב ולא משאירה שמנים במטחנה.</p>
          <h3 className="text-lg font-bold text-brown mt-5 mb-1">האם אפשר לקבל גם מכונת קפה למשרד?</h3>
          <p>כן. גינץ מציבה מכונות קפה במשרדים ובמקומות עבודה, ואתם משלמים על הפולים. פרטים בעמוד פתרונות לעסקים.</p>

          <div className="bg-white rounded-2xl shadow-sm p-6 text-center mt-10">
            <h3 className="text-xl font-bold text-brown mb-2">מזמינים פולי קפה לעסק?</h3>
            <p className="text-brown/65 mb-4">גינץ - בית קלייה מאז 2005. תערובות ₪120 לק&quot;ג, משלוח חינם מעל ₪400.</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link
                href="/beans"
                className="inline-flex items-center justify-center gap-2 bg-gold text-brown font-bold px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
              >
                לכל פולי הקפה
              </Link>
              <a
                href="tel:039600550"
                className="inline-flex items-center justify-center gap-2 border border-brown/20 text-brown px-6 py-3 rounded-full hover:border-gold transition-colors"
              >
                03-9600550
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
