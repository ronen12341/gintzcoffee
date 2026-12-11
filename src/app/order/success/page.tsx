import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { CheckCircle2, Phone } from "lucide-react";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "ההזמנה התקבלה",
  description: "תודה על ההזמנה. נחזור אליכם בקרוב.",
};

export default function OrderSuccessPage({
  searchParams,
}: {
  searchParams: { paid?: string; amount?: string; oid?: string; bank?: string; pt?: string };
}) {
  const paid = searchParams.paid === "1";
  const bank = searchParams.bank === "1";
  const amount = Number(searchParams.amount);
  const hasAmount = Number.isFinite(amount) && amount > 0;
  // Only a Sumit-confirmed payment (paid=1) is an actual conversion — a
  // phone-payment or quote-only order reaches this page too (no online
  // charge happened yet), and used to fire this same "Purchase" event,
  // corrupting the revenue Meta/Google Ads bidding is optimized against.
  // Conversions now fire at checkout the moment the order is placed
  // (trackOrderPlaced), so this page no longer fires them.
  const shouldTrackPurchase = false;
  const pixelParams = { value: amount, currency: "ILS" };
  // GA4 purchase params — mark it up so it can be imported into Google Ads as a
  // conversion (previously this page fired ONLY the Meta Pixel, so Google Ads
  // never counted a completed order).
  const gaPurchaseParams = { currency: "ILS", value: amount };
  // Dedupe key so a back-button/refresh landing on this exact success URL
  // doesn't re-fire the same Purchase event a second time.
  const orderKey = searchParams.oid || (hasAmount ? `amount-${amount}` : "");
  const dedupeGuard = orderKey
    ? `var k = 'purchase-tracked-' + ${JSON.stringify(orderKey)}; if (sessionStorage.getItem(k)) { return; } sessionStorage.setItem(k, '1');`
    : "";

  return (
    <section className="py-20 bg-cream min-h-[60vh]">
      {/* Fallback trigger for the business "payment received" email (the
          main trigger is Sumit's server-to-server IPN). Safe to fire more
          than once: one email per charge, none if no charge exists. */}
      {paid && searchParams.oid && searchParams.pt && (
        <Script id="payment-notify" strategy="afterInteractive">
          {`fetch(${JSON.stringify(
            `/api/payment-notify?oid=${encodeURIComponent(searchParams.oid)}&t=${encodeURIComponent(searchParams.pt)}`
          )}, { keepalive: true }).catch(function(){});`}
        </Script>
      )}
      {shouldTrackPurchase && (
        <>
          {/* Meta Pixel — Purchase event (order completed) */}
          <Script id="meta-purchase" strategy="afterInteractive">
            {`(function(){ ${dedupeGuard} if (typeof fbq === 'function') { fbq('track', 'Purchase', ${JSON.stringify(pixelParams)}); } })();`}
          </Script>
          {/* GA4 / Google Ads — purchase event (order completed) */}
          <Script id="ga-purchase" strategy="afterInteractive">
            {`(function(){ ${dedupeGuard} if (typeof gtag === 'function') { gtag('event', 'purchase', ${JSON.stringify(gaPurchaseParams)}); } })();`}
          </Script>
        </>
      )}
      <div className="max-w-2xl mx-auto px-4 text-center">
        <CheckCircle2
          className="w-20 h-20 text-green-600 mx-auto mb-6"
          aria-hidden="true"
        />
        <h1 className="text-4xl font-bold text-brown mb-3">תודה רבה!</h1>
        <p className="text-xl text-brown/75 mb-8">
          {paid ? "התשלום התקבל וההזמנה שלך אושרה" : bank ? "ההזמנה התקבלה. לא נתחיל בייצור או במשלוח לפני קבלת התשלום." : "ההזמנה שלך התקבלה בהצלחה"}
        </p>

        {bank && hasAmount && (
          <div className="bg-cyan-50 border-2 border-cyan-700 rounded-2xl p-5 text-start mb-6">
            <p className="text-sm text-brown/70">סכום להעברה</p>
            <p className="text-3xl font-extrabold text-cyan-800 mb-3">
              {amount.toLocaleString("he-IL")} ש&quot;ח
            </p>
            <dl className="text-brown">
              {[
                ["בנק", "הפועלים (12)"],
                ["סניף", "532"],
                ["חשבון", "556666"],
                ["על שם", "אספגיל בע\"מ"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-2 border-b border-cyan-200">
                  <dt className="text-brown/60">{k}</dt>
                  <dd className="font-semibold whitespace-nowrap">{v}</dd>
                </div>
              ))}
            </dl>
            {searchParams.oid && (
              <div className="pt-3">
                <p className="text-sm text-brown/60">מספר הזמנה — לכתוב בהערות ההעברה</p>
                <p className="font-extrabold text-lg" dir="ltr" style={{ textAlign: "right" }}>
                  {searchParams.oid}
                </p>
              </div>
            )}
          </div>
        )}

        {!bank && (
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 text-start space-y-4 mb-8">
          <h2 className="text-xl font-bold text-brown mb-2">מה הלאה?</h2>
          {paid ? (
            <ol className="space-y-3 text-brown/80">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  1
                </span>
                <div>
                  <p className="font-semibold text-brown">התשלום התקבל בהצלחה</p>
                  <p className="text-sm text-brown/65">
                    חשבונית מס תישלח אליך במייל.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  2
                </span>
                <div>
                  <p className="font-semibold text-brown">אנחנו מכינים את ההזמנה</p>
                  <p className="text-sm text-brown/65">
                    צוות המכירות שלנו רואה אותה עכשיו.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  3
                </span>
                <div>
                  <p className="font-semibold text-brown">משלוח או איסוף</p>
                  <p className="text-sm text-brown/65">
                    משלוח עד הדלת עד 7 ימי עסקים, או תיאום טלפוני לאיסוף עצמי.
                  </p>
                </div>
              </li>
            </ol>
          ) : (
            <ol className="space-y-3 text-brown/80">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  1
                </span>
                <div>
                  <p className="font-semibold text-brown">קיבלנו את ההזמנה</p>
                  <p className="text-sm text-brown/65">
                    צוות המכירות שלנו רואה אותה עכשיו.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  2
                </span>
                <div>
                  <p className="font-semibold text-brown">נחזור אליך תוך יום עסקים</p>
                  <p className="text-sm text-brown/65">
                    לאישור פרטי ההזמנה, אספקה ומחירים סופיים.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  3
                </span>
                <div>
                  <p className="font-semibold text-brown">נשלח לך קישור לתשלום מאובטח</p>
                  <p className="text-sm text-brown/65">
                    לאחר אישור פרטי ההזמנה.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold text-white font-bold text-sm flex items-center justify-center">
                  4
                </span>
                <div>
                  <p className="font-semibold text-brown">משלוח עד הדלת</p>
                  <p className="text-sm text-brown/65">
                    אספקה עד 7 ימי עסקים.
                  </p>
                </div>
              </li>
            </ol>
          )}
        </div>
        )}

        <div className="bg-gradient-to-b from-cream to-cream-dark text-brown rounded-3xl p-6 shadow-sm ring-1 ring-brown/[0.06] mb-6">
          <p className="text-sm text-brown/70 mb-2">צריך לדבר איתנו עכשיו?</p>
          <a
            href="tel:039600550"
            className="inline-flex items-center gap-2 text-2xl font-bold text-gold-dark hover:text-gold"
            dir="ltr"
          >
            <Phone className="w-6 h-6" aria-hidden="true" />
            03-9600550
          </a>
        </div>

        <Link href="/" className="btn btn-soft-secondary">
          חזרה לעמוד הבית
        </Link>
      </div>
    </section>
  );
}
