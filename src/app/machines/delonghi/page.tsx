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
      sibling={{ href: "/machines/jura", label: "מכונות קפה JURA (יורה)" }}
    />
  );
}
