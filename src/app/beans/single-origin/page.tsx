import type { Metadata } from "next";
import BeanCategoryPage from "@/components/BeanCategoryPage";
import { coffeeBeans } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/beans/single-origin" },
  title: "קפה חד-זני טרי — פולי קפה ממוצא יחיד | קפה גינץ",
  description: "קפה חד-זני טרי מבית הקלייה גינץ: פולי קפה ממוצא יחיד מברזיל, קולומביה, אתיופיה וקוסטה ריקה. קלייה עצמית, משלוח עד הבית ולעסק.",
  openGraph: {
    url: "https://www.gintz.co.il/beans/single-origin",
    title: "קפה חד-זני טרי — פולי קפה ממוצא יחיד | קפה גינץ",
    description: "קפה חד-זני טרי מבית הקלייה גינץ: פולי קפה ממוצא יחיד מברזיל, קולומביה, אתיופיה וקוסטה ריקה. קלייה עצמית, משלוח עד הבית ולעסק.",
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Page() {
  const beans = coffeeBeans.filter((b) => (b.origin ?? "").trim() !== "");
  return (
    <BeanCategoryPage
      slug="single-origin"
      h1="קפה חד-זני — פולי קפה ממוצא יחיד"
      intro="פולים מארץ אחת בלבד, קלויים טרי אצלנו בבני ברק ונשלחים עד הבית או לעסק."
      beans={beans}
      sections={[
        { title: "מה זה קפה חד-זני?", body: "קפה חד-זני הוא קפה שכל הפולים בו מגיעים ממוצא אחד, מדינה או אזור. כך אפשר להרגיש את האופי של המקום: פירותי יותר, חמצמץ יותר או אגוזי יותר, בהתאם לארץ המוצא ולקלייה." },
        { title: "איך בוחרים קפה חד-זני?", body: "מי שמעדיף טעם עגול ומאוזן יתאים לו קפה מברזיל או מקולומביה. מי שאוהב קפה בהיר ופירותי יותר יכול לנסות את אתיופיה או את קוסטה ריקה. אם אתם מתלבטים, אפשר להתחיל באריזה של 250 גרם." },
      ]}
    />
  );
}
