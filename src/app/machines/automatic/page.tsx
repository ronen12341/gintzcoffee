import type { Metadata } from "next";
import Link from "next/link";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

const machines = coffeeMachines
  .filter((m) => (m.machineType ?? "automatic") === "automatic")
  .sort((a, b) => (a.priceNumeric ?? Infinity) - (b.priceNumeric ?? Infinity));
const { min, max } = priceRange(machines);
const philips = minPrice(machines, /Philips/i);
const magnifica = minPrice(machines, /Magnifica Start/i);
const cadorna = minPrice(machines, /Cadorna Milk/i);
const riveliaStart = minPrice(machines, /Rivelia Start/i);
const jura = minPrice(machines, /JURA/i);
const juraE8 = minPrice(machines, /JURA E8 דור 4/i);
const from = (n?: number) => (n ? ` מ-${nis(n)}` : "");

const intro =
  `מכונת קפה טוחנת היא מכונה אוטומטית שטוחנת פולים טריים לכל כוס ומכינה את הקפה בלחיצת כפתור. ` +
  `המחירים אצלנו מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}, עם משלוח חינם עד הבית. ` +
  `לא בטוחים איזו מכונה מתאימה לכם? אנחנו עונים בעצמנו בטלפון, ואת הפולים למכונה אנחנו קולים בבית הקלייה שלנו בבני ברק.`;

const description =
  `מכונת קפה טוחנת אוטומטית מ-${nis(min.priceNumeric as number)}: JURA, דלונגי, פיליפס, גאג'יה, מליטה ועוד. ` +
  `משלוח חינם, תשלומים, עזרה אישית בבחירה ופולים טריים מבית הקלייה שלנו.`;

const title = "מכונת קפה טוחנת אוטומטית — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/automatic" },
  title,
  description,
  openGraph: {
    url: "https://www.gintz.co.il/machines/automatic",
    title: `${title} | קפה גינץ`,
    description,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

// Same Brimag January promo as /machines/delonghi (feature line in the product data).
// Disappears by itself once scripts/remove-delonghi-promo.py runs, or after 31.1.2027.
const promoActive =
  Date.now() < new Date("2027-02-01T00:00:00+02:00").getTime() &&
  machines.some((m) => m.features?.[0]?.startsWith("מבצע תחילת שנה: 3 שנות אחריות"));

const promo = promoActive ? (
  <section className="bg-cream pt-8" aria-label="מבצע תחילת שנה">
    <div className="mx-auto max-w-3xl px-4">
      <div className="rounded-xl border-2 border-gold bg-white p-4">
        <p className="font-bold text-brown">מבצע תחילת שנה על מכונות דלונגי, עד 31.1.2027</p>
        <p className="mt-1 text-sm leading-relaxed text-brown/75">
          על מכונות הקפה הטוחנות של דלונגי: שמיכת פוך זוגית בשווי 299 ש&quot;ח במתנה, ו-3 שנות אחריות בתנאי
          שנרשמים אצל ברימאג תוך יומיים מהרכישה.{" "}
          <Link href="/machines/delonghi" className="underline">
            לכל מכונות דלונגי
          </Link>
        </p>
      </div>
    </div>
  </section>
) : undefined;

const benefits = [
  { title: "משלוח חינם", text: "לכל מכונה, עד הבית, בכל הארץ. עד 7 ימי עסקים" },
  { title: "תשלומים", text: 'עד 3 מ-1,500 ש"ח, עד 6 מעל 5,000 ש"ח' },
  { title: "עזרה אישית בבחירה", text: "בטלפון 03-9600550, בימים א' עד ה', 9 עד 16" },
  { title: "פולים טריים למכונה", text: "אנחנו קולים בעצמנו, בבית הקלייה בבני ברק" },
];

const guide = {
  heading: "איזו מכונת קפה טוחנת מתאימה לכם?",
  items: [
    { name: "טוחנת, אוטומטית או ידנית?", text: "מכונת קפה טוחנת ומכונת קפה אוטומטית הן אותה מכונה: שמים פולים, והיא טוחנת, דוחסת ומכינה לבד. במכונת אספרסו ידנית ממלאים ידית ודוחסים בעצמכם." },
    { name: "שותים בעיקר קפה שחור", text: `מספיקה מכונה פשוטה בלי מערכת חלב אוטומטית, למשל פיליפס${from(philips)}.` },
    { name: "אוהבים קפוצ'ינו ורוצים להקציף לבד", text: `מכונה עם מקציף ידני, למשל דלונגי מגניפיקה Start${from(magnifica)}.` },
    { name: "רוצים קפוצ'ינו בלחיצת כפתור", text: `חפשו הקצפת חלב אוטומטית, למשל ${cadorna ? `Gaggia Cadorna Milk${from(cadorna)} או ` : ""}דלונגי ריבליה Start${from(riveliaStart)}.` },
    { name: "רוצים מגוון גדול של משקאות", text: `מכונות JURA מתחילות${from(jura)}. ב-JURA E8 דור 4 יש 27 משקאות${juraE8 ? `, במחיר ${nis(juraE8)}` : ""}.` },
    { name: "מה עוד כדאי לבדוק", text: "כמה דרגות טחינה יש, כדי לכוון את הטעם לפולים שלכם. ואיך מנקים: בפיליפס, בדלונגי ובגאג'יה יחידת החליטה נשלפת ושוטפים אותה במים. ב-JURA היא לא נשלפת, והמכונה מנקה אותה לבד בתוכנית ניקוי עם טבליות." },
  ],
};

const beans = (
  <section className="py-12 bg-cream" aria-labelledby="beans-heading">
    <div className="max-w-3xl mx-auto px-4">
      <h2 id="beans-heading" className="text-2xl md:text-3xl font-bold text-brown mb-4">מכונה טוחנת צריכה פולים טריים</h2>
      <p className="text-brown/75 leading-relaxed mb-4">
        מכונת קפה טוחנת טוחנת את הפולים רגע לפני כל כוס, ולכן הטעם תלוי קודם כל בפולים. אנחנו בית קלייה, וקולים את
        הפולים שלנו בעצמנו בבני ברק. כוס צריכה כ-8 גרם פולים, כך שבתערובת שלנו ב-120 ש&quot;ח לק&quot;ג כוס יוצאת בערך
        שקל.
      </p>
      <Link href="/beans" className="inline-block rounded-full bg-brown px-6 py-3 font-bold text-cream">
        לפולי הקפה שלנו
      </Link>
    </div>
  </section>
);

const faq = [
  { q: "כמה עולה מכונת קפה טוחנת?", a: `בקפה גינץ מכונת קפה טוחנת חדשה עולה מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.` },
  { q: "איזו מכונת קפה טוחנת מומלצת?", a: "זה תלוי במה שאתם שותים. לקפה שחור מספיקה מכונה פשוטה. לקפוצ'ינו בלחיצת כפתור חפשו הקצפת חלב אוטומטית. למגוון גדול של משקאות יש את JURA. מתלבטים? התקשרו אלינו ל-03-9600550, ונעזור לכם לבחור." },
  { q: "מה ההבדל בין מכונת קפה טוחנת למכונה ידנית?", a: "מכונה טוחנת אוטומטית עושה הכול לבד: טוחנת, דוחסת ומכינה בלחיצת כפתור. במכונה ידנית אתם דוחסים את הקפה בידית ומקציפים את החלב, וזה דורש קצת תרגול." },
  { q: "מכונת קפה טוחנת או מכונת קפסולות?", a: "מכונת קפה פולים טוחנת כל כוס מפולים טריים, ואתם בוחרים איזה קפה לשתות. כוס צריכה כ-8 גרם פולים, כך שבתערובת שלנו ב-120 ש\"ח לק\"ג היא יוצאת בערך שקל, ואין קפסולות לזרוק." },
  { q: "אילו פולים מתאימים למכונה טוחנת?", a: "פולים טריים בקלייה בינונית. מפולים כהים ושמנוניים מאוד כדאי להימנע, כי השמן מצטבר במטחנה. את הפולים שלנו אנחנו קולים בבית הקלייה של קפה גינץ." },
  { q: "איך מנקים מכונת קפה טוחנת?", a: "מרוקנים כל יום את מגש הטפטוף ואת מיכל הפסולת, ומנקים את מערכת החלב אחרי שימוש. אבנית מסירים כשהמכונה מבקשת, לפי הוראות היצרן." },
  { q: "מי נותן אחריות על המכונה?", a: "האחריות היא של היבואן הרשמי של כל מותג, ומשך האחריות לפי הדגם." },
  { q: "כמה עולה המשלוח ותוך כמה זמן המכונה מגיעה?", a: "המשלוח חינם לכל מכונת קפה, לכל הארץ. זמן האספקה הוא עד 7 ימי עסקים. אפשר גם לאסוף בעצמכם מבני ברק, בתיאום מראש." },
  { q: "אפשר לשלם בתשלומים?", a: 'כן. בהזמנה מ-1,500 ש"ח אפשר לשלם בכרטיס אשראי עד 3 תשלומים, ומעל 5,000 ש"ח עד 6 תשלומים.' },
];

export default function Page() {
  return (
    <MachineBrandPage
      slug="automatic"
      h1="מכונות קפה טוחנות ואוטומטיות"
      intro={intro}
      machines={machines}
      siblings={[
        { href: "/machines/espresso", label: "מכונות אספרסו ידניות" },
        { href: "/machines/delonghi", label: "מכונות קפה דלונגי" },
        { href: "/machines/jura", label: "מכונות קפה JURA (יורה)" },
      ]}
      guide={guide}
      guideFirst
      benefits={benefits}
      top={promo}
      extra={beans}
      faq={faq}
    />
  );
}
