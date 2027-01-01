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
};

type Group = { title: string; note: string; rows: Row[] };

const groups: Group[] = [
  {
    title: "מכונות אוטומטיות: טוחנות פולים ומכינות בלחיצת כפתור",
    note: "שמים פולים ומים, והמכונה טוחנת, דוחסת ומוזגת לבד.",
    rows: [
      {
        match: /Magnifica Start (ECAM22\.117|ECAM220\.22)/,
        name: "Magnifica Start ECAM22.117 / ECAM220.22",
        milk: "ידנית, בצינורית קיטור",
        special: "המכונה הפשוטה של דלונגי שטוחנת פולים",
        pro: "מחיר נמוך למכונה שטוחנת פולים",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Start ECAM250\.33/,
        name: "Magnifica Start ECAM250.33",
        milk: "ידנית, בצינורית קיטור",
        special: "מתכון Long לקפה ארוך בבישול איטי",
        pro: "טוחנת פולים, עם תוכנית לקפה ארוך",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Evo ECAM290\.22/,
        name: "Magnifica Evo ECAM290.22",
        milk: "ידנית, בצינורית קיטור",
        special: "פאנל הפעלה חדש, 13 דרגות טחינה",
        pro: "פשוטה לתפעול, יחידת חליטה נשלפת",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Magnifica Start ECAM220\.6/,
        name: "Magnifica Start ECAM220.60 / ECAM220.61",
        milk: "אוטומטית, LatteCrema Hot",
        special: "קפוצ'ינו בלחיצת כפתור",
        pro: "הקצפת חלב אוטומטית כבר בסדרה הבסיסית",
        con: "בלי מסך, ומעט מתכונים",
      },
      {
        match: /Magnifica Evo ECAM293\.52/,
        name: "Magnifica Evo ECAM293.52",
        milk: "אוטומטית, LatteCrema Hot",
        special: "קנקן חלב שאפשר לשמור במקרר",
        pro: "קפוצ'ינו בלחיצה, וכפתור לניקוי הקנקן",
        con: "משקה חלב אחד: קפוצ'ינו",
      },
      {
        match: /Magnifica Evo ECAM292\.81/,
        name: "Magnifica Evo ECAM292.81",
        milk: "אוטומטית, LatteCrema Hot",
        special: "3 משקאות חלב: קפוצ'ינו, לאטה מקיאטו, My Latte",
        pro: "הרבה משקאות חלב במחיר של מגניפיקה",
        con: "בלי מסך מגע צבעוני",
      },
      {
        match: /Dinamica ECAM350\.35/,
        name: "Dinamica ECAM350.35",
        milk: "ידנית, בצינורית קיטור עם 2 מצבי הקצפה",
        special: "צג דיגיטלי, מכל פולים של 300 גרם",
        pro: "אפשר לשמור מתכון אישי, ומכל הפולים גדול",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Rivelia Start/,
        name: "Rivelia Start EXAM420.55",
        milk: "אוטומטית, LatteCrema Hot",
        special: "2 מכלי פולים של 250 גרם, גם Cold Brew",
        pro: "עוברים בין שני סוגי פולים, וקפה קר",
        con: "מכל מים 1.4 ליטר, קטן יותר ממגניפיקה",
      },
      {
        match: /Rivelia EXAM440\.35/,
        name: "Rivelia EXAM440.35",
        milk: "ידנית, בצינורית קיטור",
        special: "4 פרופילים אישיים, מתכונים לקפה קר",
        pro: "מתאימה לבית שיש בו כמה שותים עם טעם שונה",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /Rivelia EXAM440\.55|Rivelia EXAM441\.55/,
        name: "Rivelia EXAM440.55 / EXAM441.55",
        milk: "אוטומטית, LatteCrema Hot",
        special: "מסך מגע צבעוני 3.5 אינץ', 4 פרופילים",
        pro: "הרבה משקאות חלב וגם קפה קר, בלחיצה",
        con: "יקרה יותר מגרסת Start",
      },
      {
        match: /Eletta Explore/,
        name: "Eletta Explore ECAM450.65",
        milk: "אוטומטית, גם חלב חם וגם חלב קר",
        special: "למעלה מ-50 מתכונים, Cold Brew, אפליקציה",
        pro: "הכי הרבה משקאות קרים, ומקום לכוס גבוהה עד 16 ס\"מ",
        con: "מחיר גבוה, וכדאי רק למי שישתמש במגוון",
      },
      {
        match: /PrimaDonna Soul/,
        name: "PrimaDonna Soul ECAM650.55",
        milk: "אוטומטית, LatteCrema עם קנקן תרמי",
        special: "מכל פולים 400 גרם, מכל מים 2 ליטר, 6 תפריטים",
        pro: "למשפחה שותה: מכלים גדולים וגם צינורית קיטור ידנית",
        con: "מכונה עמוקה (48 ס\"מ) ויקרה",
      },
      {
        match: /Maestosa/,
        name: "Maestosa EPAM960.75",
        milk: "אוטומטית, LatteCrema עם קנקן תרמי",
        special: "2 מטחנות, קפה וחלב במקביל, מסך 5 אינץ'",
        pro: "שני סוגי פולים בשתי מטחנות נפרדות, 22 מתכונים",
        con: "מחיר גבוה מאוד",
      },
    ],
  },
  {
    title: "La Specialista: ידניות עם מטחנה מובנית",
    note: "המכונה טוחנת, ואתם מכינים כמו בבית קפה: ידית, דחיסה והקצפה.",
    rows: [
      {
        match: /La Specialista Arte/,
        name: "La Specialista Arte EC9155",
        milk: "ידנית, בצינורית קיטור",
        special: "מטחנה מובנית, מד לחץ, דוחסן ומשטח דחיסה",
        pro: "הדרך הזולה להכין אספרסו כמו בבית קפה עם פולים",
        con: "מכל פולים קטן (200 גרם), צריך ללמוד לדחוס",
      },
      {
        match: /La Specialista Touch/,
        name: "La Specialista Touch EC9455",
        milk: "ידנית או סטימר אוטומטי חכם",
        special: "מסך מגע 3.5 אינץ', Cold Brew, 15 דרגות טחינה",
        pro: "המכונה מקציפה לבד אם רוצים, ו-10 מתכונים",
        con: "כוס עד גובה 11 ס\"מ בלבד",
      },
      {
        match: /La Specialista Opera/,
        name: "La Specialista Opera EC9555",
        milk: "ידנית, בצינורית קיטור",
        special: "דוחסן מובנה חכם, 15 דרגות טחינה, מכל מים 2 ליטר",
        pro: "דוחסים בידית אחת, בלי לכלוך",
        con: "קפוצ'ינו מקציפים לבד",
      },
      {
        match: /La Specialista Maestro/,
        name: "La Specialista Maestro EC9885",
        milk: "ידנית, או אוטומטית עם מיכל חלב",
        special: "בקרת טמפרטורה PID, דוחסן חכם, 8 מתכונים",
        pro: "הכי מדויקת בסדרה, וגם קפוצ'ינו בלחיצה",
        con: "גדולה וכבדה (16 ק\"ג)",
      },
    ],
  },
  {
    title: "ידניות בלי מטחנה: עובדות עם קפה טחון",
    note: "קונים קפה טחון לאספרסו, ממלאים ידית ומכינים.",
    rows: [
      {
        match: /EC260/,
        name: "EC260",
        milk: "ידנית, בצינורית קיטור",
        special: "אספרסו ומים חמים לתה",
        pro: "מחיר נמוך ומכונה פשוטה",
        con: "בלי מטחנה, ומכל מים 1 ליטר",
      },
      {
        match: /Dedica Duo/,
        name: "Dedica Duo EC890",
        milk: "ידנית, בצינורית קיטור",
        special: "רוחב 14.9 ס\"מ בלבד, גם Cold Brew",
        pro: "נכנסת גם למטבח קטן",
        con: "בלי מטחנה, ומכל מים 1.1 ליטר",
      },
      {
        match: /Dedica Maestro Plus/,
        name: "Dedica Maestro Plus EC950",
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

const picks: { need: string; answer: string }[] = [
  { need: "רוצים מכונה שטוחנת פולים במחיר נמוך", answer: "Magnifica Start ECAM22.117" },
  { need: "רוצים קפוצ'ינו בלחיצה בלי לשלם הרבה", answer: "Magnifica Evo ECAM292.81 או Rivelia Start" },
  { need: "שותים שני סוגי קפה בבית", answer: "Rivelia Start, עם שני מכלי פולים" },
  { need: "אוהבים קפה קר ומגוון משקאות", answer: "Eletta Explore" },
  { need: "משפחה גדולה שותה הרבה", answer: "PrimaDonna Soul או Maestosa" },
  { need: "רוצים להכין לבד, כמו בבית קפה", answer: "La Specialista Arte, או Opera עם דוחסן מובנה" },
  { need: "מטבח קטן ותקציב נמוך", answer: "Dedica Duo" },
];

const cell = "block px-4 pb-1 md:table-cell md:p-3 md:align-top";
const label = "font-bold text-brown md:hidden";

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
          שלנו היום. בכל דגם יש לינק לדף המכונה עם כל הפרטים.
        </p>
        {resolved.map((g) => (
          <div key={g.title} className="mb-10">
            <h3 className="text-xl font-bold text-brown mb-1">{g.title}</h3>
            <p className="text-brown/70 mb-4">{g.note}</p>
            <table className="block w-full text-right text-sm md:table md:overflow-hidden md:rounded-xl md:bg-white md:text-base">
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
                    className="block rounded-xl bg-white pb-3 md:table-row md:rounded-none md:border-b md:border-cream-dark md:pb-0 md:last:border-0"
                  >
                    <th scope="row" className="block px-4 pt-3 pb-2 font-normal md:table-cell md:p-3 md:align-top">
                      <Link href={`/machines/${r.id}`} className="font-bold text-gold-dark underline" dir="ltr">
                        {r.name}
                      </Link>
                      {r.price ? <span className="mt-0.5 block font-bold text-brown">מ-{nis(r.price)}</span> : null}
                    </th>
                    <td className={cell}><span className={label}>הקצפת חלב: </span><span className="text-brown/80">{r.milk}</span></td>
                    <td className={cell}><span className={label}>מה מיוחד: </span><span className="text-brown/80">{r.special}</span></td>
                    <td className={cell}><span className={label}>יתרון: </span><span className="text-brown/80">{r.pro}</span></td>
                    <td className={cell}><span className={label}>חיסרון: </span><span className="text-brown/80">{r.con}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <div className="rounded-xl bg-cream-dark p-5">
          <h3 className="text-xl font-bold text-brown mb-3">בקצרה: איזו מכונה מתאימה לי?</h3>
          <ul className="space-y-2">
            {picks.map((p) => (
              <li key={p.need} className="leading-relaxed text-brown/80">
                <span className="font-bold text-brown">{p.need}:</span> {p.answer}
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
