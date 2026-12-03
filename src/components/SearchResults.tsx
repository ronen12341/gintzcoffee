"use client";

import { formatPrice } from "@/lib/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

export interface SearchItem {
  id: string;
  kind: string;
  name: string;
  text: string;
  price?: string;
  image?: string;
  href: string;
}

const norm = (s: string) =>
  s.toLowerCase().replace(/[֑-ׇ'"׳״`.\-_/]/g, "").replace(/\s+/g, " ").trim();

export default function SearchResults({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Pre-fill from ?q= (read on the client so the page stays static).
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) setQ(initial);
    inputRef.current?.focus();
  }, []);

  const index = useMemo(
    () => items.map((it) => ({ it, name: norm(it.name), all: norm(`${it.name} ${it.text}`) })),
    [items]
  );

  const results = useMemo(() => {
    const words = norm(q).split(" ").filter(Boolean);
    if (!words.length) return [];
    return index
      .filter((x) => words.every((w) => x.all.includes(w)))
      .sort(
        (a, b) =>
          Number(words.every((w) => b.name.includes(w))) -
          Number(words.every((w) => a.name.includes(w)))
      )
      .map((x) => x.it);
  }, [q, index]);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="relative mb-6"
      >
        <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brown/50" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="חפשו מכונה, דגם או פולי קפה…"
          aria-label="חיפוש באתר"
          className="w-full rounded-full border border-brown/15 bg-white py-3.5 pe-12 ps-12 text-base text-brown shadow-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
        {q && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              inputRef.current?.focus();
            }}
            className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-brown/60 hover:text-brown"
            aria-label="נקה חיפוש"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </form>

      {q.trim() && (
        <p className="mb-4 text-sm text-brown/70" aria-live="polite">
          {results.length ? `נמצאו ${results.length} תוצאות` : "לא נמצאו תוצאות. נסו מילה אחרת, או התקשרו: 03-9600550"}
        </p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {results.slice(0, 60).map((r) => (
          <li key={r.id}>
            <Link
              href={r.href}
              className="flex items-center gap-4 rounded-xl border border-brown/10 bg-white p-3 transition hover:border-gold hover:shadow-md"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-cream">
                {r.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.image} alt="" loading="lazy" className="h-full w-full object-contain" />
                )}
              </div>
              <div className="min-w-0">
                <span className="text-xs font-semibold text-gold-dark">{r.kind}</span>
                <p className="font-bold leading-snug text-brown">{r.name}</p>
                {r.price && <p className="text-sm text-brown/70">{formatPrice(r.price)}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
