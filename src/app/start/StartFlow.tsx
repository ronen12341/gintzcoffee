"use client";

import { useState } from "react";

type Step = "type" | "home";


export default function StartFlow() {
  const [step, setStep] = useState<Step>("type");

  const btn =
    "block w-full rounded-lg bg-gold px-5 py-4 text-center text-lg font-bold text-brown-dark transition hover:brightness-110";
  const btnAlt =
    "block w-full rounded-lg border-2 border-gold bg-white px-5 py-4 text-center text-lg font-bold text-brown transition hover:bg-cream-dark";

  return (
    <div className="min-h-screen bg-cream px-4 py-10">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <div className="font-montserrat text-2xl font-extrabold tracking-widest text-brown">GINTZ COFFEE</div>
          <div className="mt-1 font-montserrat text-[10px] tracking-[0.3em] text-gold">COFFEE ROASTERS</div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-lg">
          {step === "type" && (
            <>
              <h1 className="mb-5 text-center text-2xl font-extrabold text-brown">קפה למשרד או לבית?</h1>
              <div className="space-y-3">
                <a className={btn} href="/lp">
                  למשרד / לעסק
                </a>
                <button type="button" className={btnAlt} onClick={() => setStep("home")}>
                  לבית
                </button>
              </div>
            </>
          )}

          {step === "home" && (
            <>
              <h1 className="mb-5 text-center text-2xl font-extrabold text-brown">מה מעניין אתכם?</h1>
              <div className="space-y-3">
                <a className={btn} href="/beans">
                  פולי קפה
                </a>
                <a className={btnAlt} href="/machines">
                  מכונת קפה לבית
                </a>
              </div>
              <button type="button" className="mt-5 block w-full text-center text-sm text-gray-500 underline" onClick={() => setStep("type")}>
                חזרה
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
