import type { Metadata } from "next";
import BeanCategoryPage from "@/components/BeanCategoryPage";
import { coffeeBeans } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/beans/blends" },
  title: "תערובות קפה טרי — פולי קפה מבית קלייה | קפה גינץ",
  description: "תערובות פולי קפה מבית הקלייה גינץ: תערובות לבית, למשרד ולעסק בקלייה בינונית וכהה, קלויות טרי ונשלחות עד הבית. החל מ-120 ש\"ח לק\"ג.",
  openGraph: {
    url: "https://www.gintz.co.il/beans/blends",
    title: "תערובות קפה טרי — פולי קפה מבית קלייה | קפה גינץ",
    description: "תערובות פולי קפה מבית הקלייה גינץ: תערובות לבית, למשרד ולעסק בקלייה בינונית וכהה, קלויות טרי ונשלחות עד הבית. החל מ-120 ש\"ח לק\"ג.",
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Page() {
  const beans = coffeeBeans.filter((b) => (b.origin ?? "").trim() === "");
  return (
    <BeanCategoryPage
      slug="blends"
      h1="תערובות קפה — פולי קפה טריים לבית ולעסק"
      intro="תערובות שנבנו לטעם מאוזן ויציב, קלויות טרי בבית הקלייה גינץ ונשלחות עד הבית או לעסק."
      beans={beans}
      sections={[
        { title: "למה תערובת?", body: "תערובת משלבת כמה סוגי פולים כדי להגיע לטעם יציב ומאוזן מקלייה לקלייה. זו הבחירה הנפוצה לבית ולמשרד, כי הטעם אחיד והיא מתאימה גם למכונות אוטומטיות." },
        { title: "תערובות לעסקים", body: "משרדים ועסקים צורכים הרבה קפה, ולכן חשובה אספקה סדירה וטעם קבוע. אפשר להזמין כמויות גדולות בקלייה עצמית, ואם אין לכם מכונה, אנחנו מציעים גם פתרונות קפה לעסקים עם מכונה בהשאלה." },
      ]}
    />
  );
}
