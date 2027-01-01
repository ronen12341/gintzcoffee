"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Machine } from "@/data/products";

type TypeFilter = "all" | NonNullable<Machine["machineType"]>;
type SortKey = "featured" | "price-asc" | "price-desc";

const typeChips: { key: TypeFilter; label: string }[] = [
  { key: "all", label: "הכל" },
  { key: "automatic", label: "אוטומטיות" },
  { key: "manual", label: "ידניות" },
  { key: "office", label: "למשרד" },
];

type PriceFilter = "all" | "low" | "mid" | "high";
const priceChips: { key: PriceFilter; label: string; test: (n: number) => boolean }[] = [
  { key: "all", label: "כל המחירים", test: () => true },
  { key: "low", label: 'עד 2,000 ש"ח', test: (n) => n <= 2000 },
  { key: "mid", label: '2,000–4,000 ש"ח', test: (n) => n > 2000 && n <= 4000 },
  { key: "high", label: 'מעל 4,000 ש"ח', test: (n) => n > 4000 },
];

/** Cards shown before "show more". The rest stay in the HTML, only hidden. */
const PAGE_SIZE = 24;

/** Brand is derived from the product name, so new catalog entries are picked
 *  up without extra data. Order here is the order the chips appear in. */
const BRANDS: { label: string; re: RegExp }[] = [
  { label: "JURA", re: /jura|יורה/i },
  { label: "Gaggia", re: /gaggia|גאגיה/i },
  { label: "De'Longhi", re: /de'?longhi|דלונגי/i },
  { label: "Melitta", re: /melitta|מליטה/i },
  { label: "Pascale", re: /pascale|פסקל/i },
  { label: "La Pavoni", re: /la pavoni/i },
  { label: "La Marzocco", re: /la marzocco|מרזוקו/i },
  { label: "Lelit", re: /lelit/i },
  { label: "Profitec", re: /profitec|פרופיטק/i },
  { label: "WMF", re: /wmf/i },
  { label: "Expobar", re: /expobar|אקספובר/i },
];

function brandOf(m: Machine): string | undefined {
  const known = BRANDS.find((b) => b.re.test(m.name))?.label;
  if (known) return known;
  // Fallback so a brand never goes missing: first Latin word in the name.
  return m.name.match(/[A-Za-z][A-Za-z'’]{2,}/)?.[0];
}

export default function MachinesShop({
  machines,
  recommended = [],
  hideBrands = false,
  pageSize = PAGE_SIZE,
}: {
  machines: Machine[];
  /** Ids shown first in the "recommended" order. */
  recommended?: string[];
  /** Hide the brand chips row (single-brand pages such as /machines/delonghi). */
  hideBrands?: boolean;
  /** Cards shown before "show more" (default 24). */
  pageSize?: number;
}) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [brand, setBrand] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [expanded, setExpanded] = useState(false);

  // Category pages hold a single type; the type row is pointless there.
  const types = useMemo(() => new Set(machines.map((m) => m.machineType ?? "automatic")), [machines]);

  // Only show brand chips that actually have machines in the current type.
  const brandChips = useMemo(() => {
    const inType = machines.filter(
      (m) => typeFilter === "all" || (m.machineType ?? "automatic") === typeFilter
    );
    const present = new Set(inType.map(brandOf).filter(Boolean) as string[]);
    const known = BRANDS.map((b) => b.label).filter((l) => present.has(l));
    // Brands not in BRANDS (new catalog entries) are appended automatically.
    const extra = Array.from(present).filter((l) => !known.includes(l));
    return [...known, ...extra];
  }, [machines, typeFilter]);

  const visible = useMemo(() => {
    const filtered = machines.filter((m) => {
      if (typeFilter !== "all" && (m.machineType ?? "automatic") !== typeFilter) return false;
      if (brand !== "all" && brandOf(m) !== brand) return false;
      if (priceFilter !== "all" && !priceChips.find((c) => c.key === priceFilter)!.test(m.priceNumeric ?? Infinity)) return false;
      return true;
    });
    const price = (m: Machine) => m.priceNumeric ?? Number.MAX_SAFE_INTEGER;
    return [...filtered].sort((a, b) => {
      if (sort === "price-asc") return price(a) - price(b);
      if (sort === "price-desc") return price(b) - price(a);
      // Office machines go last: this is the home shop.
      const rank = (m: Machine) => {
        if (m.machineType === "office") return -1;
        const i = recommended.indexOf(m.id);
        return i >= 0 ? 100 - i : Number(Boolean(m.featured));
      };
      return rank(b) - rank(a);
    });
  }, [machines, typeFilter, brand, priceFilter, sort, recommended]);

  const chipBase =
    "flex-shrink-0 text-sm font-semibold px-4 py-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gold";
  const chipClass = (active: boolean) =>
    `${chipBase} ${active ? "bg-gold text-white" : "bg-brown/5 text-brown hover:bg-brown/10"}`;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4">
        {types.size > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-brown/50 text-xs font-semibold ms-1">סוג:</span>
          {typeChips.filter((c) => c.key === "all" || types.has(c.key)).map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => {
                setTypeFilter(c.key);
                setBrand("all");
              }}
              aria-pressed={typeFilter === c.key}
              className={chipClass(typeFilter === c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        )}

        {/* Brand chips scroll sideways on phones instead of wrapping into rows */}
        {!hideBrands && (
        <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 scrollbar-hide sm:mx-0 sm:flex-wrap sm:px-0">
          <span className="flex-shrink-0 text-brown/50 text-xs font-semibold ms-1">מותג:</span>
          <button
            type="button"
            onClick={() => setBrand("all")}
            aria-pressed={brand === "all"}
            className={chipClass(brand === "all")}
          >
            כל המותגים
          </button>
          {brandChips.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setBrand(label)}
              aria-pressed={brand === label}
              className={chipClass(brand === label)}
              dir="ltr"
            >
              {label}
            </button>
          ))}
        </div>
        )}

        {machines.length > PAGE_SIZE && (
          <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 scrollbar-hide sm:mx-0 sm:flex-wrap sm:px-0">
            <span className="flex-shrink-0 text-brown/50 text-xs font-semibold ms-1">מחיר:</span>
            {priceChips.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setPriceFilter(c.key)}
                aria-pressed={priceFilter === c.key}
                className={chipClass(priceFilter === c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-4 border-t border-cream-dark pt-4">
          <p className="text-brown/60 text-sm">{visible.length} מכונות</p>
          <label className="flex items-center gap-2 text-sm text-brown/70">
            מיון:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-white border border-cream-dark rounded-lg px-3 py-1.5 text-brown focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="featured">מומלצות תחילה</option>
              <option value="price-asc">מחיר: מהנמוך לגבוה</option>
              <option value="price-desc">מחיר: מהגבוה לנמוך</option>
            </select>
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-brown/60 text-center py-16">
          לא נמצאו מכונות בסינון הזה. נסו לשנות את הבחירה.
        </p>
      ) : (
        <>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {visible.map((m, i) => (
            <div key={m.id} className={!expanded && i >= pageSize ? "hidden" : "grid"}>
            <ProductCard
              name={m.name}
              description={m.description}
              features={m.features}
              image={m.image}
              badge={m.promoImage || m.features?.[0]?.startsWith("מבצע תחילת שנה") ? "מבצע תחילת שנה" : undefined}
              priceRange={m.price}
              ctaHref={`/machines/${m.id}`}
              ctaLabel={m.colors?.length ? "בחירת צבע ←" : "פרטים מלאים ←"}
              detailHref={`/machines/${m.id}`}
              imageContain={m.id === "melitta-solo-silver"}
              cartItem={
                m.colors?.length
                  ? undefined
                  : {
                      id: m.id,
                      name: m.name,
                      price: m.price,
                      priceNumeric: m.priceNumeric,
                      category: "machine",
                      image: m.image,
                    }
              }
            />
            </div>
          ))}
        </div>
        {!expanded && visible.length > pageSize && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setExpanded(true)} className="btn btn-primary">
              הצגת עוד {visible.length - pageSize} מכונות
            </button>
          </div>
        )}
        </>
      )}
    </div>
  );
}
