import Link from "next/link";
import type { Machine } from "@/data/products";
import { nis } from "@/components/MachineBrandPage";

/*
 * De'Longhi comparison table for /machines/delonghi.
 * Facts come only from our own product data (the Brimag PDF price list) and the
 * manufacturer's spec pages. Prices and links are computed from the catalogue, so a
 * model that is hidden or removed simply drops out of the table.
 * No promo text here: the January promo lives in products-data.json only.
 */

type Row = {
  /** Matches the catalogue names of this model (all colours). */
  match: RegExp;
  name: string;
  milk: string;
  special: string;
  pro: string;
  con: string;
  /** Water L, beans g, pump bar, grind levels, power W, W×D×H cm, weight kg, max cup cm. "—" = not in the spec. */
  spec: string[];
};

type Group = { title: string; note: string; rows: Row[] };

const groups: Group[] = [
  {
    title: "מכונות אוטומטיות: מגניפיקה, דינמיקה, ריבליה, אלטה, פרימדונה ומאסטוזה",
    note: "טוחנות פולים ומכינות בלחיצת כפתור: שמים פולים ומים, והמכונה טוחנת, דוחסת ומוזגת לבד.",
    rows: [
      {
        match: /Magnifica Start (ECAM22\.117|ECAM220\.22)/,
        name: "Magnifica Start ECAM22.117 / ECAM220.22",
        spec: ["1.8", "250", "15", "13", "1450", "24 × 44 × 35", "8.8", "14"],
        milk: "ידנית, בצינורית קיטור",
        special: "המכונה הפשוטה של דלונגי שטוחנת פולים",
        pro: "מחיר נמוך למכונה שטוחנת פולים",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Start ECAM250\.33/,
        name: "Magnifica Start ECAM250.33",
        spec: ["1.8", "250", "15", "—", "1450", "—", "—", "—"],
        milk: "ידנית, בצינורית קיטור",
        special: "מתכון Long לקפה ארוך בבישול איטי",
        pro: "טוחנת פולים, עם תוכנית לקפה ארוך",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Evo ECAM290\.22/,
        name: "Magnifica Evo ECAM290.22",
        spec: ["1.8", "250", "15", "13", "1450", "24 × 44 × 36", "9.4", "14"],
        milk: "ידנית, בצינורית קיטור",
        special: "פאנל הפעלה חדש, 13 דרגות טחינה",
        pro: "פשוטה לתפעול, יחידת חליטה נשלפת",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Start ECAM220\.6/,
        name: "Magnifica Start ECAM220.60 / ECAM220.61",
        spec: ["1.8", "250", "15", "—", "1450", "24 × 44 × 35", "8.8", "14"],
        milk: "אוטומטית, LatteCrema Hot",
        special: "קפוצ'ינו בלחיצת כפתור",
        pro: "הקצפת חלב אוטומטית כבר בסדרה הבסיסית",
        con: "בלי מסך, ומעט מתכונים",
      },
      {
        match: /Magnifica Evo ECAM293\.52/,
        name: "Magnifica Evo ECAM293.52",
        spec: ["1.8", "250", "15", "13", "1450", "24 × 44 × 36", "8.5", "—"],
        milk: "אוטומטית, LatteCrema Hot",
        special: "קנקן חלב שאפשר לשמור במקרר",
        pro: "קפוצ'ינו בלחיצה, וכפתור לניקוי הקנקן",
        con: "משקה חלב אחד: קפוצ'ינו",
      },
      {
        match: /Magnifica Evo ECAM292\.81/,
        name: "Magnifica Evo ECAM292.81",
        spec: ["1.8", "250", "15", "13", "1450", "24 × 44 × 36", "9.6", "—"],
        milk: "אוטומטית, LatteCrema Hot",
        special: "3 משקאות חלב: קפוצ'ינו, לאטה מקיאטו, My Latte",
        pro: "הרבה משקאות חלב במחיר של מגניפיקה",
        con: "בלי מסך מגע צבעוני",
      },
      {
        match: /Dinamica ECAM350\.35/,
        name: "Dinamica ECAM350.35",
        spec: ["1.8", "300", "15", "—", "1450", "23.6 × 42.9 × 34.8", "9.5", "—"],
        milk: "ידנית, בצינורית קיטור עם 2 מצבי הקצפה",
        special: "צג דיגיטלי, מכל פולים של 300 גרם",
        pro: "אפשר לשמור מתכון אישי, ומכל הפולים גדול",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Rivelia Start/,
        name: "Rivelia Start EXAM420.55",
        spec: ["1.4", "500 (2 מכלים)", "15", "13", "1450", "24.5 × 43 × 38.5", "9.7", "—"],
        milk: "אוטומטית, LatteCrema Hot",
        special: "2 מכלי פולים של 250 גרם, גם Cold Brew",
        pro: "עוברים בין שני סוגי פולים, וקפה קר",
        con: "מכל מים 1.4 ליטר, קטן יותר ממגניפיקה",
      },
      {
        match: /Rivelia EXAM440\.35/,
        name: "Rivelia EXAM440.35",
        spec: ["1.4", "—", "19", "13", "1450", "24.5 × 43 × 38.5", "9.8", "—"],
        milk: "ידנית, בצינורית קיטור",
        special: "4 פרופילים אישיים, מתכונים לקפה קר",
        pro: "מתאימה לבית שיש בו כמה שותים עם טעם שונה",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Rivelia EXAM440\.55|Rivelia EXAM441\.55/,
        name: "Rivelia EXAM440.55 / EXAM441.55",
        spec: ["1.4", "500 (2 מכלים)", "19", "—", "1450", "24.5 × 43 × 38.5", "9.7", "14"],
        milk: "אוטומטית, LatteCrema Hot",
        special: "מסך מגע צבעוני 3.5 אינץ', 4 פרופילים",
        pro: "הרבה משקאות חלב וגם קפה קר, בלחיצה",
        con: "יקרה יותר מגרסת Start",
      },
      {
        match: /Eletta Explore/,
        name: "Eletta Explore ECAM450.65",
        spec: ["—", "—", "—", "—", "—", "—", "—", "16"],
        milk: "אוטומטית, גם חלב חם וגם חלב קר",
        special: "למעלה מ-50 מתכונים, Cold Brew, אפליקציה",
        pro: "הכי הרבה משקאות קרים, ומקום לכוס גבוהה עד 16 ס\"מ",
        con: "מחיר גבוה, וכדאי רק למי שישתמש במגוון",
      },
      {
        match: /PrimaDonna Soul/,
        name: "PrimaDonna Soul ECAM650.55",
        spec: ["2", "400", "15", "13", "1450", "26 × 48 × 37.5", "—", "14.2"],
        milk: "אוטומטית, LatteCrema עם קנקן תרמי",
        special: "מכל פולים 400 גרם, מכל מים 2 ליטר, 6 תפריטים",
        pro: "למשפחה שותה: מכלים גדולים וגם צינורית קיטור ידנית",
        con: "מכונה עמוקה (48 ס\"מ) ויקרה",
      },
      {
        match: /Maestosa/,
        name: "Maestosa EPAM960.75",
        spec: ["2.1", "580 (2 מכלים)", "19", "—", "1550", "29 × 46.8 × 40.5", "16.8", "14.2"],
        milk: "אוטומטית, LatteCrema עם קנקן תרמי",
        special: "2 מטחנות, קפה וחלב במקביל, מסך 5 אינץ'",
        pro: "שני סוגי פולים בשתי מטחנות נפרדות, 22 מתכונים",
        con: "מחיר גבוה מאוד",
      },
    ],
  },
  {
    title: "לה ספציאליסטה (La Specialista): ידניות עם מטחנה מובנית",
    note: "המכונה טוחנת, ואתם מכינים כמו בבית קפה: ידית, דחיסה והקצפה.",
    rows: [
      {
        match: /La Specialista Arte/,
        name: "La Specialista Arte EC9155",
        spec: ["1.5", "200", "15", "8", "1300", "27.5 × 36.5 × 40", "8.8", "12"],
        milk: "ידנית, בצינורית קיטור",
        special: "מטחנה מובנית, מד לחץ, דוחסן ומשטח דחיסה",
        pro: "הדרך הזולה להכין אספרסו כמו בבית קפה עם פולים",
        con: "מכל פולים קטן (200 גרם), צריך ללמוד לדחוס",
      },
      {
        match: /La Specialista Touch/,
        name: "La Specialista Touch EC9455",
        spec: ["1.7", "—", "15", "15", "1550", "31.9 × 36.7 × 40", "10.8", "11"],
        milk: "ידנית או סטימר אוטומטי חכם",
        special: "מסך מגע 3.5 אינץ', Cold Brew, 15 דרגות טחינה",
        pro: "המכונה מקציפה לבד אם רוצים, ו-10 מתכונים",
        con: "כוס עד גובה 11 ס\"מ בלבד",
      },
      {
        match: /La Specialista Opera/,
        name: "La Specialista Opera EC9555",
        spec: ["2", "250", "19", "15", "1550", "38 × 37 × 44.5", "13.2", "12"],
        milk: "ידנית, בצינורית קיטור",
        special: "דוחסן מובנה חכם, 15 דרגות טחינה, מכל מים 2 ליטר",
        pro: "דוחסים בידית אחת, בלי לכלוך",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /La Specialista Maestro/,
        name: "La Specialista Maestro EC9885",
        spec: ["2.5", "250", "19", "15", "—", "41.9 × 36.8 × 46.5", "16", "14"],
        milk: "ידנית, או אוטומטית עם מיכל חלב",
        special: "בקרת טמפרטורה PID, דוחסן חכם, 8 מתכונים",
        pro: "הכי מדויקת בסדרה, וגם קפוצ'ינו בלחיצה",
        con: "גדולה וכבדה (16 ק\"ג)",
      },
    ],
  },
  {
    title: "ידניות בלי מטחנה: דדיקה ו-EC260",
    note: "עובדות עם קפה טחון: קונים קפה טחון לאספרסו, ממלאים ידית ומכינים.",
    rows: [
      {
        match: /EC260/,
        name: "EC260",
        spec: ["1", "אין מטחנה", "15", "אין", "1100", "20.5 × 34.3 × 28.5", "4.3", "11"],
        milk: "ידנית, בצינורית קיטור",
        special: "אספרסו ומים חמים לתה",
        pro: "מחיר נמוך ומכונה פשוטה",
        con: "בלי מטחנה, ומכל מים 1 ליטר",
      },
      {
        match: /Dedica Duo/,
        name: "Dedica Duo EC890",
        spec: ["1.1", "אין מטחנה", "15", "אין", "1450", "14.9 × 33 × 30.5", "4.2", "13"],
        milk: "ידנית, בצינורית קיטור",
        special: "רוחב 14.9 ס\"מ בלבד, גם Cold Brew",
        pro: "נכנסת גם למטבח קטן",
        con: "בלי מטחנה, ומכל מים 1.1 ליטר",
      },
      {
        match: /Dedica Maestro Plus/,
        name: "Dedica Maestro Plus EC950",
        spec: ["1.6", "אין מטחנה", "15", "אין", "1450", "19 × 45 × 32.5", "5.5", "12"],
        milk: "ידנית או אוטומטית (Auto LatteArt)",
        special: "בקרת טמפרטורה PID עם 3 דרגות חליטה",
        pro: "המכונה מקציפה לבד לקצף דק, ו-2 שנות אחריות",
        con: "בלי מטחנה, צריך קפה טחון",
      },
    ],
  },
];

type Resolved = Row & { id: string; price?: number };

function resolve(machines: Machine[], row: Row): Resolved | undefined {
  const found = machines.filter((m) => row.match.test(m.name));
  if (!found.length) return undefined;
  const priced = found.filter((m) => m.priceNumeric).sort((a, b) => (a.priceNumeric as number) - (b.priceNumeric as number));
  const first = priced[0] ?? found[0];
  return { ...row, id: first.id, price: first.priceNumeric ?? undefined };
}

/** A piece of a pick's answer: plain text, or a model name linked to its product page. */
type Part = string | { label: string; match: RegExp };

const picks: { need: string; answer: Part[] }[] = [
  { need: "רוצים מכונה שטוחנת פולים במחיר נמוך", answer: [{ label: "Magnifica Start ECAM22.117", match: /ECAM22\.117/ }] },
  {
    need: "רוצים קפוצ'ינו בלחיצה בלי לשלם הרבה",
    answer: [{ label: "Magnifica Evo ECAM292.81", match: /ECAM292\.81/ }, " או ", { label: "Rivelia Start", match: /Rivelia Start/ }],
  },
  { need: "שותים שני סוגי קפה בבית", answer: [{ label: "Rivelia Start", match: /Rivelia Start/ }, ", עם שני מכלי פולים"] },
  { need: "אוהבים קפה קר ומגוון משקאות", answer: [{ label: "Eletta Explore", match: /Eletta Explore/ }] },
  {
    need: "משפחה גדולה שותה הרבה",
    answer: [{ label: "PrimaDonna Soul", match: /PrimaDonna Soul/ }, " או ", { label: "Maestosa", match: /Maestosa/ }],
  },
  {
    need: "רוצים להכין לבד, כמו בבית קפה",
    answer: [
      { label: "La Specialista Arte", match: /La Specialista Arte/ },
      ", או ",
      { label: "Opera", match: /La Specialista Opera/ },
      " עם דוחסן מובנה",
    ],
  },
  { need: "מטבח קטן ותקציב נמוך", answer: [{ label: "Dedica Duo", match: /Dedica Duo/ }] },
];

/** Cheapest visible product whose name matches, for the pick links. */
function pickId(machines: Machine[], re: RegExp): string | undefined {
  const found = machines
    .filter((m) => re.test(m.name))
    .sort((a, b) => (a.priceNumeric ?? Infinity) - (b.priceNumeric ?? Infinity));
  return found[0]?.id;
}

const cell = "block px-4 pb-1.5 leading-relaxed md:table-cell md:p-3 md:align-top md:leading-normal";
const label = "font-bold text-brown md:hidden";

/** Short model name for the narrow phone tables: drops the series word the group heading already says. */
const shortName = (name: string) => name.replace(/^La Specialista /, "");

/** Phone view: one narrow table, group headings as rows, only the columns that matter most. */
function PhoneTable({
  groups: gs,
  cols,
  row,
  showPrice = true,
}: {
  groups: { title: string; rows: Resolved[] }[];
  showPrice?: boolean;
  cols: string[];
  row: (r: Resolved) => string[];
}) {
  return (
    <div className="md:hidden overflow-hidden rounded-xl bg-white">
      <table className="w-full table-fixed text-right text-sm">
        <thead>
          <tr className="border-b border-cream-dark text-brown">
            {cols.map((c, i) => (
              <th key={c} scope="col" className={`p-2 align-bottom font-bold ${i === 0 ? "w-[34%]" : ""}`}>{c}</th>
            ))}
          </tr>
        </thead>
        {gs.map((g) => (
          <tbody key={g.title}>
            <tr className="bg-cream-dark">
              <th scope="rowgroup" colSpan={cols.length} className="p-2 text-right font-bold text-brown">
                {g.title.split(":")[0]}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.name} className="border-b border-cream-dark align-top last:border-0">
                <th scope="row" className="p-2 font-normal">
                  <Link href={`/machines/${r.id}`} className="font-bold text-gold-dark underline break-words" dir="ltr">
                    {shortName(r.name)}
                  </Link>
                  {showPrice && r.price ? <span className="mt-0.5 block whitespace-nowrap font-bold text-brown">מ-{nis(r.price)}</span> : null}
                </th>
                {row(r).map((v, i) => (
                  <td key={i} className="p-2 leading-snug text-brown/80" dir={/^[\d.×]+$/.test(v) ? "ltr" : undefined}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export default function DelonghiCompare({ machines }: { machines: Machine[] }) {
  const resolved = groups
    .map((g) => ({ ...g, rows: g.rows.map((r) => resolve(machines, r)).filter(Boolean) as Resolved[] }))
    .filter((g) => g.rows.length);
  if (!resolved.length) return null;
  return (
    <section className="py-12 bg-cream" aria-labelledby="compare-heading">
      <div className="max-w-5xl mx-auto px-4">
        <h2 id="compare-heading" className="text-2xl md:text-3xl font-bold text-brown mb-3">
          השוואת מכונות דלונגי: ההבדלים, היתרונות והחסרונות
        </h2>
        <p className="text-brown/75 leading-relaxed mb-8">
          כל הדגמים שאנחנו מוכרים, לפי סוג המכונה ומהזול ליקר. הנתונים לקוחים ממפרט היבואן, ברימאג, והמחיר הוא המחיר
          שלנו היום.<span className="hidden md:inline"> לחצו על קבוצה כדי לפתוח אותה.</span> בכל דגם יש לינק לדף המכונה עם כל הפרטים.
        </p>
        <PhoneTable groups={resolved} cols={["דגם ומחיר", "יתרון", "חיסרון"]} row={(r) => [r.pro, r.con]} />
        <div className="hidden md:block">
        {resolved.map((g) => (
          <details key={g.title} className="group mb-4 rounded-xl border border-cream-dark bg-white/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-brown">{g.title}</h3>
                <p className="text-sm text-brown/60">{g.rows.length} דגמים</p>
              </div>
              <span aria-hidden className="text-2xl text-gold-dark transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-2 pb-3 md:px-4 md:pb-4">
            <p className="text-brown/70 mb-4">{g.note}</p>
            <table className="block w-full text-right text-base md:table md:overflow-hidden md:rounded-xl md:bg-white">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-cream-dark text-brown">
                  <th scope="col" className="p-3">דגם ומחיר</th>
                  <th scope="col" className="p-3">הקצפת חלב</th>
                  <th scope="col" className="p-3">מה מיוחד בה</th>
                  <th scope="col" className="p-3">יתרון</th>
                  <th scope="col" className="p-3">חיסרון</th>
                </tr>
              </thead>
              <tbody className="block space-y-3 md:table-row-group md:space-y-0">
                {g.rows.map((r) => (
                  <tr
                    key={r.name}
                    className="block rounded-xl border border-cream-dark bg-white pb-3 md:table-row md:border-x-0 md:border-t-0 md:rounded-none md:border-b md:border-cream-dark md:pb-0 md:last:border-0"
                  >
                    <th scope="row" className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-cream-dark px-4 pt-3 pb-2.5 font-normal md:mb-0 md:table-cell md:border-b-0 md:p-3 md:align-top">
                      <Link href={`/machines/${r.id}`} className="font-bold text-gold-dark underline" dir="ltr">
                        {r.name}
                      </Link>
                      {r.price ? <span className="whitespace-nowrap rounded-full bg-cream-dark px-3 py-0.5 text-sm font-bold text-brown md:mt-0.5 md:block md:bg-transparent md:p-0 md:text-base">מ-{nis(r.price)}</span> : null}
                    </th>
                    <td className={cell}><span className={label}>הקצפת חלב: </span><span className="text-brown/80">{r.milk}</span></td>
                    <td className={cell}><span className={label}>מה מיוחד: </span><span className="text-brown/80">{r.special}</span></td>
                    <td className={cell}><span className="font-bold text-green-700 md:hidden">✓ יתרון: </span><span className="text-brown/80">{r.pro}</span></td>
                    <td className={cell}><span className="font-bold text-red-700 md:hidden">✗ חיסרון: </span><span className="text-brown/80">{r.con}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </details>
        ))}
        </div>
      </div>
    </section>
  );
}

/** Short "which one suits me" box with links, shown above the machine grid. */
export function DelonghiPicks({ machines }: { machines: Machine[] }) {
  return (
    <section className="bg-cream pt-8" aria-label="איזו מכונה מתאימה לי">
      <div className="max-w-3xl mx-auto px-4">
        <div className="rounded-xl bg-cream-dark p-5">
          <h2 className="text-xl md:text-2xl font-bold text-brown mb-3">בקצרה: איזו מכונה מתאימה לי?</h2>
          <ul className="space-y-2">
            {picks.map((p) => (
              <li key={p.need} className="leading-relaxed text-brown/80">
                <span className="font-bold text-brown">{p.need}:</span>{" "}
                {p.answer.map((part, i) => {
                  if (typeof part === "string") return <span key={i}>{part}</span>;
                  const id = pickId(machines, part.match);
                  return id ? (
                    <Link key={i} href={`/machines/${id}`} className="font-bold text-gold-dark underline">
                      {part.label}
                    </Link>
                  ) : (
                    <span key={i}>{part.label}</span>
                  );
                })}
              </li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-brown/75">
            עדיין מתלבטים? התקשרו ונעזור לבחור:{" "}
            <a href="tel:03-9600550" className="font-bold text-gold-dark underline" dir="ltr">03-9600550</a>
          </p>
        </div>
      </div>
    </section>
  );
}

const specCols = [
  "מכל מים (ליטר)",
  "מכל פולים (גרם)",
  "לחץ משאבה (בר)",
  "דרגות טחינה",
  "הספק (וואט)",
  "רוחב (ס\"מ)",
  "עומק (ס\"מ)",
  "גובה (ס\"מ)",
  "משקל (ק\"ג)",
  "גובה כוס מרבי (ס\"מ)",
];

/** Splits the "W × D × H" value into three cells. */
const cells = (spec: string[]) => {
  const dims = spec[5] === "—" ? ["—", "—", "—"] : spec[5].split(" × ");
  return [...spec.slice(0, 5), ...dims, ...spec.slice(6)];
};

/** Bean hopper for the narrow phone table. */
const phoneBeans = (v: string) => (v === "אין מטחנה" ? "אין" : v.replace(/^(\d+) \(2 מכלים\)$/, (_, n) => `2×${Number(n) / 2}`));

/** Second table: the technical specs of the same models, side by side. */
export function DelonghiSpecs({ machines }: { machines: Machine[] }) {
  const resolved = groups
    .map((g) => ({ ...g, rows: g.rows.map((r) => resolve(machines, r)).filter(Boolean) as Resolved[] }))
    .filter((g) => g.rows.length);
  if (!resolved.length) return null;
  return (
    <section className="pb-12 bg-cream" aria-labelledby="specs-heading">
      <div className="max-w-6xl mx-auto px-4">
        <h2 id="specs-heading" className="text-2xl md:text-3xl font-bold text-brown mb-3">
          מכונות דלונגי: השוואת נתונים טכניים
        </h2>
        <p className="text-brown/75 leading-relaxed mb-4">
          המספרים של כל הדגמים זה מול זה. הנתונים ממפרט היבואן, ברימאג, ומאתר היצרן. מקף (—) אומר שהנתון לא מופיע
          במפרט.<span className="md:hidden"> בטלפון מוצגים הנתונים העיקריים, ושאר הנתונים נמצאים בדף של כל מכונה.</span>
        </p>
        <PhoneTable
          groups={resolved}
          cols={["דגם", "מכל מים (ליטר)", "מכל פולים (גרם)", "רוחב (ס\"מ)"]}
          row={(r) => [r.spec[0], phoneBeans(r.spec[1]), r.spec[5] === "—" ? "—" : r.spec[5].split(" × ")[0]]}
          showPrice={false}
        />
        <div className="hidden overflow-x-auto rounded-xl bg-white md:block">
          <table className="w-full min-w-[980px] text-right text-sm">
            <thead>
              <tr className="border-b border-cream-dark text-brown">
                <th scope="col" className="sticky right-0 z-10 bg-white p-3">דגם</th>
                {specCols.map((c) => (
                  <th key={c} scope="col" className="p-3 align-bottom font-bold">{c}</th>
                ))}
              </tr>
            </thead>
            {resolved.map((g) => (
              <tbody key={g.title}>
                <tr className="bg-cream-dark">
                  <th scope="rowgroup" colSpan={specCols.length + 1} className="p-2 px-3 text-right font-bold text-brown">
                    <span className="sticky right-3">{g.title.split(":")[0]}</span>
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.name} className="border-b border-cream-dark last:border-0">
                    <th scope="row" className="sticky right-0 z-10 bg-white p-3 font-normal shadow-[-6px_0_6px_-6px_rgba(0,0,0,0.15)]">
                      <Link href={`/machines/${r.id}`} className="font-bold text-gold-dark underline" dir="ltr">
                        {r.name}
                      </Link>
                    </th>
                    {cells(r.spec).map((v, i) => (
                      <td key={i} className="whitespace-nowrap p-3 text-brown/80" dir={/^[\d.–× ]+$/.test(v) ? "ltr" : undefined}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
