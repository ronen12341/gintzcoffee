import type { Metadata } from "next";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

const machines = coffeeMachines.filter((m) => /jura|יורה/i.test(m.name));
const { min, max } = priceRange(machines);
const model = (name: string) => name.replace(/^JURA\s+/i, "").split(" – ")[0];
const e8 = minPrice(machines, /E8 דור 4/);
const w8 = minPrice(machines, /\bW8\b/);
const x10 = minPrice(machines, /\bX10\b/);

const lines = [
  e8 && `הדגם E8 דור 4 עולה ${nis(e8)}`,
  w8 && `W8 למשרדים ${nis(w8)}`,
  x10 && `ו-X10 לעסקים ${nis(x10)}`,
].filter(Boolean);

const intro =
  `מכונת קפה JURA חדשה עולה אצלנו מ-${nis(min.priceNumeric as number)} (${model(min.name)}) ועד ${nis(max.priceNumeric as number)} (${model(max.name)}). ` +
  (lines.length ? `${lines.join(", ")}. ` : "") +
  "האחריות היא של היבואן.";

const title = "מכונות קפה JURA (יורה) — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/jura" },
  title,
  description: intro.slice(0, 160),
  openGraph: {
    url: "https://www.gintz.co.il/machines/jura",
    title: `${title} | קפה גינץ`,
    description: intro,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Page() {
  return (
    <MachineBrandPage
      slug="jura"
      h1={title}
      intro={intro}
      machines={machines}
      siblings={[{ href: "/machines/delonghi", label: "מכונות קפה דלונגי (De'Longhi)" }, { href: "/machines/automatic", label: "מכונות קפה טוחנות ואוטומטיות" }]}
    />
  );
}
