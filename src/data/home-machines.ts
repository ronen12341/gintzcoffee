import { coffeeMachines, type Machine } from "@/data/products";

/**
 * Short, hand-picked list of machines for home, used by /home-machines.
 *
 * Name, price, image and stock come from the catalogue (products-data.json).
 * Each slot is a list of options in order of preference: the first one that is
 * not hidden is shown, so a machine that sells out is replaced by its backup.
 */
interface Pick {
  id: string;
  /** One short line shown on the card. */
  why: string;
}

const SLOTS: Pick[][] = [
  [{ id: "kedma-pascale-coffee-tea-milk", why: "קטנה ופשוטה: קפה ותה בנגיעה, ומקציף חלב ידני" }],
  [{ id: "delonghi-ecam22-117-b", why: "שתי כוסות אספרסו בלחיצת כפתור, ומקציף חלב ידני" }],
  [{ id: "melitta-solo-silver", why: "לשותי קפה שחור: 3 דרגות חוזק, בלי מקציף חלב" }],
  [
    { id: "kedma-gaggia-cadorna-milk", why: "10 משקאות, כולל קפוצ'ינו בלחיצת כפתור" },
    { id: "kedma-gaggia-cadorna-barista", why: "למי שאוהב להקציף חלב לבד, בסגנון בריסטה" },
  ],
  [{ id: "delonghi-ecam350-35-sb", why: "לחצני מגע וצג דיגיטלי, ומקציף חלב ידני" }],
  [{ id: "delonghi-ecam292-81-b", why: "הפעלה קלה, עם קנקן חלב שנשמר במקרר" }],
  [{ id: "delonghi-exam440-35-b", why: "קפה חם וקר, עם 4 פרופילים אישיים" }],
  [{ id: "machine-ena8", why: "קומפקטית, למטבח שאין בו הרבה מקום" }],
  [{ id: "kedma-melitta-ci-touch", why: "שקטה במיוחד, כ-10 משקאות כולל משקאות חלב" }],
  [{ id: "delonghi-ecam450-65-s", why: "יותר מ-50 מתכונים חמים וקרים, עם אפליקציה לנייד" }],
  [{ id: "jura-e8", why: "27 משקאות ומסך צבעוני, עד 40 ספלים ביום" }],
];

/** Cheapest first. */
export const homeMachines: { machine: Machine; why: string }[] = SLOTS.flatMap((slot) => {
  for (const { id, why } of slot) {
    const machine = coffeeMachines.find((m) => m.id === id);
    if (machine) return [{ machine, why }];
  }
  return [];
}).sort((a, b) => (a.machine.priceNumeric ?? Infinity) - (b.machine.priceNumeric ?? Infinity));
