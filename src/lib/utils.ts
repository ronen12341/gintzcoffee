import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Normalises a display price: thousands separators + the ש"ח suffix.
 *  "2200" -> `2,200 ש"ח`; `8,500 ש"ח` is left as is. Non-numeric text
 *  (e.g. "לפי הצעה") is returned untouched. Never uses the ₪ glyph —
 *  it renders as a box in the site font. */
export function formatPrice(p?: string): string | undefined {
  if (!p) return p;
  const m = p.trim().match(/^[₪]?\s*(\d[\d,.]*)\s*(?:ש"ח|ש״ח|₪)?$/);
  if (!m) return p;
  const n = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(n)) return p;
  return `${n.toLocaleString("en-US")} ש"ח`;
}
