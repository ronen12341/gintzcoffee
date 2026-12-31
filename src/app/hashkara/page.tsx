import type { Metadata } from "next";
import RentalForm from "./RentalForm";

// Hidden page: reachable only by direct link. Not in the sitemap or menus,
// and noindex so search engines leave it out.
export const metadata: Metadata = {
  title: "השכרת מכונת קפה לאירוע",
  description: "השכרת מכונת קפה אוטומטית מפולים לאירוע, עם טופס הזמנה ותשלום מראש.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

export default function RentalPage() {
  return <RentalForm />;
}
