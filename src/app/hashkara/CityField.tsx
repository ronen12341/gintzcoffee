"use client";

import { useEffect, useState } from "react";
import { ALL_CITIES } from "@/lib/rental";

const norm = (s: string) => s.replace(/[-־'"׳״]/g, " ").replace(/קרית/g, "קריית").replace(/\s+/g, " ").trim();

/** City picker: type a few letters and tap a match, instead of a long dropdown. */
export default function CityField({ value, onChange, className }: { value: string; onChange: (city: string) => void; className: string }) {
  const [text, setText] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (value) setText(value);
  }, [value]);

  const q = norm(text);
  const found = !q || value === text ? ALL_CITIES : ALL_CITIES.filter((c) => norm(c).split(" ").some((_, i, w) => w.slice(i).join(" ").startsWith(q)));
  const pick = (c: string) => {
    setText(c);
    onChange(c);
    setOpen(false);
    setActive(-1);
  };

  return (
    <div className="relative">
      <input
        id="city"
        className={className}
        role="combobox"
        aria-expanded={open}
        aria-controls="city-list"
        aria-activedescendant={active >= 0 ? `city-${active}` : undefined}
        aria-autocomplete="list"
        autoComplete="off"
        placeholder="הקלידו עיר"
        value={text}
        onFocus={(e) => { setOpen(true); e.target.select(); }}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          const t = e.target.value;
          setText(t);
          setOpen(true);
          setActive(-1);
          onChange(ALL_CITIES.find((c) => norm(c) === norm(t)) ?? "");
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((i) => Math.min(i + 1, found.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
          else if (e.key === "Enter" && open) { e.preventDefault(); const c = found[active] ?? (q ? found[0] : undefined); if (c) pick(c); }
          else if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && (
        <ul id="city-list" role="listbox" className="absolute z-20 inset-x-0 mt-1 max-h-56 overflow-y-auto rounded-lg border border-[#CBB99C] bg-white shadow-lg">
          {found.map((c, i) => (
            <li
              key={c}
              id={`city-${i}`}
              role="option"
              aria-selected={c === value}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => { pick(c); (e.currentTarget.closest(".relative")?.querySelector("input") as HTMLInputElement | null)?.blur(); }}
              className={`min-h-[44px] flex items-center px-3 cursor-pointer ${i === active ? "bg-cream" : ""}`}
            >
              {c}
            </li>
          ))}
          {!found.length && <li className="px-3 py-3 text-sm text-[#6b5540]">אין הובלה לעיר הזו. אפשר לבחור איסוף עצמי.</li>}
        </ul>
      )}
    </div>
  );
}
