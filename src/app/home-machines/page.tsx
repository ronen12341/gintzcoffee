import type { Metadata } from "next";
import HomeMachines from "@/components/HomeMachines";

export const metadata: Metadata = {
  alternates: { canonical: "/home-machines" },
  title: { absolute: "מכונות קפה לבית | קפה גינץ" },
  description: "מבחר קצר של מכונות קפה אוטומטיות שמתאימות לבית, עם מחירים.",
};

export default function HomeMachinesPage() {
  return <HomeMachines />;
}
