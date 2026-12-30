import type { Metadata } from "next";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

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
  "האחריות היא של היבואן הרשמי, ברימאג.";

const evo = minPrice(machines, /Magnifica Evo/i);
const riveliaStart = minPrice(machines, /Rivelia Start/i);
const riveliaTouch = minPrice(machines, /Rivelia EXAM44/i);
const dedica = minPrice(machines, /Dedica Duo/i);
const from = (n?: number) => (n ? ` מחיר: מ-${nis(n)}.` : "");

const guide = {
  heading: "איזו מכונת קפה דלונגי מתאימה לכם?",
  items: [
    { name: "דלונגי מגניפיקה (Magnifica) — אוטומטית, לכל יום", text: `טוחנת פולים ומכינה אספרסו קצר או ארוך בלחיצת כפתור. בדגמי Start הבסיסיים מקציפים חלב ידנית. בדגם Evo ECAM292.81 יש קנקן חלב שאפשר לשמור במקרר.${from(start)}${evo ? ` Magnifica Evo מ-${nis(evo)}.` : ""}` },
    { name: "דלונגי ריבליה (Rivelia) — למי שאוהב להחליף פולים", text: `אוטומטית, עם הקצפת חלב אוטומטית ברוב הדגמים. ב-Rivelia Start יש שני מכלי פולים של 250 גרם, כך שקל לעבור בין שני סוגי קפה.${from(riveliaStart)}${riveliaTouch ? ` דגמי Rivelia המלאים מ-${nis(riveliaTouch)}.` : ""}` },
    { name: "דלונגי דדיקה (Dedica) — למטבח קטן", text: `מכונה ידנית ברוחב 14.9 ס"מ בלבד. עובדת עם קפה טחון, עם מקציף חלב ידני ואפשרות לקפה קר.${from(dedica)}` },
    { name: "דלונגי לה ספציאליסטה (La Specialista) — למי שאוהב להכין לבד", text: `מכונה ידנית עם מטחנה מובנית: טוחנים, דוחסים ומקציפים כמו בבית קפה.${from(specialista)}` },
  ],
};

const faq = [
  { q: "כמה עולה מכונת קפה דלונגי?", a: `מכונת קפה דלונגי חדשה עולה בקפה גינץ מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.${start ? ` מכונה אוטומטית שטוחנת פולים מתחילה ב-${nis(start)}.` : ""}` },
  { q: "אילו מכונות דלונגי טוחנות פולים?", a: "Magnifica, Dinamica, Rivelia, Eletta, PrimaDonna ו-Maestosa הן אוטומטיות וטוחנות פולים לכל כוס. La Specialista היא ידנית עם מטחנה מובנית. Dedica ו-EC260 עובדות עם קפה טחון, בלי מטחנה." },
  { q: "מה ההבדל בין מגניפיקה לריבליה?", a: "שתיהן אוטומטיות וטוחנות פולים. מגניפיקה פשוטה וזולה יותר. ריבליה חדשה יותר, ובחלק מהדגמים יש שני מכלי פולים, מסך מגע צבעוני והקצפת חלב אוטומטית." },
  { q: "מי נותן אחריות על מכונות דלונגי?", a: "האחריות היא של היבואן הרשמי בישראל, ברימאג." },
];

const title = "מכונות קפה דלונגי (De'Longhi) — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/delonghi" },
  title,
  description: intro.slice(0, 160),
  openGraph: {
    url: "https://www.gintz.co.il/machines/delonghi",
    title: `${title} | קפה גינץ`,
    description: intro,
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
      guide={guide}
      faq={faq}
    />
  );
}
