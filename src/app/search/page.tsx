import type { Metadata } from "next";
import SearchResults, { type SearchItem } from "@/components/SearchResults";
import { coffeeMachines, coffeeBeans, usedMachines } from "@/data/products";

export const metadata: Metadata = {
  title: "חיפוש באתר",
  description: "חיפוש מכונות קפה, פולי קפה ומכונות משומשות באתר קפה גינץ.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const items: SearchItem[] = [
    ...coffeeMachines.map((m) => ({
      id: `m-${m.id}`,
      kind: "מכונת קפה",
      name: m.name,
      text: [m.description, ...(m.features ?? [])].join(" "),
      price: m.price,
      image: m.image,
      href: `/machines/${m.id}`,
    })),
    ...coffeeBeans.map((b) => ({
      id: `b-${b.id}`,
      kind: "פולי קפה",
      name: b.name,
      text: [b.description, b.origin, b.roast].join(" "),
      price: b.price,
      image: b.image,
      href: `/beans/${b.id}`,
    })),
    ...usedMachines.map((u) => ({
      id: `u-${u.id}`,
      kind: "משומש",
      name: u.name,
      text: [u.description, u.condition].join(" "),
      price: u.price,
      image: u.image,
      href: `/bargains/${u.id}`,
    })),
  ];

  return (
    <main className="bg-cream min-h-[60vh] py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h1 className="mb-6 text-3xl font-bold text-brown">חיפוש באתר</h1>
        <SearchResults items={items} />
      </div>
    </main>
  );
}
