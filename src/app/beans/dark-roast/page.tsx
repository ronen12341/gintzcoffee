import type { Metadata } from "next";
import BeanCategoryPage from "@/components/BeanCategoryPage";
import { coffeeBeans } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/beans/dark-roast" },
  title: "פולי קפה בקלייה כהה — קלייה כהה טרייה | קפה גינץ",
  description: "פולי קפה בקלייה כהה מבית הקלייה גינץ: טעם עמוק וחזק, מתאים לאספרסו ולקפה עם חלב. קלייה עצמית ומשלוח עד הבית ולעסק.",
  openGraph: {
    url: "https://www.gintz.co.il/beans/dark-roast",
    title: "פולי קפה בקלייה כהה — קלייה כהה טרייה | קפה גינץ",
    description: "פולי קפה בקלייה כהה מבית הקלייה גינץ: טעם עמוק וחזק, מתאים לאספרסו ולקפה עם חלב. קלייה עצמית ומשלוח עד הבית ולעסק.",
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

export default function Page() {
  const beans = coffeeBeans.filter((b) => b.roast.includes("כהה"));
  return (
    <BeanCategoryPage
      slug="dark-roast"
      h1="פולי קפה בקלייה כהה"
      intro="קפה עמוק וחזק לאספרסו ולקפה עם חלב, קלוי טרי בבית הקלייה גינץ."
      beans={beans}
      sections={[
        { title: "מה מיוחד בקלייה כהה?", body: "בקלייה כהה הפולים קלויים זמן ארוך יותר, והתוצאה טעם עמוק, מריר-מתוק ופחות חמצמץ. הקלייה הזו אהובה במיוחד בקפה אספרסו ובשתייה עם חלב." },
        { title: "איך מכינים קפה מקלייה כהה?", body: "קלייה כהה מתאימה למכונות אספרסו ולמכונות אוטומטיות. כדאי לטחון את הפולים טרי לפני ההכנה." },
      ]}
    />
  );
}
