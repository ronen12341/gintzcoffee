"use client";

import { useState } from "react";

type Step = "type" | "office" | "home";

const WA_NUMBER = "97239600550";
const OFFICE_SIZES = ["עד 10 עובדים", "11–30 עובדים", "31–100 עובדים", "מעל 100 עובדים"];

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function track(name: string) {
  try {
    window.fbq?.("track", name);
  } catch {}
}

export default function StartFlow() {
  const [step, setStep] = useState<Step>("type");

  const officeLink = (size: string) =>
    `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(`שלום, אני מעוניין בקפה למשרד. משרד, ${size}`)}`;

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
                <button type="button" className={btn} onClick={() => setStep("office")}>
                  למשרד / לעסק
                </button>
                <button type="button" className={btnAlt} onClick={() => setStep("home")}>
                  לבית
                </button>
              </div>
            </>
          )}

          {step === "office" && (
            <>
              <h1 className="mb-1 text-center text-2xl font-extrabold text-brown">כמה עובדים יש במשרד?</h1>
              <p className="mb-5 text-center text-sm text-gray-500">בוחרים, ופותחים שיחה בוואטסאפ עם ההצעה למשרד שלכם</p>
              <div className="space-y-3">
                {OFFICE_SIZES.map((s) => (
                  <a
                    key={s}
                    className={btn}
                    href={officeLink(s)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("Contact")}
                  >
                    {s}
                  </a>
                ))}
              </div>
              <button type="button" className="mt-5 block w-full text-center text-sm text-gray-500 underline" onClick={() => setStep("type")}>
                חזרה
              </button>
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
