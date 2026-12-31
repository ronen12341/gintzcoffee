"use client";

import { useEffect, useState } from "react";

/**
 * Apple Pay on iPhone, Google Pay on Android, both on a computer.
 * Tapping a logo does what the "pay now" button does: it opens Sumit's secure
 * page, where the real wallet button is.
 */
export function WalletPromo({ onPay, disabled }: { onPay: () => void; disabled?: boolean }) {
  const [wallet, setWallet] = useState<"apple" | "google" | "both">("both");
  useEffect(() => {
    const ua = navigator.userAgent;
    setWallet(/iPhone|iPad|iPod/.test(ua) ? "apple" : /Android/.test(ua) ? "google" : "both");
  }, []);
  return (
    <>
      <span className="flex flex-wrap gap-3 my-3">
        {([["apple", "Apple Pay"], ["google", "Google Pay"]] as const)
          .filter(([id]) => wallet === "both" || wallet === id)
          .map(([id, name]) => (
            <button
              key={id}
              type="button"
              disabled={disabled}
              aria-label={`תשלום ב-${name}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onPay();
              }}
              className="rounded-lg shadow-md active:scale-95 transition-transform disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <img src={`/pay/${id}-pay.svg`} alt="" className="h-14 w-auto" />
            </button>
          ))}
      </span>
      <span className="block font-bold text-brown mb-1">הכי מהיר: משלמים בלחיצה, בלי להקליד מספר כרטיס.</span>
    </>
  );
}

export function AcceptedCards() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-brown">
        <span className="rounded border border-cream-dark bg-white px-2.5 h-8 inline-flex items-center">ביט</span>
        <img src="/pay/visa.svg" alt="ויזה" className="h-8 w-auto" />
        <img src="/pay/mastercard.svg" alt="מאסטרקארד" className="h-8 w-auto" />
        <span className="rounded border border-cream-dark bg-white px-2.5 h-8 inline-flex items-center">ישראכרט</span>
      </div>
      <p className="text-sm text-[#6b5540] mt-2">אמריקן אקספרס ודיינרס לא מתקבלים, גם לא דרך הארנק בטלפון.</p>
    </div>
  );
}
