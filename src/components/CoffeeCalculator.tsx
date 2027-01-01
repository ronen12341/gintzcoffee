"use client";

import { useState } from "react";

const WORK_DAYS = 22;
const GRAMS_PER_CUP = 8;

/** Estimates an office's monthly coffee use. Same formula as /blog/how-much-coffee-does-an-office-need */
export default function CoffeeCalculator() {
  const [employees, setEmployees] = useState(50);
  const [cups, setCups] = useState(2);
  const perDay = Math.round(employees * cups);
  const kg = Math.round((perDay * WORK_DAYS * GRAMS_PER_CUP) / 1000);

  return (
    <div className="rounded-2xl border border-gold/30 bg-white p-6 text-brown">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold">
          כמה עובדים מגיעים ביום?
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={10000}
            value={employees || ""}
            onChange={(e) => setEmployees(Math.min(10000, Math.max(0, Math.floor(Number(e.target.value) || 0))))}
            className="mt-2 block min-h-11 w-full rounded-lg border border-brown/20 px-3 text-base font-normal"
          />
        </label>
        <label className="block text-sm font-bold">
          כמה כוסות שותה כל עובד ביום?
          <select
            value={cups}
            onChange={(e) => setCups(Number(e.target.value))}
            className="mt-2 block min-h-11 w-full rounded-lg border border-brown/20 bg-white px-3 text-base font-normal"
          >
            {[1, 1.5, 2, 2.5, 3].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-5 text-lg" aria-live="polite">
        בערך <strong>{perDay.toLocaleString("he-IL")} כוסות ביום</strong>, שהן{" "}
        <strong>{kg < 1 ? "פחות מ-1" : kg.toLocaleString("he-IL")} ק&quot;ג פולים בחודש</strong>.
      </p>
      <p className="mt-1 text-sm text-brown/65">הערכה לפי 8 גרם לכוס ו-22 ימי עבודה. אין מינימום הזמנה.</p>
    </div>
  );
}
