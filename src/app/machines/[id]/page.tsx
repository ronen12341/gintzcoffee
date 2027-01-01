import { formatPrice } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronLeft, Check } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import MachineGallery from "@/components/MachineGallery";
import PromoBanner from "@/components/PromoBanner";
import { MachineColorProvider, ColorGallery, ColorBuy } from "@/components/MachineColors";
import { coffeeMachines, allCoffeeMachines } from "@/data/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

type Block =
  | { kind: "p"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: string[] };

/** Turn a plain-text description into display blocks. Lines starting with "•"
 *  are grouped into one compact list; short lines without sentence
 *  punctuation (e.g. "מאפיינים עיקריים") become subheadings. */
function toBlocks(text: string): Block[] {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const blocks: Block[] = [];
  for (const line of lines) {
    if (line.startsWith("•")) {
      const item = line.replace(/^•\s*/, "");
      if (!item) continue;
      const last = blocks[blocks.length - 1];
      if (last?.kind === "list") last.items.push(item);
      else blocks.push({ kind: "list", items: [item] });
    } else if (line.length <= 45 && !/[.!?,:;]$/.test(line) && lines.length > 3) {
      blocks.push({ kind: "heading", text: line });
    } else {
      blocks.push({ kind: "p", text: line });
    }
  }
  return blocks;
}

export async function generateStaticParams() {
  return coffeeMachines.map((m) => ({ id: m.id }));
}

// Keep <title> (plus the " | גינץ" suffix) within ~60 chars.
function fitTitle(...parts: string[]): string {
  const MAX = 53;
  for (const p of parts) if (p.length <= MAX) return p;
  const last = parts[parts.length - 1];
  const cut = last.slice(0, MAX);
  return cut.slice(0, cut.lastIndexOf(" ") > 20 ? cut.lastIndexOf(" ") : MAX).replace(/[\s–—-]+$/, "");
}

// Meta descriptions shorter than ~110 chars are flagged; pad with a real, factual tail.
function fitDescription(text: string, tail: string): string {
  const t = text.trim();
  return (t.length >= 110 ? t : `${t} ${tail}`).slice(0, 160);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const machine = coffeeMachines.find((m) => m.id === id);
  if (!machine) return { title: "מכונה לא נמצאה" };
  return {
    title: machine.price
      ? fitTitle(`${machine.name} — ${machine.price.replace(/ש"ח/, "ש״ח")}`, machine.name)
      : fitTitle(machine.name),
    description: fitDescription(machine.description, "מכונת קפה לעסק ולמשרד, במשלוח עד הבית. קפה גינץ, בני ברק."),
    alternates: { canonical: `/machines/${machine.id}` },
    openGraph: {
      title: machine.name,
      description: machine.description.slice(0, 160),
      url: `https://www.gintz.co.il/machines/${machine.id}`,
      images: machine.image ? [machine.image] : [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
   type: "website", siteName: "קפה גינץ", locale: "he_IL",
  },
  };
}

export default async function MachineDetailPage({ params }: PageProps) {
  const { id } = await params;
  const machine = coffeeMachines.find((m) => m.id === id);
  if (!machine) {
    // Old/wrong-case URL of a live product (e.g. /machines/machine-MaraX) -> 308
    // to the canonical lowercase slug. Done here, not in next.config.mjs,
    // because Next.js redirect sources match case-insensitively and would loop.
    const key = decodeURIComponent(id).toLowerCase();
    const live = coffeeMachines.find((x) => x.id.toLowerCase() === key);
    if (live) permanentRedirect(`/machines/${live.id}`);
    // Product taken off the site (hidden in admin) -> 308 to the listing page
    // instead of a 404, so Google drops the old URL cleanly.
    if (allCoffeeMachines.some((x) => x.id.toLowerCase() === key)) permanentRedirect("/machines");
    notFound();
  }

  // Combine main image with extras for the gallery
  const galleryImages = [
    ...(machine.image ? [machine.image] : []),
    ...(machine.images ?? []),
  ];

  const hasColors = !!machine.colors?.some((c) => !c.hidden);
  const ColorWrap = ({ colors, children }: { colors?: typeof machine.colors; children: React.ReactNode }) =>
    hasColors && colors ? <MachineColorProvider colors={colors}>{children}</MachineColorProvider> : <>{children}</>;

  const blocks = toBlocks(machine.longDescription ?? machine.description);

  // --- Structured data (Product + BreadcrumbList) for rich results ---
  const site = "https://www.gintz.co.il";
  // Same fix as beans/[id]/page.tsx: a site-relative image path (most of
  // this catalog's images) was silently dropped instead of resolved to an
  // absolute URL, so the Product schema shipped with no "image" at all.
  const productImage = machine.image
    ? machine.image.startsWith("http")
      ? machine.image
      : `${site}${machine.image}`
    : undefined;
  // Brand is Google's fallback "global identifier" when no GTIN exists.
  // Matched on Latin AND Hebrew spellings — e.g. "יורה ENA 8" carries no
  // Latin "JURA", so the old regex shipped it (and every WMF / Gaggia /
  // Philips / De'Longhi / La Pavoni / Pascale page) with no brand at all.
  const BRANDS: [RegExp, string][] = [
    [/jura|יורה/i, "JURA"],
    [/melitta|מליטה/i, "Melitta"],
    [/lelit|ללית/i, "LeLit"],
    [/profitec|פרופיטק/i, "Profitec"],
    [/wmf/i, "WMF"],
    [/philips|פיליפס/i, "Philips"],
    [/gaggia|גאג/i, "Gaggia"],
    [/de'?\s?longhi|דלונגי/i, "De'Longhi"],
    [/la\s?pavoni|לה פבוני/i, "La Pavoni"],
    [/pascale|פסקל/i, "Pascale"],
    [/bezzera|בזרה/i, "Bezzera"],
    [/nivona|ניבונה/i, "Nivona"],
    [/marzocco|מרזוקו/i, "La Marzocco"],
    [/expobar|אקספובר/i, "Expobar"],
  ];
  const brandName = BRANDS.find(([re]) => re.test(machine.name))?.[1];
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: machine.name,
    description: (machine.longDescription ?? machine.description).slice(0, 500),
    category: "Home & Garden > Kitchen & Dining > Kitchen Appliances > Coffee Makers & Espresso Machines",
    ...(productImage ? { image: productImage } : {}),
    ...(brandName ? { brand: { "@type": "Brand", name: brandName } } : {}),
    sku: machine.id,
    ...(machine.priceNumeric
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "ILS",
            price: machine.priceNumeric,
            availability: "https://schema.org/InStock",
            url: `${site}/machines/${machine.id}`,
            // Real site policy (src/app/checkout/page.tsx, src/app/terms):
            // ₪60 flat rate, free above ₪400, up to 7 business days; 14-day
            // cancellation window per Israeli consumer-protection law.
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: machine.priceNumeric >= 400 ? 0 : 60, currency: "ILS" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "IL" },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7, unitCode: "d" },
              },
            },
            // Minimum legal baseline (Israeli Consumer Protection Law, distance
            // sales): 14-day cancellation; conditions/fees are in the terms page.
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "IL",
              returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
              merchantReturnDays: 14,
              merchantReturnLink: "https://www.gintz.co.il/terms",
            },
          },
        }
      : {}),
  };
  // De'Longhi machines link up to their brand page (same test as src/app/machines/delonghi/page.tsx).
  const isDelonghi = /de'?\s?longhi|דלונגי/i.test(machine.name) && !/מטחנ/.test(machine.name);
  // Other automatic (bean-to-cup) machines link up to /machines/automatic (same filter as that page).
  const isAutomatic = !isDelonghi && (machine.machineType ?? "automatic") === "automatic";
  const category = isDelonghi
    ? { name: "מכונות קפה דלונגי", href: "/machines/delonghi", link: "כל מכונות הקפה דלונגי" }
    : isAutomatic
      ? { name: "מכונות קפה טוחנות ואוטומטיות", href: "/machines/automatic", link: "כל מכונות הקפה הטוחנות" }
      : undefined;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "דף הבית", item: site },
      { "@type": "ListItem", position: 2, name: "מכונות קפה", item: `${site}/machines` },
      ...(category
        ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${site}${category.href}` }]
        : []),
      { "@type": "ListItem", position: category ? 4 : 3, name: machine.name, item: `${site}/machines/${machine.id}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {/* Breadcrumb / back link */}
      <div className="bg-cream-dark border-b border-cream py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/machines"
            className="inline-flex items-center gap-1 text-sm text-brown/70 hover:text-brown transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            חזרה לכל המכונות
          </Link>
          {category && (
            <Link
              href={category.href}
              className="ms-4 inline-flex items-center gap-1 text-sm text-brown/70 underline hover:text-brown transition-colors"
            >
              {category.link}
            </Link>
          )}
        </div>
      </div>

      <section className="py-10 sm:py-14 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ColorWrap colors={machine.colors}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Gallery */}
            {hasColors ? (
              <ColorGallery extraImages={machine.images} alt={machine.name} />
            ) : (
              <MachineGallery images={galleryImages} alt={machine.name} />
            )}

            {/* Product info */}
            <div className="flex flex-col">
              <h1 className="text-3xl sm:text-4xl font-bold text-brown mb-3 leading-tight">
                {machine.name}
              </h1>

              {hasColors ? (
                <ColorBuy machineId={machine.id} name={machine.name} />
              ) : (
                <>
              {machine.price && (
                  <div className="mb-5 flex items-baseline gap-2 flex-wrap">
                    <span className="text-gold font-bold text-3xl">{formatPrice(machine.price)}</span>
                    <span className="text-brown/50 text-sm">מחיר לקנייה</span>
                  </div>
                )}

                {/* CTAs */}
                <div className="flex flex-col gap-2 mb-6">
                  <AddToCartButton
                    item={{
                      id: machine.id,
                      name: machine.name,
                      price: machine.price,
                      priceNumeric: machine.priceNumeric,
                      category: "machine",
                      image: machine.image,
                    }}
                  />
                </div>
                </>
              )}

              {machine.promoImage && (
                <PromoBanner src={machine.promoImage} alt={`מבצע תחילת שנה – ${machine.name}`} />
              )}
              {machine.infoImage && (
                <PromoBanner src={machine.infoImage} alt={`מפרט ויתרונות – ${machine.name}`} zoomLabel="הגדלת תמונת המפרט" />
              )}

              {/* Short description */}
              <p className="text-brown/75 text-base leading-relaxed mb-5">
                {machine.description}
              </p>

              {/^jura-(e8|z10)/.test(machine.id) && (
                <p className="mb-4 text-sm">
                  <Link href="/blog/jura-e8-vs-z10" className="text-gold-dark font-bold underline">
                    מתלבטים בין JURA E8 ל-Z10? השוואה מלאה
                  </Link>
                </p>
              )}
              {/* Feature highlights */}
              {machine.features && machine.features.length > 0 && (
                <ul className="mb-6 space-y-2">
                  {machine.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-brown"
                    >
                      <Check
                        className="w-4 h-4 text-gold flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {/* Specs table */}
              {machine.specs && machine.specs.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
                  <h2 className="text-brown font-bold text-lg mb-3">
                    מפרט טכני
                  </h2>
                  <dl className="divide-y divide-cream">
                    {machine.specs.map((s) => (
                      <div
                        key={s.label}
                        className="py-2 grid grid-cols-2 gap-3 text-sm"
                      >
                        <dt className="text-brown/65">{s.label}</dt>
                        <dd className="text-brown font-medium">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
          </ColorWrap>

          {/* Extended description */}
          {blocks.length > 0 && (
            <div className="mt-12 max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-brown mb-4">
                על המכונה
              </h2>
              <div className="space-y-4 text-brown/75 leading-relaxed">
                {blocks.map((b, i) =>
                  b.kind === "list" ? (
                    <ul key={i} className="space-y-1.5 text-[0.95rem]">
                      {b.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : b.kind === "heading" ? (
                    <h3 key={i} className="pt-2 font-bold text-brown">{b.text}</h3>
                  ) : (
                    <p key={i}>{b.text}</p>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
