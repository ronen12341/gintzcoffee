import type { Metadata } from "next";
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
  `המחירים אצלנו מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}, עם משלוח עד הדלת.`;

const title = "מכונת קפה טוחנת אוטומטית — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/automatic" },
  title,
  description: intro.slice(0, 160),
  openGraph: {
    url: "https://www.gintz.co.il/machines/automatic",
    title: `${title} | קפה גינץ`,
    description: intro,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const guide = {
  heading: "איך בוחרים מכונת קפה טוחנת?",
  items: [
    { name: "שותים בעיקר קפה שחור", text: `מספיקה מכונה פשוטה בלי מערכת חלב אוטומטית, למשל פיליפס${from(philips)}.` },
    { name: "אוהבים קפוצ'ינו ורוצים להקציף לבד", text: `מכונה עם מקציף ידני, למשל דלונגי מגניפיקה Start${from(magnifica)}.` },
    { name: "רוצים קפוצ'ינו בלחיצת כפתור", text: `חפשו הקצפת חלב אוטומטית, למשל ${cadorna ? `Gaggia Cadorna Milk${from(cadorna)} או ` : ""}דלונגי ריבליה Start${from(riveliaStart)}.` },
    { name: "רוצים מגוון גדול של משקאות", text: `מכונות JURA מתחילות${from(jura)}. ב-JURA E8 דור 4 יש 27 משקאות${juraE8 ? `, במחיר ${nis(juraE8)}` : ""}.` },
  ],
};

const faq = [
  { q: "כמה עולה מכונת קפה טוחנת?", a: `בקפה גינץ מכונת קפה טוחנת חדשה עולה מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.` },
  { q: "מה ההבדל בין מכונת קפה טוחנת למכונה ידנית?", a: "מכונה טוחנת אוטומטית עושה הכול לבד: טוחנת, דוחסת ומכינה בלחיצת כפתור. במכונה ידנית אתם דוחסים את הקפה בידית ומקציפים את החלב, וזה דורש קצת תרגול." },
  { q: "אילו פולים מתאימים למכונה טוחנת?", a: "פולים טריים בקלייה בינונית. מפולים כהים ושמנוניים מאוד כדאי להימנע, כי השמן מצטבר במטחנה. את הפולים שלנו אנחנו קולים בבית הקלייה של קפה גינץ." },
  { q: "איך מנקים מכונת קפה טוחנת?", a: "מרוקנים כל יום את מגש הטפטוף ואת מיכל הפסולת, ומנקים את מערכת החלב אחרי שימוש. אבנית מסירים כשהמכונה מבקשת, לפי הוראות היצרן." },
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
      faq={faq}
    />
  );
}
