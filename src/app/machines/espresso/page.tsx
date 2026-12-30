import type { Metadata } from "next";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

const machines = coffeeMachines
  .filter((m) => m.machineType === "manual" && !/מטחנת/.test(m.name))
  .sort((a, b) => (a.priceNumeric ?? Infinity) - (b.priceNumeric ?? Infinity));
const { min, max } = priceRange(machines);
const dedica = minPrice(machines, /Dedica Duo/i);
const specialista = minPrice(machines, /La Specialista/i);
const lelitGrinder = minPrice(machines, /PL042/i);
const domus = minPrice(machines, /Domus Bar/i);
const maraX = minPrice(machines, /Mara/i);
const profitec = minPrice(machines, /Profitec/i);
const micra = minPrice(machines, /Linea Micra/i);
const from = (n?: number) => (n ? ` (מ-${nis(n)})` : "");

const intro =
  `מכונת אספרסו ידנית מתאימה למי שרוצה לשלוט בטעם: ממלאים ידית בקפה טחון, דוחסים ומקציפים חלב לבד. ` +
  `המחירים אצלנו מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}, עם משלוח עד הדלת.`;

const title = "מכונת אספרסו ידנית — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/espresso" },
  title,
  description: intro.slice(0, 160),
  openGraph: {
    url: "https://www.gintz.co.il/machines/espresso",
    title: `${title} | קפה גינץ`,
    description: intro,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const guide = {
  heading: "איך בוחרים מכונת אספרסו?",
  items: [
    { name: "מתחילים, או מטבח קטן", text: `דלונגי דדיקה${from(dedica)}: מכונה צרה ופשוטה ברוחב 14.9 ס"מ, שעובדת עם קפה טחון.` },
    { name: "רוצים מטחנה בתוך המכונה", text: `דלונגי לה ספציאליסטה${from(specialista)}, לה פבוני Domus Bar${from(domus)} או Lelit PL042EMI${from(lelitGrinder)}. לא צריך לקנות מטחנה בנפרד.` },
    { name: "חובבי אספרסו רציניים", text: `Lelit MaraX${from(maraX)} או פרופיטק PRO 400${from(profitec)}. לשתיהן צריך מטחנה טובה בנפרד.` },
    { name: "רמה של בית קפה, בבית", text: `לה מרזוקו Linea Micra${from(micra)}: דוד כפול ואותה טכנולוגיה של מכונות בתי הקפה.` },
  ],
};

const faq = [
  { q: "כמה עולה מכונת אספרסו ידנית?", a: `בקפה גינץ מכונת אספרסו ידנית חדשה עולה מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.` },
  { q: "מה ההבדל בין מכונת אספרסו ידנית לחצי אוטומטית?", a: "בדרך כלל מתכוונים לאותו סוג מכונה: משאבה חשמלית מעבירה את המים בלחץ, ואתם ממלאים את הידית, דוחסים ומקציפים. במכונה אוטומטית מלאה גם הטחינה והדחיסה נעשות לבד." },
  { q: "צריך מטחנה למכונת אספרסו?", a: "אם במכונה אין מטחנה מובנית, אפשר להשתמש בקפה טחון לאספרסו. לטעם הכי טרי עדיף מטחנה וטחינה ממש לפני ההכנה." },
];

export default function Page() {
  return (
    <MachineBrandPage
      slug="espresso"
      h1="מכונות אספרסו ידניות"
      intro={intro}
      machines={machines}
      siblings={[
        { href: "/machines/automatic", label: "מכונות קפה טוחנות ואוטומטיות" },
        { href: "/machines/delonghi", label: "מכונות קפה דלונגי" },
        { href: "/machines/jura", label: "מכונות קפה JURA (יורה)" },
      ]}
      guide={guide}
      faq={faq}
    />
  );
}
