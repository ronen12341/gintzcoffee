import { coffeeMachines, coffeeBeans, usedMachines } from "@/data/products";
import { BEAN_250G_PRICE } from "@/lib/server-pricing";

// Google Merchant Center product feed (tab-delimited), built from the same
// catalogue data as the pages, so prices and visibility always match the site.
// Merchant Center fetches https://www.gintz.co.il/merchant-feed.txt on a schedule.
export const dynamic = "force-static";

const SITE = "https://www.gintz.co.il";
const MACHINE_CAT =
  "Home & Garden > Kitchen & Dining > Kitchen Appliances > Coffee Makers & Espresso Machines";
const BEAN_CAT = "Food, Beverages & Tobacco > Beverages > Coffee";

const BRANDS: [RegExp, string][] = [
  [/jura|יורה/i, "JURA"],
  [/melitta|מליטה/i, "Melitta"],
  [/lelit|ללית/i, "LeLit"],
  [/profitec|פרופיטק/i, "Profitec"],
  [/wmf/i, "WMF"],
  [/philips|פיליפס/i, "Philips"],
  [/gaggia|גאג/i, "Gaggia"],
  [/de'?\s?longhi|דלונגי/i, "De'Longhi"],
  [/la\s?pavoni|לה פבוני/i, "La Pavoni"],
  [/pascale|פסקל/i, "Pascale"],
  [/bezzera|בזרה/i, "Bezzera"],
  [/nivona|ניבונה/i, "Nivona"],
  [/marzocco|מרזוקו/i, "La Marzocco"],
  [/expobar|אקספובר/i, "Expobar"],
];

const clean = (s: string, max: number) =>
  s.replace(/[\t\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
const abs = (u?: string) => (u ? (u.startsWith("http") ? u : `${SITE}${u}`) : "");
const fid = (s: string) => s.slice(0, 50); // Merchant Center id limit
const money = (n: number) => `${n.toFixed(2)} ILS`;

const COLS = [
  "id", "title", "description", "link", "image_link", "availability", "price",
  "brand", "condition", "identifier_exists", "google_product_category",
  "item_group_id", "product_weight",
];

export function GET() {
  const rows: string[][] = [];

  for (const m of coffeeMachines) {
    if (!m.priceNumeric) continue;
    const brand = BRANDS.find(([re]) => re.test(m.name))?.[1] ?? "קפה גינץ";
    rows.push([
      fid(m.id), clean(m.name, 150), clean(m.longDescription ?? m.description, 4900),
      `${SITE}/machines/${m.id}`, abs(m.image), "in_stock", money(m.priceNumeric),
      brand, "new", "no", MACHINE_CAT, "", "",
    ]);
  }

  for (const m of usedMachines) {
    if (!m.priceNumeric) continue;
    const brand = BRANDS.find(([re]) => re.test(m.name))?.[1] ?? "קפה גינץ";
    rows.push([
      fid(m.id), clean(`${m.name} - יד 2`, 150), clean(m.longDescription ?? m.description, 4900),
      `${SITE}/bargains/${m.id}`, abs(m.image), "in_stock", money(m.priceNumeric),
      brand, "used", "no", MACHINE_CAT, "", "",
    ]);
  }

  for (const b of coffeeBeans) {
    if (!b.priceNumeric) continue;
    const desc = clean(b.longDescription ?? b.description, 4900);
    const link = `${SITE}/beans/${b.id}`;
    const img = abs(b.image);
    rows.push([
      `${b.id}-1kg`, clean(`${b.name} - פולי קפה 1 ק"ג`, 150), desc, link, img,
      "in_stock", money(b.priceNumeric), "קפה גינץ", "new", "no", BEAN_CAT, b.id, "1 kg",
    ]);
    rows.push([
      `${b.id}-250g`, clean(`${b.name} - פולי קפה 250 גרם`, 150), desc, link, img,
      "in_stock", money(BEAN_250G_PRICE), "קפה גינץ", "new", "no", BEAN_CAT, b.id, "250 g",
    ]);
  }

  const body = [COLS, ...rows].map((r) => r.join("\t")).join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
