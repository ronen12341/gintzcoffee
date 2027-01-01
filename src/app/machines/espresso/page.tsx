import type { Metadata } from "next";
import Link from "next/link";
import MachineBrandPage, { minPrice, nis, priceRange } from "@/components/MachineBrandPage";
import { coffeeMachines } from "@/data/products";

const machines = coffeeMachines
  .filter((m) => m.machineType === "manual" && !/מטחנת/.test(m.name))
  .sort((a, b) => (a.priceNumeric ?? Infinity) - (b.priceNumeric ?? Infinity));
const { min, max } = priceRange(machines);
const dedica = minPrice(machines, /Dedica Duo/i);
const specialista = minPrice(machines, /La Specialista/i);
const lelitGrinder = minPrice(machines, /PL042/i);
const domus = minPrice(machines, /Domus Bar/i);
const maraX = minPrice(machines, /Mara/i);
const profitec = minPrice(machines, /Profitec/i);
const micra = minPrice(machines, /Linea Micra/i);
const from = (n?: number) => (n ? ` (מ-${nis(n)})` : "");

const intro =
  `מכונת אספרסו ידנית מתאימה למי שרוצה לשלוט בטעם: ממלאים ידית בקפה טחון, דוחסים ומקציפים חלב לבד. ` +
  `המחירים אצלנו מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}, עם משלוח חינם עד הבית. ` +
  `לא בטוחים איזו מכונה מתאימה לכם? אנחנו עונים בעצמנו בטלפון, ופולים טריים לאספרסו קולים בבית הקלייה שלנו בבני ברק.`;

const description =
  `מכונת אספרסו ידנית לבית מ-${nis(min.priceNumeric as number)}: דלונגי, גאג'יה, Lelit, לה מרזוקו ועוד. ` +
  `משלוח חינם, תשלומים, עזרה אישית בבחירה ופולים טריים מבית הקלייה שלנו.`;

const title = "מכונת אספרסו ידנית — כל הדגמים והמחירים";

export const metadata: Metadata = {
  alternates: { canonical: "/machines/espresso" },
  title,
  description,
  openGraph: {
    url: "https://www.gintz.co.il/machines/espresso",
    title: `${title} | קפה גינץ`,
    description,
    type: "website", siteName: "קפה גינץ", locale: "he_IL",
    images: [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
  },
};

const guide = {
  heading: "איך בוחרים מכונת אספרסו?",
  items: [
    { name: "ידנית או אוטומטית?", text: "במכונה ידנית אתם ממלאים את הידית, דוחסים ומקציפים חלב בעצמכם. רוצים קפה בלחיצת כפתור, שהמכונה טוחנת ומכינה לבד? בשביל זה יש מכונות קפה טוחנות ואוטומטיות." },
    { name: "מתחילים, או מטבח קטן", text: `דלונגי דדיקה${from(dedica)}: מכונה צרה ופשוטה ברוחב 14.9 ס"מ, שעובדת עם קפה טחון.` },
    { name: "רוצים מטחנה בתוך המכונה", text: `דלונגי לה ספציאליסטה${from(specialista)}, לה פבוני Domus Bar${from(domus)} או Lelit PL042EMI${from(lelitGrinder)}. לא צריך לקנות מטחנה בנפרד.` },
    { name: "חובבי אספרסו רציניים", text: `Lelit MaraX${from(maraX)} או פרופיטק PRO 400${from(profitec)}. לשתיהן צריך מטחנה טובה בנפרד.` },
    { name: "רמה של בית קפה, בבית", text: `לה מרזוקו Linea Micra${from(micra)}: דוד כפול ואותה טכנולוגיה של מכונות בתי הקפה.` },
  ],
};

const benefits = [
  { title: "משלוח חינם", text: "לכל מכונה, עד הבית, בכל הארץ. עד 7 ימי עסקים" },
  { title: "תשלומים", text: 'עד 3 מ-1,500 ש"ח, עד 6 מעל 5,000 ש"ח' },
  { title: "עזרה אישית בבחירה", text: "בטלפון 03-9600550, בימים א' עד ה', 9 עד 16" },
  { title: "פולים טריים לאספרסו", text: "אנחנו קולים בעצמנו, בבית הקלייה בבני ברק" },
];

const beans = (
  <section className="py-12 bg-cream" aria-labelledby="beans-heading">
    <div className="max-w-3xl mx-auto px-4">
      <h2 id="beans-heading" className="text-2xl md:text-3xl font-bold text-brown mb-4">אספרסו טוב מתחיל בפולים טריים</h2>
      <p className="text-brown/75 leading-relaxed mb-4">
        גם מכונת האספרסו הכי טובה לא תציל פולים שעמדו חודשים על המדף. אנחנו בית קלייה, וקולים את הפולים שלנו בעצמנו
        בבני ברק. כוס אספרסו צריכה כ-8 גרם פולים, כך שבתערובת שלנו ב-120 ש&quot;ח לק&quot;ג כוס יוצאת בערך שקל.
      </p>
      <Link href="/beans" className="inline-block rounded-full bg-brown px-6 py-3 font-bold text-cream">
        לפולי הקפה שלנו
      </Link>
    </div>
  </section>
);

const faq = [
  { q: "כמה עולה מכונת אספרסו ידנית?", a: `בקפה גינץ מכונת אספרסו ידנית חדשה עולה מ-${nis(min.priceNumeric as number)} ועד ${nis(max.priceNumeric as number)}.` },
  { q: "מה ההבדל בין מכונת אספרסו ידנית לחצי אוטומטית?", a: "בדרך כלל מתכוונים לאותו סוג מכונה: משאבה חשמלית מעבירה את המים בלחץ, ואתם ממלאים את הידית, דוחסים ומקציפים. במכונה אוטומטית מלאה גם הטחינה והדחיסה נעשות לבד." },
  { q: "כמה בר צריך במכונת אספרסו?", a: "אספרסו נחלט בלחץ של כ-9 בר. כשכתוב על מכונה ביתית 15 או 20 בר, זה הלחץ המרבי של המשאבה, ולא הלחץ שבו הקפה נחלט. לכן מספר הבר לבדו לא אומר איזו מכונה טובה יותר." },
  { q: "צריך מטחנה למכונת אספרסו?", a: "אם במכונה אין מטחנה מובנית, אפשר להשתמש בקפה טחון לאספרסו. לטעם הכי טרי עדיף מטחנה וטחינה ממש לפני ההכנה." },
  { q: "איזה פולים מתאימים למכונת אספרסו?", a: "פולים טריים, שנקלו לא מזמן. אנחנו קולים בעצמנו בבני ברק, ואפשר להזמין אצלנו פולים שלמים, או קפה טחון בשקית של 250 גרם, יחד עם המכונה או בנפרד." },
  { q: "כמה עולה המשלוח ותוך כמה זמן המכונה מגיעה?", a: "המשלוח חינם לכל מכונת קפה, לכל הארץ. זמן האספקה הוא עד 7 ימי עסקים. אפשר גם לאסוף בעצמכם מבני ברק, בתיאום מראש." },
  { q: "אפשר לשלם על מכונת אספרסו בתשלומים?", a: 'כן. בהזמנה מ-1,500 ש"ח אפשר לשלם בכרטיס אשראי עד 3 תשלומים, ומעל 5,000 ש"ח עד 6 תשלומים.' },
];

export default function Page() {
  return (
    <MachineBrandPage
      slug="espresso"
      h1="מכונות אספרסו ידניות"
      intro={intro}
      machines={machines}
      siblings={[
        { href: "/machines/automatic", label: "מכונות קפה טוחנות ואוטומטיות" },
        { href: "/machines/delonghi", label: "מכונות קפה דלונגי" },
        { href: "/machines/jura", label: "מכונות קפה JURA (יורה)" },
      ]}
      guide={guide}
      guideFirst
      benefits={benefits}
      extra={beans}
      faq={faq}
    />
  );
}
