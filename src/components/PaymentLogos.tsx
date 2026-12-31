"use client";

import { useEffect, useState } from "react";

/** Apple Pay on iPhone, Google Pay on Android, both on a computer. */
export function WalletPromo() {
  const [wallet, setWallet] = useState<"apple" | "google" | "both">("both");
  useEffect(() => {
    const ua = navigator.userAgent;
    setWallet(/iPhone|iPad|iPod/.test(ua) ? "apple" : /Android/.test(ua) ? "google" : "both");
  }, []);
  return (
    <>
      <span className="flex flex-wrap gap-3 my-3">
        {wallet !== "google" && <img src="/pay/apple-pay.svg" alt="Apple Pay" className="h-14 w-auto" />}
        {wallet !== "apple" && <img src="/pay/google-pay.svg" alt="Google Pay" className="h-14 w-auto" />}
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
