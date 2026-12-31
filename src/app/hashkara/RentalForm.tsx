"use client";

import { useEffect, useRef, useState } from "react";
import {
  CENTER_CITIES,
  OTHER_CITIES,
  MACHINE_FEE,
  COFFEE_PER_KG,
  GUESTS_PER_KG,
  CENTER_DELIVERY_EACH_WAY,
  RENTAL_TERMS,
  quoteRental,
} from "@/lib/rental";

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

  const guests = parseInt(v.guests) || 0;
  const machines = Math.max(1, parseInt(v.machines) || 1);
  const q = v.city ? quoteRental(Math.max(1, guests), machines, v.city) : undefined;
  const km = OTHER_CITIES[v.city];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const required: Array<[keyof typeof v, string]> = [
      ["name", "שם מלא"], ["phone", "טלפון"], ["email", "אימייל"], ["idnum", "תעודת זהות"],
      ["date", "תאריך האירוע"], ["from", "שעת התחלה"], ["to", "שעת סיום"],
      ["city", "עיר האירוע"], ["address", "כתובת האירוע"], ["guests", "מספר אורחים"],
    ];
    const missing = required.filter(([k]) => !String(v[k]).trim()).map(([, l]) => l);
    if (missing.length) return setMsg(`חסרים פרטים: ${missing.join(", ")}`);
    if (guests < 1) return setMsg("מספר האורחים צריך להיות לפחות 1.");
    if (!agree) return setMsg("יש לאשר את תנאי ההשכרה.");
    if (!signed) return setMsg("צריך לחתום לפני המעבר לתשלום.");
    setBusy(true);
    try {
      const signature = pad.current!.toDataURL("image/png");
      const res = await fetch("/api/rental", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, guests, machines, agree, signature, origin: window.location.origin }),
      });
      const data = await res.json();
      if (data.ok && data.paymentUrl) {
        window.location.href = data.paymentUrl;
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
        <section className="bg-white rounded-2xl p-6 -mt-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold text-brown mb-3">איך זה עובד</h2>
          <p className="mb-3">
            אנחנו מביאים לאירוע מכונת קפה אוטומטית עם מקרר קטן לחלב ופולים טריים מבית הקלייה שלנו,
            מתקינים אותה במקום ואוספים בסוף האירוע.
          </p>
          <p className="mb-3">
            המחיר מתחיל ב-{f(MACHINE_FEE + CENTER_DELIVERY_EACH_WAY * 2 + COFFEE_PER_KG)} ₪ לפני מע&quot;מ, ותלוי בעיר,
            במספר האורחים ובמספר המכונות.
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
                <div className="sm:col-span-2">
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
                </div>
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
                {row("הובלה, התקנה ואיסוף", v.city && q ? `${f(q.delivery)} ₪${km ? ` (כ-${km} ק"מ מתל אביב)` : ""}` : "בחרו עיר")}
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
                {RENTAL_TERMS.map((t) => (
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

            <button type="submit" disabled={busy} className="w-full mt-6 min-h-[48px] rounded-xl bg-gold text-white font-bold text-lg disabled:opacity-60">
              {busy ? "מעביר לתשלום..." : "חתימה ומעבר לתשלום מאובטח"}
            </button>
            {msg && <p role="status" className="mt-3 font-medium text-[#b4462b]">{msg}</p>}
          </form>
        </section>
      </main>
    </div>
  );
}
