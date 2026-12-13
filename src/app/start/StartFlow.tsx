"use client";

import { useState } from "react";
import { Building2, Home, Coffee, Cog, ArrowLeft } from "lucide-react";

type Step = "type" | "home";

const CSS = `
.gs{position:relative;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:44px 22px;color:#fff;overflow:hidden;font-family:var(--font-heebo),'Heebo',sans-serif;background:#0b0705}
.gs-bg{position:absolute;inset:0;background:url('/lp/hero.webp') 12% center/cover no-repeat;opacity:.9;transform:scale(1.04);animation:gsZoom 22s ease-out forwards}
.gs-ov{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,rgba(11,7,5,.55) 0%,rgba(11,7,5,.82) 62%,rgba(11,7,5,.96) 100%),linear-gradient(180deg,rgba(11,7,5,.6),rgba(11,7,5,.15) 40%,rgba(11,7,5,.9))}
.gs-in{position:relative;z-index:2;width:100%;max-width:440px;text-align:center;animation:gsUp .9s cubic-bezier(.2,.7,.2,1) both}
.gs-mark{font-family:var(--font-montserrat),Arial,sans-serif;font-weight:700;font-size:21px;letter-spacing:.42em;padding-inline-start:.42em;color:#e3c07a}
.gs-sub{font-family:var(--font-montserrat),Arial,sans-serif;font-size:9px;letter-spacing:.5em;padding-inline-start:.5em;color:rgba(227,192,122,.65);margin-top:9px}
.gs-line{width:46px;height:1px;margin:30px auto 28px;background:linear-gradient(90deg,transparent,#c8922a,transparent)}
.gs h1{font-size:clamp(30px,8.4vw,40px);font-weight:300;line-height:1.25;margin:0 0 10px;letter-spacing:-.01em}
.gs h1 b{font-weight:800;color:#e3c07a}
.gs-p{font-size:15px;color:rgba(255,255,255,.62);margin:0 0 34px;line-height:1.6}
.gs-cards{display:flex;flex-direction:column;gap:14px}
.gs-card{display:flex;align-items:center;gap:16px;width:100%;text-align:start;padding:20px 20px;border-radius:14px;color:#fff;text-decoration:none;cursor:pointer;font:inherit;background:linear-gradient(135deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(227,192,122,.28);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 12px 40px rgba(0,0,0,.35);transition:transform .25s,border-color .25s,background .25s}
.gs-card:hover,.gs-card:active{transform:translateY(-2px);border-color:rgba(227,192,122,.7);background:linear-gradient(135deg,rgba(227,192,122,.16),rgba(255,255,255,.04))}
.gs-card.pri{border-color:rgba(227,192,122,.55);background:linear-gradient(135deg,rgba(200,146,42,.34),rgba(200,146,42,.1))}
.gs-ic{flex:0 0 auto;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#e3c07a;border:1px solid rgba(227,192,122,.4);background:rgba(11,7,5,.4)}
.gs-ic svg{width:23px;height:23px;stroke-width:1.5}
.gs-t{flex:1}.gs-t b{display:block;font-size:19px;font-weight:700;margin-bottom:2px}.gs-t span{font-size:13.5px;color:rgba(255,255,255,.6)}
.gs-ar{flex:0 0 auto;color:#e3c07a;opacity:.85;width:20px;height:20px;transition:transform .25s}
.gs-card:hover .gs-ar{transform:translateX(-4px)}
.gs-back{margin-top:26px;background:none;border:0;color:rgba(255,255,255,.5);font:inherit;font-size:14px;cursor:pointer;letter-spacing:.02em}
.gs-back:hover{color:#e3c07a}
.gs-foot{position:relative;z-index:2;margin-top:38px;font-size:12px;color:rgba(255,255,255,.35);letter-spacing:.04em}
@keyframes gsUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes gsZoom{to{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.gs-bg,.gs-in{animation:none}}
`;

export default function StartFlow() {
  const [step, setStep] = useState<Step>("type");

  return (
    <div className="gs" dir="rtl">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="gs-bg" />
      <div className="gs-ov" />

      <div className="gs-in" key={step}>
        <div className="gs-mark">GINTZ COFFEE</div>
        <div className="gs-sub">COFFEE ROASTERS</div>
        <div className="gs-line" />

        {step === "type" && (
          <>
            <h1>
              קפה <b>למשרד</b> או לבית?
            </h1>
            <p className="gs-p">שאלה אחת, ואנחנו מכוונים אתכם למקום הנכון.</p>
            <div className="gs-cards">
              <a className="gs-card pri" href="/lp">
                <span className="gs-ic"><Building2 /></span>
                <span className="gs-t"><b>למשרד ולעסק</b><span>מכונה, קפה טרי ושירות מלא</span></span>
                <ArrowLeft className="gs-ar" />
              </a>
              <button type="button" className="gs-card" onClick={() => setStep("home")}>
                <span className="gs-ic"><Home /></span>
                <span className="gs-t"><b>לבית</b><span>פולי קפה או מכונה ביתית</span></span>
                <ArrowLeft className="gs-ar" />
              </button>
            </div>
          </>
        )}

        {step === "home" && (
          <>
            <h1>
              מה <b>מעניין</b> אתכם?
            </h1>
            <p className="gs-p">בחרו, ונעביר אתכם ישר לחנות.</p>
            <div className="gs-cards">
              <a className="gs-card pri" href="/beans">
                <span className="gs-ic"><Coffee /></span>
                <span className="gs-t"><b>פולי קפה</b><span>קלויים טרי, מגוון זנים</span></span>
                <ArrowLeft className="gs-ar" />
              </a>
              <a className="gs-card" href="/machines">
                <span className="gs-ic"><Cog /></span>
                <span className="gs-t"><b>מכונת קפה לבית</b><span>מכונות אוטומטיות ואספרסו</span></span>
                <ArrowLeft className="gs-ar" />
              </a>
            </div>
            <button type="button" className="gs-back" onClick={() => setStep("type")}>
              חזרה
            </button>
          </>
        )}
      </div>

      <div className="gs-foot">בית קלייה בוטיק · מאז 1997</div>
    </div>
  );
}
