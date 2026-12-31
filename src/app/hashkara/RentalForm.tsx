"use client";

import { useEffect, useRef, useState } from "react";
import {
  CENTER_CITIES,
  OTHER_CITIES,
  MACHINE_FEE,
  COFFEE_PER_KG,
  GUESTS_PER_KG,
  rentalTerms,
  quoteRental,
} from "@/lib/rental";
import { getAttribution } from "@/lib/attribution";
import { trackBeginCheckout, trackOrderPlaced } from "@/lib/gtag";

const DRAFT_KEY = "gintz-rental-draft";

const f = (n: number) => n.toLocaleString("he-IL", { maximumFractionDigits: 2 });

const input =
  "w-full min-h-[44px] rounded-lg border border-[#CBB99C] bg-white px-3 py-2 text-base text-brown-dark focus:outline-none focus:ring-2 focus:ring-gold";
const label = "block text-[15px] font-medium mb-1 text-brown-dark";

const hint = "text-sm text-[#6b5540] mt-1";

export default function RentalForm() {
  const [v, setV] = useState({
    name: "", phone: "", email: "", idnum: "", invoiceName: "", taxId: "",
    date: "", type: "בר / בת מצווה", from: "", to: "", city: "", address: "",
    guests: "", machines: "1", notes: "",
  });
  const [pickup, setPickup] = useState(false);
  const [step, setStep] = useState<"form" | "pay">("form");
  const [payChoice, setPayChoice] = useState<"card" | "bank">("card");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [signature, setSignature] = useState("");
  const [agree, setAgree] = useState(false);
  const [signed, setSigned] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const pad = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  const resizePad = () => {
    const c = pad.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const k = window.devicePixelRatio || 1;
    c.width = r.width * k;
    c.height = r.height * k;
    const x = c.getContext("2d")!;
    x.scale(k, k);
    x.lineWidth = 2.2;
    x.lineCap = "round";
    x.strokeStyle = "#2A1506";
    setSigned(false);
  };

  useEffect(() => {
    resizePad();
    const c = pad.current;
    if (!c) return;
    const pos = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e: PointerEvent) => {
      drawing.current = true;
      c.setPointerCapture(e.pointerId);
      const [a, b] = pos(e);
      const x = c.getContext("2d")!;
      x.beginPath();
      x.moveTo(a, b);
    };
    const move = (e: PointerEvent) => {
      if (!drawing.current) return;
      const [a, b] = pos(e);
      const x = c.getContext("2d")!;
      x.lineTo(a, b);
      x.stroke();
      setSigned(true);
    };
    const up = () => (drawing.current = false);
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  // Keep the details for this tab, like the cart does, so coming back from the
  // card page doesn't mean retyping. The ID number is never stored.
  const loaded = useRef(false);
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
      if (d?.v) setV((s) => ({ ...s, ...d.v, idnum: "" }));
      if (d?.pickup) setPickup(true);
    } catch {
      /* no saved draft */
    }
  }, []);
  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ v: { ...v, idnum: "" }, pickup }));
    } catch {
      /* storage unavailable */
    }
  }, [v, pickup]);

  const guests = parseInt(v.guests) || 0;
  const machines = Math.max(1, parseInt(v.machines) || 1);
  const q = pickup || v.city ? quoteRental(Math.max(1, guests), machines, v.city, pickup) : undefined;
  const km = pickup ? undefined : OTHER_CITIES[v.city];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const required: Array<[keyof typeof v, string]> = [
      ["name", "שם מלא"], ["phone", "טלפון"], ["email", "אימייל"], ["idnum", "תעודת זהות"],
      ["date", "תאריך האירוע"], ["from", "שעת התחלה"], ["to", "שעת סיום"],
      ["city", "עיר האירוע"], ["address", "כתובת האירוע"], ["guests", "מספר אורחים"],
    ];
    const missing = required.filter(([k]) => !(pickup && k === "city") && !String(v[k]).trim()).map(([, l]) => l);
    if (missing.length) return setMsg(`חסרים פרטים: ${missing.join(", ")}`);
    if (guests < 1) return setMsg("מספר האורחים צריך להיות לפחות 1.");
    if (!agree) return setMsg("יש לאשר את תנאי ההשכרה.");
    if (!signed) return setMsg("צריך לחתום לפני המעבר לתשלום.");
    if (!/^0\d{8,9}$/.test(v.phone.replace(/\D/g, "").replace(/^972/, "0"))) return setMsg("מספר הטלפון לא תקין.");
    setSignature(pad.current!.toDataURL("image/png"));
    if (q) trackBeginCheckout(trackItems(q.total));
    setStep("pay");
    window.scrollTo({ top: 0 });
  }

  const trackItems = (total: number) => [
    { id: "event-rental", name: "השכרת מכונת קפה לאירוע", category: "rental", priceNumeric: total, qty: 1 },
  ];

  // Same as the regular checkout: the server works out the amount from the
  // order itself, and returns the card page or confirms the bank transfer.
  async function pay() {
    if (busy || !q) return;
    setMsg("");
    if (!termsAgreed) return setMsg("יש לאשר את התקנון כדי להמשיך.");
    setBusy(true);
    try {
      const res = await fetch("/api/rental", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v, guests, machines, pickup, agree, signature,
          paymentMethod: payChoice, attribution: getAttribution(),
        }),
      });
      const data = await res.json();
      if (data.ok) {
        trackOrderPlaced(data.orderId, data.amount, trackItems(data.amount), { name: v.name, phone: v.phone, email: v.email, city: v.city });
        await new Promise((r) => setTimeout(r, 600));
        window.location.href =
          data.paymentUrl || `/order/success?bank=1&amount=${data.amount}&oid=${encodeURIComponent(data.orderId)}`;
        return;
      }
      setMsg(data.message || "משהו השתבש. אפשר להתקשר אלינו: 03-9600550");
    } catch {
      setMsg("משהו השתבש. אפשר להתקשר אלינו: 03-9600550");
    }
    setBusy(false);
  }

  const row = (a: string, b: string, strong = false) => (
    <li className={`flex justify-between gap-4 border-b border-[#E3D8C4] py-2 ${strong ? "font-bold text-brown" : ""}`}>
      <span>{a}</span>
      <b className="text-brown whitespace-nowrap">{b}</b>
    </li>
  );

  return (
    <div className="bg-cream min-h-screen">
      <header className="bg-brown text-white px-4 pt-10 pb-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-2">השכרת מכונת קפה לאירוע</h1>
          <p className="text-lg text-[#F0E2C8]">
            מכונת קפה אוטומטית מפולים לאירוע שלכם: אספרסו, קפוצ&apos;ינו ועוד, בלחיצת כפתור.
          </p>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 pb-16">
        {step === "pay" && q && (
          <section className="bg-white rounded-2xl p-6 -mt-6 mb-8 shadow-sm">
            <h2 className="text-2xl font-bold text-brown mb-3">סיכום הזמנה ותשלום</h2>
            <p className="mb-3">
              {v.type}, {v.date.split("-").reverse().join(".")}, {v.from} עד {v.to}
              <br />
              {pickup ? "איסוף עצמי מבני ברק" : `${v.address}, ${v.city}`}
            </p>
            <ul className="mb-5">
              {row(`מכונת X8 עם מקרר × ${machines}`, `${f(q.machineFee)} ₪`)}
              {row(pickup ? "איסוף עצמי" : "הובלה, התקנה ואיסוף", `${f(q.delivery)} ₪`)}
              {row(`קפה: ${q.kg} ק"ג`, `${f(q.coffeeFee)} ₪`)}
              {row('מע"מ 18%', `${f(q.vat)} ₪`)}
              {row('סה"כ לתשלום כולל מע"מ', `${f(q.total)} ₪`, true)}
            </ul>
            <fieldset className="space-y-2">
              <legend className="font-semibold text-brown mb-2">בחרו אופן תשלום</legend>
              {([
                ["card", "💳 תשלום מאובטח בכרטיס אשראי או בביט עכשיו", "חיוב מיידי בדף מאובטח. תקבלו חשבונית מס במייל."],
                ["bank", "🏦 העברה בנקאית", "לאחר שליחת ההזמנה תקבלו את פרטי החשבון. ההזמנה תטופל לאחר קליטת ההעברה."],
              ] as const).map(([id, title, sub]) => (
                <label key={id} className={`flex items-start gap-3 rounded-xl border-2 p-4 cursor-pointer ${payChoice === id ? "border-gold bg-cream" : "border-cream-dark bg-white"}`}>
                  <input type="radio" name="payChoice" className="mt-1" checked={payChoice === id} onChange={() => setPayChoice(id)} />
                  <span>
                    <span className="block font-semibold text-brown">{title}</span>
                    <span className="block text-sm text-brown/65">{sub}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            {payChoice === "card" && (
              <div className="space-y-2 mt-3 font-bold leading-snug">
                <div className="rounded-xl bg-green-100 text-green-900 px-3.5 py-2.5">✓ ויזה, מאסטרקארד, ישראכרט וביט</div>
                <div className="rounded-xl bg-red-100 text-red-900 px-3.5 py-2.5">
                  ✗ אמריקן אקספרס ודיינרס לא מתקבלים
                  <div className="text-[15px] font-normal">גם לא דרך Google Pay או Apple Pay</div>
                </div>
              </div>
            )}
            <label className="flex items-start gap-3 text-sm text-brown cursor-pointer mt-4">
              <input type="checkbox" checked={termsAgreed} onChange={(e) => setTermsAgreed(e.target.checked)} className="mt-1 h-4 w-4 flex-none" />
              <span>
                קראתי ואני מאשר/ת את{" "}
                <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline font-bold text-gold">התקנון</a>{" "}
                (כולל מדיניות משלוח, ביטול עסקה ופרטיות) *
              </span>
            </label>
            {msg && <p role="alert" className="mt-3 font-medium text-[#b4462b]">{msg}</p>}
            <button type="button" onClick={pay} disabled={busy} className="btn btn-primary btn-block btn-lg mt-4 disabled:opacity-60">
              {busy ? "שולח..." : payChoice === "bank" ? `שלחו הזמנה והעברה בנקאית ${f(q.total)} ש"ח ←` : `שלם עכשיו ${f(q.total)} ש"ח ←`}
            </button>
            <button type="button" onClick={() => { setMsg(""); setStep("form"); }} disabled={busy} className="block mx-auto mt-2 min-h-[44px] px-3 underline text-brown">
              חזרה לפרטי ההזמנה
            </button>
          </section>
        )}

        <div className={step === "pay" ? "hidden" : ""}>
        <section className="bg-white rounded-2xl p-6 -mt-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold text-brown mb-3">איך זה עובד</h2>
          <p className="mb-3">
            אנחנו מביאים לאירוע מכונת קפה אוטומטית עם מקרר קטן לחלב ופולים טריים מבית הקלייה שלנו,
            מתקינים אותה במקום ואוספים בסוף האירוע. אפשר גם לאסוף ולהחזיר לבד, בלי דמי הובלה.
          </p>
          <p>ממלאים את הטופס, רואים את המחיר המדויק, חותמים ומשלמים.</p>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-brown mb-3">טופס הזמנה</h2>
          <form onSubmit={submit} noValidate>
            <fieldset className="mt-4">
              <legend className="font-bold text-lg text-brown mb-3">פרטי המזמין</legend>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className={label} htmlFor="name">שם מלא *</label><input className={input} id="name" autoComplete="name" value={v.name} onChange={set("name")} /></div>
                <div><label className={label} htmlFor="phone">טלפון *</label><input className={input} id="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} /></div>
                <div><label className={label} htmlFor="email">אימייל *</label><input className={input} id="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} /></div>
                <div><label className={label} htmlFor="idnum">תעודת זהות *</label><input className={input} id="idnum" inputMode="numeric" value={v.idnum} onChange={set("idnum")} /></div>
                <div><label className={label} htmlFor="inv">שם לחשבונית</label><input className={input} id="inv" value={v.invoiceName} onChange={set("invoiceName")} /></div>
                <div><label className={label} htmlFor="taxid">ח.פ לחשבונית</label><input className={input} id="taxid" inputMode="numeric" value={v.taxId} onChange={set("taxId")} /></div>
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="font-bold text-lg text-brown mb-3">פרטי האירוע</legend>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className={label} htmlFor="date">תאריך האירוע *</label><input className={input} id="date" type="date" value={v.date} onChange={set("date")} /></div>
                <div>
                  <label className={label} htmlFor="type">סוג האירוע</label>
                  <select className={input} id="type" value={v.type} onChange={set("type")}>
                    {["בר / בת מצווה", "חתונה", "ברית", "כנס או אירוע חברה", "אחר"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div><label className={label} htmlFor="from">שעת התחלה *</label><input className={input} id="from" type="time" value={v.from} onChange={set("from")} /></div>
                <div><label className={label} htmlFor="to">שעת סיום *</label><input className={input} id="to" type="time" value={v.to} onChange={set("to")} /></div>
                <div className="sm:col-span-2" role="radiogroup" aria-label="הובלה או איסוף עצמי">
                  <span className={label}>איך המכונה מגיעה? *</span>
                  <div className="grid grid-cols-2 gap-3">
                    {([[false, "הובלה שלנו"], [true, "איסוף עצמי"]] as const).map(([val, text]) => (
                      <label key={text} className={`flex items-center gap-2 min-h-[44px] rounded-lg border px-3 py-2 cursor-pointer ${pickup === val ? "border-gold ring-2 ring-gold" : "border-[#CBB99C]"}`}>
                        <input type="radio" name="pickup" className="w-5 h-5 flex-none" checked={pickup === val} onChange={() => { setPickup(val); setAgree(false); }} />
                        <span>{text}</span>
                      </label>
                    ))}
                  </div>
                  {pickup && <p className={hint}>אוספים ומחזירים ברחוב הירקון 39, בני ברק, בתיאום מראש: 03-9600550. בלי דמי הובלה.</p>}
                </div>
                {!pickup && <div className="sm:col-span-2">
                  <label className={label} htmlFor="city">עיר האירוע *</label>
                  <select className={input} id="city" value={v.city} onChange={set("city")}>
                    <option value="">בחרו עיר</option>
                    <optgroup label="אזור המרכז">{CENTER_CITIES.map((c) => <option key={c}>{c}</option>)}</optgroup>
                    <optgroup label="ערים אחרות">{Object.keys(OTHER_CITIES).map((c) => <option key={c}>{c}</option>)}</optgroup>
                  </select>
                  <p className={hint}>
                    {!v.city || !q
                      ? "בחרו עיר ותראו את מחיר ההובלה."
                      : `הובלה, התקנה ואיסוף: ${f(q.delivery)} ₪ (${f(q.delivery / 2)} ₪ לכל כיוון)${km ? `, כ-${km} ק"מ מתל אביב` : ""}.`}
                  </p>
                </div>}
                <div className="sm:col-span-2"><label className={label} htmlFor="address">כתובת מלאה של האירוע *</label><input className={input} id="address" placeholder="רחוב, מספר, שם המקום" value={v.address} onChange={set("address")} /></div>
                <div><label className={label} htmlFor="guests">מספר אורחים *</label><input className={input} id="guests" type="number" min={1} inputMode="numeric" value={v.guests} onChange={set("guests")} />
                  <p className={hint}>
                    {guests > 0
                      ? `${Math.ceil(guests / GUESTS_PER_KG)} ק"ג קפה, ${f(Math.ceil(guests / GUESTS_PER_KG) * COFFEE_PER_KG)} ₪. `
                      : ""}
                    ק&quot;ג קפה לכל {GUESTS_PER_KG} אורחים, {COFFEE_PER_KG} ₪ לק&quot;ג. הקפה כשר למהדרין, פרווה, בהשגחת הרבנות חולון.
                  </p>
                  <p className={hint}>חלב לא כלול ויש להביא אותו לאירוע. קרטון מספיק לכ-6 כוסות.</p></div>
                <div><label className={label} htmlFor="machines">מספר מכונות *</label><input className={input} id="machines" type="number" min={1} inputMode="numeric" value={v.machines} onChange={set("machines")} />
                  <p className={hint}>מכונת X8 אוטומטית עם מקרר קטן צמוד, {f(MACHINE_FEE)} ₪ למכונה. צריך נקודת חשמל ליד המכונה.</p></div>
                <div className="sm:col-span-2"><label className={label} htmlFor="notes">הערות</label><textarea className={input} id="notes" rows={3} placeholder="קומה, מעלית, חניה, נקודת חשמל" value={v.notes} onChange={set("notes")} /></div>
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="font-bold text-lg text-brown mb-3">תשלום מראש</legend>
              <ul>
                {row(`מכונת X8 עם מקרר קטן צמוד × ${machines}`, `${f(MACHINE_FEE * machines)} ₪`)}
                {pickup ? row("איסוף עצמי", "0 ₪") : row("הובלה, התקנה ואיסוף", v.city && q ? `${f(q.delivery)} ₪${km ? ` (כ-${km} ק"מ מתל אביב)` : ""}` : "בחרו עיר")}
                {row(`קפה: ${guests ? Math.ceil(guests / GUESTS_PER_KG) : 0} ק"ג (${f(guests)} אורחים)`, `${f((guests ? Math.ceil(guests / GUESTS_PER_KG) : 0) * COFFEE_PER_KG)} ₪`)}
                {q && guests > 0 && (
                  <>
                    {row('סה"כ לפני מע"מ', `${f(q.net)} ₪`)}
                    {row('מע"מ 18%', `${f(q.vat)} ₪`)}
                    {row('סה"כ לתשלום כולל מע"מ', `${f(q.total)} ₪`, true)}
                  </>
                )}
              </ul>
              <p className="text-sm text-[#6b5540] mt-2">כל המחירים בטופס לפני מע&quot;מ. המע&quot;מ מתווסף בסיכום.</p>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="font-bold text-lg text-brown mb-3">תנאי ההשכרה וחתימה</legend>
              <ol className="list-decimal ps-5 space-y-2 mb-4">
                {rentalTerms(pickup).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
              <label className="flex gap-3 items-start">
                <input type="checkbox" className="w-5 h-5 mt-1 flex-none" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>קראתי את תנאי ההשכרה ואת סעיף האחריות לנזק, ואני מסכים להם.</span>
              </label>
              <label className={`${label} mt-4`} htmlFor="pad">חתימה *</label>
              <canvas id="pad" ref={pad} aria-label="משטח חתימה" className="block w-full h-40 rounded-xl border-2 border-dashed border-[#CBB99C] bg-[#FFFDF8] touch-none" />
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-[#6b5540]">חתמו עם האצבע או העכבר</span>
                <button type="button" onClick={resizePad} className="text-sm underline text-brown min-h-[44px] px-2">ניקוי החתימה</button>
              </div>
            </fieldset>

            <button type="submit" className="w-full mt-6 min-h-[48px] rounded-xl bg-gold text-white font-bold text-lg disabled:opacity-60">
              המשך לתשלום
            </button>
            {msg && <p role="status" className="mt-3 font-medium text-[#b4462b]">{msg}</p>}
          </form>
        </section>
        </div>
      </main>
    </div>
  );
}
