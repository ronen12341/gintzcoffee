import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { attributionHtml, shortSource, type Attribution } from "@/lib/attribution";
import { notifyToken } from "@/lib/payment-details";
import { GUEST_OPTIONS, MAX_MACHINES, quoteRental, isKnownCity, rentalTerms, withVat, OTHER_CITIES } from "@/lib/rental";

/**
 * Event coffee-machine rental (hidden page /hashkara).
 * 1. Re-computes the price server-side from guests / machines / city.
 * 2. Emails the full order + the signed terms + the signature image to the business.
 * 3. Opens a Sumit hosted-payment session for the computed total and returns its URL.
 */
const SUMIT_API_KEY = process.env.SUMIT_API_KEY;
const SUMIT_COMPANY_ID = Number(process.env.SUMIT_COMPANY_ID || "1947861983");
const SUMIT_BEGIN_REDIRECT_URL = "https://api.sumit.co.il/billing/payments/beginredirect/";
const SITE = "https://www.gintz.co.il";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const str = (x: unknown, max = 300) => (typeof x === "string" ? x.trim().slice(0, max) : "");

function orderId() {
  const d = new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, "");
  return `RNT-${d}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function POST(req: NextRequest) {
  if (!SUMIT_API_KEY) {
    return NextResponse.json({ ok: false, message: "התשלום לא זמין כרגע. אפשר להתקשר: 03-9600550" }, { status: 500 });
  }
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "בקשה לא תקינה." }, { status: 400 });
  }

  const v = {
    name: str(b.name), phone: str(b.phone, 40), email: str(b.email, 120), idnum: str(b.idnum, 20),
    invoiceName: str(b.invoiceName), taxId: str(b.taxId, 20), date: str(b.date, 20), type: str(b.type, 60),
    from: str(b.from, 10), to: str(b.to, 10), city: str(b.city, 60), address: str(b.address),
    notes: str(b.notes, 1500),
  };
  const pickup = b.pickup === true;
  const bank = b.paymentMethod === "bank";
  const attribution = b.attribution && typeof b.attribution === "object" ? (b.attribution as Attribution) : undefined;
  if (v.phone && !/^0\d{8,9}$/.test(v.phone.replace(/\D/g, "").replace(/^972/, "0"))) {
    return NextResponse.json({ ok: false, message: "מספר הטלפון לא תקין." }, { status: 400 });
  }
  if (pickup) v.city = "";
  const guests = Number(b.guests);
  const machines = Number(b.machines);
  const signature = typeof b.signature === "string" ? b.signature : "";

  const missing = (["name", "phone", "email", "idnum", "date", "from", "to", "city", "address"] as const).filter((k) => !v[k] && !(pickup && k === "city"));
  if (missing.length || !b.agree || !signature.startsWith("data:image/png;base64,") || signature.length > 1_500_000) {
    return NextResponse.json({ ok: false, message: "חסרים פרטים, אישור תנאים או חתימה." }, { status: 400 });
  }
  if (!pickup && !isKnownCity(v.city)) {
    return NextResponse.json({ ok: false, message: "יש לבחור עיר מהרשימה." }, { status: 400 });
  }
  const q = quoteRental(guests, machines, v.city, pickup);
  if (!q || !GUEST_OPTIONS.includes(guests) || machines > MAX_MACHINES) {
    return NextResponse.json({ ok: false, message: "מספר האורחים או המכונות לא תקין." }, { status: 400 });
  }

  const oid = orderId();
  const km = OTHER_CITIES[v.city];
  const f = (n: number) => n.toLocaleString("he-IL", { maximumFractionDigits: 2 });
  const signedAt = new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" });

  const rows: Array<[string, string]> = [
    ["שם", v.name], ["טלפון", v.phone], ["אימייל", v.email], ["תעודת זהות", v.idnum],
    ["שם לחשבונית", v.invoiceName || "—"], ["ח.פ לחשבונית", v.taxId || "—"],
    ["תאריך האירוע", v.date], ["שעות", `${v.from}–${v.to}`], ["סוג האירוע", v.type],
    ["הובלה או איסוף", pickup ? "איסוף עצמי מבני ברק, הלקוח אוסף ומחזיר" : "הובלה שלנו"],
    ["עיר", (v.city || "—") + (km ? ` (כ-${km} ק"מ מתל אביב)` : "")], ["כתובת", v.address],
    ["אורחים", String(guests)], ["מכונות X8 עם מקרר", String(machines)], ["קפה", `${q.kg} ק"ג`],
    ["הערות", v.notes || "—"],
  ];
  const priceRows: Array<[string, string]> = [
    ["מכונות", `${f(q.machineFee)} ₪`], ["הובלה", `${f(q.delivery)} ₪`], ["קפה", `${f(q.coffeeFee)} ₪`],
    ['לפני מע"מ', `${f(q.net)} ₪`], ['סה"כ כולל מע"מ', `${f(q.total)} ₪`],
  ];
  const table = (r: Array<[string, string]>) =>
    `<table style="border-collapse:collapse;width:100%">${r
      .map(([a, c]) => `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee;color:#666;white-space:nowrap">${esc(a)}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;color:#3B1F0A">${esc(c)}</td></tr>`)
      .join("")}</table>`;
  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:640px">
    <h2 style="color:#3B1F0A">☕ הזמנת השכרה לאירוע ${esc(oid)}</h2>
    <p>${bank ? "🏦 העברה בנקאית: ממתין להעברה, לא לספק לפני שהכסף נכנס." : 'הלקוח הועבר לתשלום ב-Sumit. מייל "התקבל תשלום" יגיע בנפרד אם התשלום יושלם.'}</p>
    ${attributionHtml(attribution, esc)}
    ${table(rows)}
    <h3 style="color:#3B1F0A">מחיר</h3>${table(priceRows)}
    <h3 style="color:#3B1F0A">התנאים שהלקוח אישר וחתם עליהם</h3>
    <ol>${rentalTerms(pickup).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    <p>אישור תנאים: כן · נחתם: ${esc(signedAt)} · החתימה מצורפת כקובץ.</p>
  </div>`;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "קפה גינץ <noreply@aspagil.com>",
      to: "salesaspagil@gmail.com",
      replyTo: v.email || undefined,
      subject: `☕ השכרת מכונה לאירוע ${oid} — ${v.name} — ${v.date} ${pickup ? "איסוף עצמי" : v.city} [${shortSource(attribution)}]`,
      html,
      attachments: [{ filename: `חתימה-${oid}.png`, content: signature.split(",")[1] }],
    });
    if (error) {
      console.error("rental email failed:", error);
      return NextResponse.json({ ok: false, message: "לא הצלחנו לשמור את ההזמנה. אפשר להתקשר: 03-9600550" }, { status: 500 });
    }
  } catch (err) {
    console.error("rental email exception:", err);
    return NextResponse.json({ ok: false, message: "לא הצלחנו לשמור את ההזמנה. אפשר להתקשר: 03-9600550" }, { status: 500 });
  }

  // Customer copy: order, price and the signed terms (best effort, like /api/order).
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "קפה גינץ <orders@aspagil.com>",
      to: v.email,
      replyTo: "ronen@aspagil.com",
      subject: `✅ הזמנת ההשכרה שלך התקבלה ${oid} — קפה גינץ`,
      html: `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:640px">
        <h2 style="color:#3B1F0A">תודה על ההזמנה!</h2>
        <p>מספר הזמנה: <b>${esc(oid)}</b></p>
        ${bank
          ? `<p><b>להעברה: ${f(q.total)} ₪</b><br>בנק הפועלים (12), סניף 532, חשבון 556666<br>על שם: אספגיל בע"מ<br>בהערות ההעברה יש לציין את מספר ההזמנה ${esc(oid)}.<br><b>ההזמנה תטופל לאחר קליטת ההעברה.</b></p>`
          : "<p>ההזמנה תאושר לאחר השלמת התשלום בדף המאובטח.</p>"}
        ${table(rows.filter(([k]) => k !== "תעודת זהות"))}
        <h3 style="color:#3B1F0A">מחיר</h3>${table(priceRows)}
        <h3 style="color:#3B1F0A">תנאי ההשכרה שאישרת וחתמת עליהם</h3>
        <ol>${rentalTerms(pickup).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
        <p>שאלות? 03-9600550</p>
      </div>`,
    });
    if (error) console.error("rental customer email failed:", error);
  } catch (err) {
    console.error("rental customer email exception:", err);
  }

  if (bank) return NextResponse.json({ ok: true, orderId: oid, amount: q.total });

  const pt = notifyToken(oid, SUMIT_API_KEY);
  const items = [
    { name: `השכרת מכונת X8 עם מקרר לאירוע ${v.date}`, qty: machines, unit: withVat(q.machineFee / machines) },
    ...(pickup ? [] : [{ name: `הובלה, התקנה ואיסוף — ${v.city}`, qty: 1, unit: withVat(q.delivery) }]),
    { name: `קפה לאירוע (${q.kg} ק"ג)`, qty: 1, unit: withVat(q.coffeeFee) },
  ].map((i) => ({ Item: { Name: i.name, Description: `הזמנה ${oid}` }, Quantity: i.qty, UnitPrice: i.unit, Description: `הזמנה ${oid}` }));

  const sumitBody = {
    Credentials: { CompanyID: SUMIT_COMPANY_ID, APIKey: SUMIT_API_KEY },
    Customer: {
      Name: v.invoiceName || v.name,
      Phone: v.phone,
      EmailAddress: v.email,
      City: v.city,
      Address: v.address,
      CompanyNumber: v.taxId || v.idnum || null,
      SearchMode: 0,
    },
    Items: items,
    VATIncluded: true,
    Header: "קפה גינץ | אמריקן אקספרס ודיינרס לא מתקבלים",
    MaximumPayments: q.total > 5000 ? 6 : q.total >= 1500 ? 3 : 1, // same rule as /api/sumit-payment
    RedirectURL: `${SITE}/order/success?paid=1&amount=${q.total}&oid=${encodeURIComponent(oid)}&pt=${pt}`,
    IPNURL: `${SITE}/api/payment-notify?oid=${encodeURIComponent(oid)}&t=${pt}`,
    CancelRedirectURL: `${SITE}/hashkara`,
    ExternalIdentifier: oid,
    DraftDocument: false,
    UpdateCustomerOnSuccess: false,
  };

  try {
    const r = await fetch(SUMIT_BEGIN_REDIRECT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sumitBody),
    });
    const data = await r.json();
    console.log("Sumit rental beginredirect:", JSON.stringify({ Status: data.Status, err: data.UserErrorMessage }));
    const ok = data.Status === 0 || (typeof data.Status === "string" && data.Status.toLowerCase().startsWith("success"));
    const d = data.Data;
    const url = typeof d === "string" ? d : d?.URL || d?.Url || d?.RedirectURL || d?.PaymentURL || d?.PaymentPageURL;
    if (!ok || !url) {
      return NextResponse.json({ ok: false, message: "ההזמנה התקבלה, אבל דף התשלום לא נפתח. נחזור אליכם: 03-9600550" }, { status: 502 });
    }
    return NextResponse.json({ ok: true, paymentUrl: url, orderId: oid, amount: q.total });
  } catch (err) {
    console.error("Sumit rental call failed:", err);
    return NextResponse.json({ ok: false, message: "ההזמנה התקבלה, אבל דף התשלום לא נפתח. נחזור אליכם: 03-9600550" }, { status: 500 });
  }
}
