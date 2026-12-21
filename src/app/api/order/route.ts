import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getCatalogPrice, computeShippingFee } from "@/lib/server-pricing";
import { attributionHtml, shortSource, type Attribution } from "@/lib/attribution";

interface OrderItem {
  id: string;
  name: string;
  price?: string;
  priceNumeric?: number;
  category: string;
  qty: number;
  note?: string;
}

interface OrderPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
    /** 9-digit Israeli company tax ID (ח.פ) or personal ID (ת.ז) */
    taxId?: string;
    /** Name to print on the tax invoice if it differs from the contact name */
    invoiceName?: string;
    address?: string;
    city?: string;
    notes?: string;
    /** Honeypot — real visitors never fill this in; a non-empty value means a bot. */
    botcheck?: string;
  };
  items: OrderItem[];
  totalPrice: number;
  hasUnpricedItems: boolean;
  /** "online" = customer is about to pay via Sumit; "phone" = will be charged by phone */
  paymentMethod?: "online" | "phone" | "bank";
  /** "delivery" = ship to address; "pickup" = self-pickup by prior arrangement */
  deliveryMethod?: "delivery" | "pickup";
  /** Shipping fee in NIS (0 when free or self-pickup) */
  shippingFee?: number;
  /** Total to charge including shipping (totalPrice + shippingFee) */
  grandTotal?: number;
  /** Google Ads click ID captured from the landing URL, if the visit came from a Google Ads click */
  gclid?: string;
  /** First/last traffic-source visit captured client-side (see src/lib/attribution.ts) */
  attribution?: Attribution;
}

/**
 * Normalize an Israeli phone number to E.164 digits for wa.me links.
 * Examples:
 *   "+972532733822"  → "972532733822"
 *   "972532733822"   → "972532733822"
 *   "0532733822"     → "972532733822"
 *   "053-273-3822"   → "972532733822"
 * The bug we're fixing: a previous version always prepended "972", so an
 * already-international input like "+972532733822" produced "972972532733822".
 */
function toIsraeliE164(raw: string): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("972")) return digits;
  if (digits.startsWith("0")) return "972" + digits.slice(1);
  return "972" + digits;
}

/** Escapes user-supplied text before it's interpolated into an HTML email
 *  template — every customer-entered field (name, notes, address, etc.) goes
 *  through this rather than being trusted as safe markup. Safe for both text
 *  nodes and double-quoted attribute values (e.g. href="tel:${...}"). */
function escapeHtml(str: unknown): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function categoryLabel(c: string): string {
  switch (c) {
    case "machine":
      return "מכונה";
    case "bean":
      return "פולי קפה";
    case "cup":
      return "כוסות";
    case "used":
      return "יד שנייה";
    default:
      return c;
  }
}

function generateOrderId() {
  // Simple human-readable order id
  const now = new Date();
  const ymd = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `ORD-${ymd}-${rand}`;
}

function buildItemRows(items: OrderItem[]): string {
  return items
    .map((i) => {
      const lineTotal = i.priceNumeric !== undefined
        ? `${(i.priceNumeric * i.qty).toLocaleString("he-IL")} ש"ח`
        : "לפי הצעה";
      return `
        <tr style="border-bottom: 1px solid #E8DFD0;">
          <td style="padding: 10px 8px; color: #3B1F0A;">
            <strong>${escapeHtml(i.name)}</strong>
            <div style="font-size: 11px; color: #999;">${categoryLabel(i.category)}${i.note ? " · " + escapeHtml(i.note) : ""}</div>
          </td>
          <td style="padding: 10px 8px; color: #3B1F0A; text-align: center;">${i.qty}</td>
          <td style="padding: 10px 8px; color: #3B1F0A; text-align: end;">${i.price ? escapeHtml(i.price) : "—"}</td>
          <td style="padding: 10px 8px; color: #3B1F0A; text-align: end; font-weight: bold;">${lineTotal}</td>
        </tr>`;
    })
    .join("");
}

function buildEmailHtml(orderId: string, p: OrderPayload): string {
  const itemRows = buildItemRows(p.items);

  const waLink = `https://wa.me/${toIsraeliE164(p.customer.phone)}`;
  const paymentBadge =
    p.paymentMethod === "bank"
      ? `<span style="display:inline-block;background:#0e7490;color:#fff;padding:4px 10px;border-radius:12px;font-size:12px;font-weight:bold;">🏦 העברה בנקאית (פועלים) — ממתין להעברה, לא לשלוח לפני שהכסף נכנס</span>`
      : p.paymentMethod === "online"
      ? `<span style="display:inline-block;background:#16a34a;color:#fff;padding:4px 10px;border-radius:12px;font-size:12px;font-weight:bold;">💳 תשלום אונליין — הלקוח מועבר ל-Sumit</span>`
      : `<span style="display:inline-block;background:#C8922A;color:#fff;padding:4px 10px;border-radius:12px;font-size:12px;font-weight:bold;">📞 הצעת מחיר — יש ליצור קשר עם הלקוח</span>`;

  return `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; background: #F5F0E8; padding: 24px; border-radius: 8px;">
      <h2 style="color: #3B1F0A; border-bottom: 2px solid #C8922A; padding-bottom: 8px; margin-top: 0;">
        🛒 הזמנה חדשה מהאתר
      </h2>
      <p style="color: #666; margin: 4px 0;">
        מספר הזמנה: <strong style="color: #3B1F0A;">${orderId}</strong>
      </p>
      <p style="color: #666; margin: 4px 0;">
        ${new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" })}
      </p>
      <p style="margin: 12px 0;">${paymentBadge}</p>
      ${attributionHtml(p.attribution ?? (p.gclid ? { last: { gclid: p.gclid } } : undefined), escapeHtml)}

      <h3 style="color: #5C3015; margin-top: 24px;">פרטי לקוח</h3>
      <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden;">
        <tr>
          <td style="padding: 10px; color: #5C3015; font-weight: bold; width: 120px;">שם</td>
          <td style="padding: 10px; color: #3B1F0A;">${escapeHtml(p.customer.name)}</td>
        </tr>
        <tr style="background: #FAF6F0;">
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">טלפון</td>
          <td style="padding: 10px; color: #3B1F0A; direction: ltr;">
            <a href="tel:${escapeHtml(p.customer.phone)}" style="color: #C8922A; text-decoration: none;">${escapeHtml(p.customer.phone)}</a>
            &nbsp;·&nbsp;
            <a href="${waLink}" style="color: #25D366; text-decoration: none;">וואטסאפ ↗</a>
          </td>
        </tr>
        ${p.customer.email ? `
        <tr>
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">אימייל</td>
          <td style="padding: 10px; color: #3B1F0A; direction: ltr;">${escapeHtml(p.customer.email)}</td>
        </tr>` : ""}
        ${p.customer.taxId ? `
        <tr style="background: #FAF6F0;">
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">ח.פ / ת.ז</td>
          <td style="padding: 10px; color: #3B1F0A; direction: ltr;">${escapeHtml(p.customer.taxId)}</td>
        </tr>` : ""}
        ${p.customer.invoiceName ? `
        <tr>
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">שם לחשבונית</td>
          <td style="padding: 10px; color: #3B1F0A;">${escapeHtml(p.customer.invoiceName)}</td>
        </tr>` : ""}
        <tr>
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">אופן קבלה</td>
          <td style="padding: 10px; color: #3B1F0A;">${
            p.deliveryMethod === "pickup"
              ? "🏪 איסוף עצמי בתיאום מראש"
              : "🚚 משלוח עד הבית"
          }</td>
        </tr>
        ${p.customer.address || p.customer.city ? `
        <tr style="background: #FAF6F0;">
          <td style="padding: 10px; color: #5C3015; font-weight: bold;">כתובת</td>
          <td style="padding: 10px; color: #3B1F0A;">${escapeHtml([p.customer.address, p.customer.city].filter(Boolean).join(", "))}</td>
        </tr>` : ""}
        ${p.customer.notes ? `
        <tr>
          <td style="padding: 10px; color: #5C3015; font-weight: bold; vertical-align: top;">הערות</td>
          <td style="padding: 10px; color: #3B1F0A; white-space: pre-wrap;">${escapeHtml(p.customer.notes)}</td>
        </tr>` : ""}
      </table>

      <h3 style="color: #5C3015; margin-top: 24px;">פריטי הזמנה</h3>
      <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: #5C3015; color: #fff;">
            <th style="padding: 10px 8px; text-align: start;">מוצר</th>
            <th style="padding: 10px 8px; text-align: center;">כמות</th>
            <th style="padding: 10px 8px; text-align: end;">מחיר ליחידה</th>
            <th style="padding: 10px 8px; text-align: end;">סה"כ</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
        ${p.totalPrice > 0 ? (() => {
          const shippingFee = p.shippingFee ?? 0;
          const grandTotal = p.grandTotal ?? p.totalPrice + shippingFee;
          const shippingLabel =
            p.deliveryMethod === "pickup"
              ? "איסוף עצמי"
              : shippingFee > 0
                ? `${shippingFee.toLocaleString("he-IL")} ש"ח`
                : "חינם";
          return `
        <tfoot>
          <tr style="background: #FAF6F0;">
            <td colspan="3" style="padding: 8px; text-align: end; color: #5C3015;">סכום ביניים:</td>
            <td style="padding: 8px; text-align: end; color: #3B1F0A;">${p.totalPrice.toLocaleString("he-IL")} ש"ח</td>
          </tr>
          <tr style="background: #FAF6F0;">
            <td colspan="3" style="padding: 8px; text-align: end; color: #5C3015;">משלוח:</td>
            <td style="padding: 8px; text-align: end; color: #3B1F0A;">${shippingLabel}</td>
          </tr>
          <tr style="background: #C8922A; color: #fff;">
            <td colspan="3" style="padding: 12px 8px; text-align: end; font-weight: bold;">סה"כ לתשלום:</td>
            <td style="padding: 12px 8px; text-align: end; font-weight: bold; font-size: 16px;">
              ${grandTotal.toLocaleString("he-IL")} ש"ח
            </td>
          </tr>
        </tfoot>`;
        })() : ""}
      </table>

      ${p.hasUnpricedItems ? `
      <p style="background: #FFF4D6; border-right: 4px solid #C8922A; padding: 12px; margin-top: 16px; color: #5C3015;">
        ⚠️ יש בהזמנה פריטים ללא מחיר — צריך לקבוע מחיר בשיחה עם הלקוח.
      </p>` : ""}

      <div style="margin-top: 24px; padding: 16px; background: #fff; border-radius: 8px; text-align: center;">
        <p style="margin: 0 0 8px; color: #5C3015; font-weight: bold;">פעולות מהירות:</p>
        <a href="tel:${escapeHtml(p.customer.phone)}" style="display: inline-block; background: #5C3015; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; margin: 4px;">📞 התקשר ללקוח</a>
        <a href="${waLink}" style="display: inline-block; background: #25D366; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; margin: 4px;">💬 וואטסאפ</a>
      </div>

      <p style="margin-top: 24px; font-size: 12px; color: #999; text-align: center;">
        נשלח מאתר קפה גינץ · gintz.co.il
      </p>
    </div>
  `;
}

function buildCustomerEmailHtml(orderId: string, p: OrderPayload): string {
  const itemRows = buildItemRows(p.items);
  const shippingFee = p.shippingFee ?? 0;
  const grandTotal = p.grandTotal ?? p.totalPrice + shippingFee;

  const bankBlock =
    p.paymentMethod === "bank"
      ? `<div style="border: 2px solid #0e7490; border-radius: 10px; padding: 14px 16px; margin: 12px 0; background: #ecfeff;">
        <p style="margin: 0 0 6px; font-weight: bold; color: #3B1F0A;">סכום להעברה: ${grandTotal.toLocaleString("he-IL")} ש"ח</p>
        <p style="margin: 0; line-height: 1.8; color: #3B1F0A;">בנק הפועלים (12) · סניף 532 · חשבון 556666<br>על שם: <strong>אספגיל בע"מ</strong><br>בהערות ההעברה יש לציין את מספר ההזמנה <strong>${orderId}</strong>.<br><strong>לא נתחיל בייצור או במשלוח לפני קבלת התשלום.</strong></p>
      </div>`
      : "";

  const nextStepText =
    p.paymentMethod === "bank"
      ? "לתשלום בהעברה בנקאית — פרטי החשבון מופיעים למטה. לא נתחיל בייצור או במשלוח לפני קבלת התשלום."
      : p.paymentMethod === "online"
      ? "בעוד רגע תועבר/י לעמוד תשלום מאובטח כדי להשלים את הרכישה."
      : "ניצור איתך קשר בהקדם לאישור פרטי ההזמנה והתשלום.";

  return `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; background: #F5F0E8; padding: 24px; border-radius: 8px;">
      <h2 style="color: #3B1F0A; border-bottom: 2px solid #C8922A; padding-bottom: 8px; margin-top: 0;">
        ✅ תודה על ההזמנה שלך!
      </h2>
      <p style="color: #666; margin: 4px 0;">
        מספר הזמנה: <strong style="color: #3B1F0A;">${orderId}</strong>
      </p>
      <p style="color: #666; margin: 4px 0;">
        ${new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" })}
      </p>
      <p style="margin: 16px 0; color: #3B1F0A;">${nextStepText}</p>
      ${bankBlock}

      <h3 style="color: #5C3015; margin-top: 24px;">פריטי ההזמנה</h3>
      <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: #5C3015; color: #fff;">
            <th style="padding: 10px 8px; text-align: start;">מוצר</th>
            <th style="padding: 10px 8px; text-align: center;">כמות</th>
            <th style="padding: 10px 8px; text-align: end;">מחיר ליחידה</th>
            <th style="padding: 10px 8px; text-align: end;">סה"כ</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
        ${p.totalPrice > 0 ? `
        <tfoot>
          <tr style="background: #FAF6F0;">
            <td colspan="3" style="padding: 8px; text-align: end; color: #5C3015;">סכום ביניים:</td>
            <td style="padding: 8px; text-align: end; color: #3B1F0A;">${p.totalPrice.toLocaleString("he-IL")} ש"ח</td>
          </tr>
          <tr style="background: #FAF6F0;">
            <td colspan="3" style="padding: 8px; text-align: end; color: #5C3015;">משלוח:</td>
            <td style="padding: 8px; text-align: end; color: #3B1F0A;">${
              p.deliveryMethod === "pickup"
                ? "איסוף עצמי"
                : shippingFee > 0
                  ? `${shippingFee.toLocaleString("he-IL")} ש"ח`
                  : "חינם"
            }</td>
          </tr>
          <tr style="background: #C8922A; color: #fff;">
            <td colspan="3" style="padding: 12px 8px; text-align: end; font-weight: bold;">סה"כ לתשלום:</td>
            <td style="padding: 12px 8px; text-align: end; font-weight: bold; font-size: 16px;">
              ${grandTotal.toLocaleString("he-IL")} ש"ח
            </td>
          </tr>
        </tfoot>` : ""}
      </table>

      ${p.hasUnpricedItems ? `
      <p style="background: #FFF4D6; border-right: 4px solid #C8922A; padding: 12px; margin-top: 16px; color: #5C3015;">
        ⚠️ חלק מהפריטים בהזמנה הם לפי הצעת מחיר — ניצור איתך קשר לסגירת המחיר הסופי.
      </p>` : ""}

      <p style="margin-top: 16px; color: #3B1F0A;">
        ${p.deliveryMethod === "pickup"
          ? "האיסוף העצמי מתואם מראש בטלפון."
          : "המשלוח יגיע עד הבית עד 7 ימי עסקים."}
        חשבונית מס תישלח אליך בנפרד.
      </p>

      <div style="margin-top: 24px; padding: 16px; background: #fff; border-radius: 8px; text-align: center;">
        <p style="margin: 0 0 8px; color: #5C3015; font-weight: bold;">שאלות? נשמח לעזור:</p>
        <a href="tel:039600550" style="display: inline-block; background: #5C3015; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; margin: 4px;" dir="ltr">📞 03-9600550</a>
      </div>

      <p style="margin-top: 24px; font-size: 12px; color: #999; text-align: center;">
        קפה גינץ · gintz.co.il
      </p>
    </div>
  `;
}

function buildWhatsAppText(orderId: string, p: OrderPayload): string {
  const lines = [
    `🛒 *הזמנה חדשה - ${orderId}*`,
    ``,
    `👤 ${p.customer.name}`,
    `📞 ${p.customer.phone}`,
  ];
  if (p.customer.email) lines.push(`✉️ ${p.customer.email}`);
  if (p.customer.address || p.customer.city) {
    lines.push(`📍 ${[p.customer.address, p.customer.city].filter(Boolean).join(", ")}`);
  }
  if (p.paymentMethod === "bank") lines.push(`🏦 *העברה בנקאית — ממתין להעברה*`);
  lines.push(``, `*פריטים:*`);
  for (const i of p.items) {
    const lineTotal = i.priceNumeric !== undefined
      ? `${(i.priceNumeric * i.qty).toLocaleString("he-IL")} ש"ח`
      : "לפי הצעה";
    lines.push(`• ${i.name} × ${i.qty} — ${lineTotal}`);
  }
  const shippingFee = p.shippingFee ?? 0;
  const grandTotal = p.grandTotal ?? p.totalPrice + shippingFee;
  lines.push(
    ``,
    p.deliveryMethod === "pickup"
      ? `📦 איסוף עצמי בתיאום מראש`
      : `📦 משלוח${shippingFee > 0 ? ` — ${shippingFee.toLocaleString("he-IL")} ש"ח` : " — חינם"}`
  );
  if (p.totalPrice > 0) {
    lines.push(`*סה"כ לתשלום: ${grandTotal.toLocaleString("he-IL")} ש"ח*`);
  }
  if (p.hasUnpricedItems) {
    lines.push(``, `⚠️ יש פריטים ללא מחיר`);
  }
  if (p.customer.notes) {
    lines.push(``, `הערות: ${p.customer.notes}`);
  }
  return lines.join("\n");
}

/**
 * Optional WhatsApp notification via CallMeBot.
 * Requires both env vars to be set:
 *   - CALLMEBOT_PHONE: phone in international format without "+" (e.g., 972501234567)
 *   - CALLMEBOT_APIKEY: API key from CallMeBot (one-time setup)
 * Falls back silently if not configured.
 */
async function sendWhatsApp(text: string): Promise<void> {
  // Preferred: WhatsMCP (linked device). Needs WHATSMCP_KEY, WHATSMCP_ACCOUNT_ID, WHATSMCP_TO.
  const key = process.env.WHATSMCP_KEY;
  const account = process.env.WHATSMCP_ACCOUNT_ID;
  const to = process.env.WHATSMCP_TO;
  if (key && account && to) {
    try {
      await fetch("https://api.whatsmcp.com/mcp", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: "wa_send_message", arguments: { account_id: account, to, text } },
        }),
      });
      return;
    } catch (err) {
      console.error("WhatsMCP send failed:", err);
    }
  }
  await sendWhatsAppViaCallMeBot(text);
}

async function sendWhatsAppViaCallMeBot(text: string): Promise<void> {
  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apikey) return;

  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(text)}&apikey=${apikey}`;
  try {
    await fetch(url, { method: "GET" });
  } catch (err) {
    console.error("CallMeBot WhatsApp send failed:", err);
  }
}

export async function POST(req: NextRequest) {
  let body: OrderPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  // Honeypot — a real visitor never sees or fills this field, so a
  // non-empty value means a bot is posting straight to this API (the
  // client-side check in checkout/page.tsx only stops bots that go
  // through the form itself). Return a normal-looking success so it
  // doesn't notice and keep retrying, but never send the order email.
  if (body?.customer?.botcheck?.trim()) {
    return NextResponse.json({ ok: true, orderId: `ORD-${Date.now()}` });
  }

  if (!body?.customer?.name || !body?.customer?.phone) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }
  // Israeli phone numbers: 9-10 digits starting with 0 (mobile 05X, or a
  // landline area code) — also accepts a +972 international prefix. Catches
  // bot spam posting non-Israeli-looking numbers directly to this endpoint.
  let phoneDigits = body.customer.phone.replace(/\D/g, "");
  if (phoneDigits.startsWith("972")) phoneDigits = "0" + phoneDigits.slice(3);
  if (!/^0\d{8,9}$/.test(phoneDigits)) {
    return NextResponse.json(
      { ok: false, error: "invalid phone", message: "מספר טלפון לא תקין. אנא הזינו מספר טלפון ישראלי תקני." },
      { status: 400 }
    );
  }
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ ok: false, error: "empty cart" }, { status: 400 });
  }
  if (body.items.some((item) => !Number.isInteger(item.qty) || item.qty <= 0)) {
    return NextResponse.json({ ok: false, error: "invalid quantity" }, { status: 400 });
  }

  // Re-price from the catalog wherever possible — the cart's priceNumeric is
  // only a client-side snapshot (stale cache, or an edited request), and this
  // email is what Ronen actually acts on to fulfill/charge the order. An
  // unresolved id/category is never trusted with the client's number: it's
  // either a genuinely quote-based item by design (e.g. cups) or a stale/
  // removed catalog id — either way it's marked unpriced so it flows into
  // the existing "needs a quote" path instead of carrying a possibly-stale
  // or tampered price into the total and the email/WhatsApp message.
  body.items = body.items.map((item) => {
    const catalogPrice = getCatalogPrice(item.category, item.id);
    return { ...item, priceNumeric: catalogPrice };
  });
  body.hasUnpricedItems = body.items.some((i) => i.priceNumeric === undefined);
  body.totalPrice = body.items.reduce(
    (sum, i) => sum + (i.priceNumeric ? i.priceNumeric * i.qty : 0),
    0
  );
  // Recomputed from the re-priced total server-side rather than trusting
  // body.shippingFee, which is just a client-computed number that travels
  // as plain JSON (e.g. a request could send shippingFee: 0 or a negative
  // value on a sub-threshold order).
  body.shippingFee = computeShippingFee(body.deliveryMethod, body.totalPrice);
  body.grandTotal = body.totalPrice + body.shippingFee;
  // Bank transfer only applies to a fully priced order.
  if (body.paymentMethod === "bank" && (body.hasUnpricedItems || body.totalPrice <= 0)) {
    body.paymentMethod = "phone";
  }

  const orderId = generateOrderId();
  const html = buildEmailHtml(orderId, body);
  const waText = buildWhatsAppText(orderId, body);
  const subject = `🛒 הזמנה חדשה ${orderId} — ${body.customer.name} [${shortSource(body.attribution ?? (body.gclid ? { last: { gclid: body.gclid } } : undefined))}]`;

  // Primary recipient — sent from the verified aspagil.com domain (the only
  // domain verified in this Resend account). Must succeed for the order to
  // be considered submitted.
  let resend: Resend;
  try {
    resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "קפה גינץ <noreply@aspagil.com>",
      to: "salesaspagil@gmail.com",
      replyTo: body.customer.email || undefined,
      subject,
      html,
    });
    if (error) {
      console.error("Primary email send failed:", error);
      return NextResponse.json(
        { ok: false, error: "email failed", detail: error.message },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Primary email exception:", err);
    return NextResponse.json(
      { ok: false, error: "email exception" },
      { status: 500 }
    );
  }

  // Customer-facing confirmation — also sent from the verified aspagil.com
  // domain (gintz.co.il is not verified in this Resend account, so it can't
  // be used as a "from" address yet). Best-effort: the order is already
  // submitted via the primary email above, so a failure here shouldn't fail
  // the request — just log it.
  if (body.customer.email) {
    try {
      const { error } = await resend.emails.send({
        from: "קפה גינץ <orders@aspagil.com>",
        to: body.customer.email,
        replyTo: "ronen@aspagil.com",
        subject: `✅ ההזמנה שלך התקבלה ${orderId} — קפה גינץ`,
        html: buildCustomerEmailHtml(orderId, body),
      });
      if (error) console.error("Customer email send failed:", error);
    } catch (err) {
      console.error("Customer email exception:", err);
    }
  }

  // Awaited (not fire-and-forget) — on a serverless runtime the function can
  // be frozen/torn down as soon as the response below is returned, which can
  // cut this request off mid-flight before it ever reaches CallMeBot.
  await sendWhatsApp(waText).catch((err) => console.error(err));

  return NextResponse.json({ ok: true, orderId });
}
