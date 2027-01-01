import type { Metadata } from "next";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";
import DelonghiCompare, { DelonghiPicks, DelonghiSpecs } from "@/components/DelonghiCompare";

const machines = coffeeMachines.filter((m) => /de'?\s?longhi|דלונגי/i.test(m.name) && !/מטחנ/.test(m.name));
const { min, max } = priceRange(machines);
const start = minPrice(machines, /Magnifica Start/i);
const rivelia = minPrice(machines, /Rivelia/i);
const specialista = minPrice(machines, /La Specialista/i);

const lines = [
  start && `מכונות אוטומטיות מתחילות ב-${nis(start)} (Magnifica Start)`,
  rivelia && `Rivelia מתחילה ב-${nis(rivelia)}`,
  specialista && `ומכונות La Specialista הידניות ב-${nis(specialista)}`,
].filter(Boolean);

const intro =
  `מכונת קפה דלונגי חדשה עולה אצלנו מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}. ` +
  (lines.length ? `${lines.join(", ")}. ` : "") +
  "האחריות היא של היבואן הרשמי, ברימאג. " +
  "לא בטוחים איזה דגם מתאים לכם? אנחנו עונים בעצמנו בטלפון, ואת הפולים למכונה אנחנו קולים בבית הקלייה שלנו בבני ברק.";

const description =
  `מכונת קפה דלונגי חדשה מ-${nis(min.priceNumeric as number)}: Magnifica, Rivelia, Dedica ו-La Specialista, באחריות ברימאג. ` +
  "משלוח חינם, תשלומים, עזרה אישית בבחירה ופולים טריים מבית הקלייה שלנו.";

// The Brimag January promo lives in the product data (feature line "מבצע תחילת שנה: 3 שנות אחריות...").
// It disappears from this page by itself once scripts/remove-delonghi-promo.py runs, or after 31.1.2027.
const promoActive =
  Date.now() < new Date("2027-02-01T00:00:00+02:00").getTime() &&
  machines.some((m) => m.features?.[0]?.startsWith("מבצע תחילת שנה: 3 שנות אחריות"));

const benefits = [
  { title: "משלוח חינם", text: "לכל מכונה, עד הבית, בכל הארץ. עד 7 ימי עסקים" },
  { title: "תשלומים", text: 'עד 3 מ-1,500 ש"ח, עד 6 מעל 5,000 ש"ח' },
  { title: "עזרה אישית בבחירה", text: "בטלפון 03-9600550, בימים א' עד ה', 9 עד 16" },
  { title: "פולים טריים למכונה", text: "אנחנו קולים בעצמנו, בבית הקלייה בבני ברק" },
];

const promo = promoActive ? (
  <section className="bg-cream pt-8" aria-label="מבצע תחילת שנה">
    <div className="mx-auto max-w-3xl px-4">
      <div className="rounded-xl border-2 border-gold bg-white p-4">
        <p className="font-bold text-brown">מבצע תחילת שנה של ברימאג, עד 31.1.2027</p>
        <p className="mt-1 text-sm leading-relaxed text-brown/75">
          על המכונות האוטומטיות ועל סדרת La Specialista: שמיכת פוך זוגית בשווי 299 ש&quot;ח במתנה, ו-3 שנות אחריות
          בתנאי שנרשמים אצל ברימאג תוך יומיים מהרכישה.
        </p>
      </div>
    </div>
  </section>
) : undefined;

const faq = [
  { q: "כמה עולה מכונת קפה דלונגי?", a: `מכונת קפה דלונגי חדשה עולה בקפה גינץ מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.${start ? ` מכונה אוטומטית שטוחנת פולים מתחילה ב-${nis(start)}.` : ""}` },
  { q: "אילו מכונות דלונגי טוחנות פולים?", a: "Magnifica, Dinamica, Rivelia, Eletta, PrimaDonna ו-Maestosa הן אוטומטיות וטוחנות פולים לכל כוס. La Specialista היא ידנית עם מטחנה מובנית. Dedica ו-EC260 עובדות עם קפה טחון, בלי מטחנה." },
  { q: "מה ההבדל בין מגניפיקה לריבליה?", a: "שתיהן אוטומטיות וטוחנות פולים. מגניפיקה פשוטה וזולה יותר. ריבליה חדשה יותר, ובחלק מהדגמים יש שני מכלי פולים, מסך מגע צבעוני והקצפת חלב אוטומטית." },
  {
    q: "מי נותן אחריות על מכונות דלונגי?",
    a:
      "האחריות היא של היבואן הרשמי בישראל, ברימאג." +
      (promoActive
        ? " במבצע תחילת השנה, עד 31.1.2027, המכונות האוטומטיות וסדרת La Specialista מקבלות 3 שנות אחריות, בתנאי שנרשמים אצל ברימאג תוך יומיים מהרכישה. בלי רישום, האחריות היא לשנה."
        : ""),
  },
  { q: "איך מתחזקים מכונת קפה דלונגי אוטומטית?", a: "ברוב הדגמים האוטומטיים יחידת החליטה נשלפת, ושוטפים אותה במים. לניקוי אבנית יש למכונה תוכנית ניקוי משלה. את מגש הטיפות ואת מיכל הקפה המשומש מרוקנים באופן קבוע. את כל השלבים מפרט ספר ההוראות של הדגם." },
  { q: "אילו פולים מתאימים למכונת דלונגי?", a: "למכונות האוטומטיות ולסדרת La Specialista: פולים שלמים וטריים, שנקלו לא מזמן. Dedica ו-EC260 עובדות עם קפה טחון לאספרסו. אנחנו קולים בעצמנו בבני ברק, ואפשר להזמין אצלנו פולים שלמים, או קפה טחון בשקית של 250 גרם." },
  { q: "כמה עולה המשלוח ותוך כמה זמן המכונה מגיעה?", a: "המשלוח חינם לכל מכונת קפה, לכל הארץ. זמן האספקה הוא עד 7 ימי עסקים. אפשר גם לאסוף בעצמכם מבני ברק, בתיאום מראש." },
  { q: "אפשר לשלם על מכונת דלונגי בתשלומים?", a: 'כן. בהזמנה מ-1,500 ש"ח אפשר לשלם בכרטיס אשראי עד 3 תשלומים, ומעל 5,000 ש"ח עד 6 תשלומים.' },
];

const title = "מכונות קפה דלונגי (De'Longhi) — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/delonghi" },
  title,
  description,
  openGraph: {
    url: "https://www.gintz.co.il/machines/delonghi",
    title: `${title} | קפה גינץ`,
    description,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Page() {
  return (
    <MachineBrandPage
      slug="delonghi"
      h1={title}
      intro={intro}
      machines={machines}
      siblings={[{ href: "/machines/jura", label: "מכונות קפה JURA (יורה)" }, { href: "/machines/automatic", label: "מכונות קפה טוחנות ואוטומטיות" }, { href: "/machines/espresso", label: "מכונות אספרסו ידניות" }]}
      benefits={benefits}
      top={promo}
      hideBrands
      beforeGrid={<DelonghiPicks machines={machines} />}
      pageSize={8}
      extra={<>
        <DelonghiCompare machines={machines} />
        <DelonghiSpecs machines={machines} />
      </>}
      faqCollapsed
      faq={faq}
    />
  );
}
