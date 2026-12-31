import { NextRequest, NextResponse } from "next/server";
import {
  tokenMatches,
  findChargesByOrderId,
  loadChargeDetails,
  buildPaymentEmail,
  sendPaymentEmail,
} from "@/lib/payment-details";

/**
 * "Payment received" notification.
 *
 * Called after a customer pays on Sumit's hosted page:
 *   1. by Sumit itself (IPNURL set in /api/sumit-payment), and
 *   2. by /order/success when the customer lands back on the site.
 * Both carry ?oid=<order id>&t=<token> — an HMAC of the order id, so the
 * endpoint can't be used to probe arbitrary orders.
 *
 * It looks the charge up in Sumit (read-only) and emails the business the
 * full payment details (Apple Pay / Google Pay, card brand and issuer,
 * cardholder ID, expiry, 3DS, fraud signals). One email per charge (Resend
 * idempotency key); nothing is sent when no valid charge exists.
 */

export const dynamic = "force-dynamic";

const BUSINESS_EMAIL = "salesaspagil@gmail.com";
const RESEND_FROM = "קפה גינץ <noreply@aspagil.com>";
const SITE_LABEL = "קפה גינץ";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function handle(req: NextRequest) {
  const apiKey = process.env.SUMIT_API_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const creds = {
    CompanyID: Number(process.env.SUMIT_COMPANY_ID || "1947861983"),
    APIKey: apiKey,
  };

  const orderId = (req.nextUrl.searchParams.get("oid") || "").trim();
  const token = (req.nextUrl.searchParams.get("t") || "").trim();

  if (!apiKey || !resendKey) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }
  if (!/^(?:ORD|RNT)-\d{8}-\d{3,6}$/.test(orderId) || !tokenMatches(orderId, token, apiKey)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  try {
    // Sumit may call the IPN a moment before the charge is listed.
    let charges: Array<{ ID: number }> = [];
    for (let attempt = 0; attempt < 2; attempt++) {
      charges = await findChargesByOrderId(orderId, creds);
      if (charges.length) break;
      if (attempt < 1) await sleep(4000);
    }
    if (!charges.length) {
      return NextResponse.json({ ok: true, sent: 0, reason: "no_valid_charge" });
    }

    let sent = 0;
    for (const payment of charges) {
      const details = await loadChargeDetails(payment, creds);
      const { subject, html } = buildPaymentEmail(details, SITE_LABEL);
      const result = await sendPaymentEmail({
        resendKey,
        from: RESEND_FROM,
        to: [BUSINESS_EMAIL],
        subject,
        html,
        chargeId: payment.ID,
      });
      if (result.ok) sent++;
      else console.error("payment-notify email failed:", result.error);
    }
    return NextResponse.json({ ok: true, sent });
  } catch (err) {
    console.error("payment-notify error:", err);
    return NextResponse.json({ ok: false, error: "lookup_failed" });
  }
}

export async function GET(req: NextRequest) {
  return handle(req);
}

export async function POST(req: NextRequest) {
  return handle(req);
}
