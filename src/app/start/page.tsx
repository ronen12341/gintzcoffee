import type { Metadata } from "next";
import StartFlow from "./StartFlow";

export const metadata: Metadata = {
  alternates: { canonical: "/start" },
  title: { absolute: "קפה גינץ | כמה שאלות קצרות" },
  description: "קפה למשרד או לבית? עונים על שאלה אחת ומקבלים את המשך הדרך.",
  robots: { index: false, follow: false },
};

export default function StartPage() {
  return <StartFlow />;
}
