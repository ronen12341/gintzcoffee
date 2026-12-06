import { formatPrice } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronLeft, Check } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import MachineGallery from "@/components/MachineGallery";
import { usedMachines, allUsedMachines } from "@/data/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return usedMachines.map((m) => ({ id: m.id }));
}

// Keep <title> (plus the " | גינץ" suffix) within ~60 chars.
function fitTitle(...parts: string[]): string {
  const MAX = 53;
  for (const p of parts) if (p.length <= MAX) return p;
  const last = parts[parts.length - 1];
  const cut = last.slice(0, MAX);
  return cut.slice(0, cut.lastIndexOf(" ") > 20 ? cut.lastIndexOf(" ") : MAX).trim();
}

// Meta descriptions shorter than ~110 chars are flagged; pad with a real, factual tail.
function fitDescription(text: string, tail: string): string {
  const t = text.trim();
  return (t.length >= 110 ? t : `${t} ${tail}`).slice(0, 160);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const machine = usedMachines.find((m) => m.id === id);
  if (!machine) return { title: "מכונה לא נמצאה" };
  return {
    title: machine.price
      ? fitTitle(`${machine.name} — יד 2 ב-${machine.price.replace(/\s*ש"ח/, "")} ש״ח`, `${machine.name} — יד 2`, machine.name)
      : fitTitle(`${machine.name} — יד 2`, machine.name),
    description: fitDescription(machine.description, "מכונת קפה משומשת ובדוקה, במשלוח עד הבית. קפה גינץ, בני ברק."),
    alternates: { canonical: `/bargains/${machine.id}` },
    openGraph: {
      title: machine.name,
      description: machine.description.slice(0, 160),
      url: `https://www.gintz.co.il/bargains/${machine.id}`,
      images: machine.image ? [machine.image] : [{ url: "/logo.png", width: 1079, height: 1080, alt: "קפה גינץ" }],
   type: "website", siteName: "קפה גינץ", locale: "he_IL",
  },
  };
}

export default async function UsedMachineDetailPage({ params }: PageProps) {
  const { id } = await params;
  const machine = usedMachines.find((m) => m.id === id);
  if (!machine) {
    // Old/wrong-case URL of a live product (e.g. /machines/machine-MaraX) -> 308
    // to the canonical lowercase slug. Done here, not in next.config.mjs,
    // because Next.js redirect sources match case-insensitively and would loop.
    const key = decodeURIComponent(id).toLowerCase();
    const live = usedMachines.find((x) => x.id.toLowerCase() === key);
    if (live) permanentRedirect(`/bargains/${live.id}`);
    // Product taken off the site (hidden in admin) -> 308 to the listing page
    // instead of a 404, so Google drops the old URL cleanly.
    if (allUsedMachines.some((x) => x.id.toLowerCase() === key)) permanentRedirect("/bargains");
    notFound();
  }

  // Combine main image with extras for the gallery
  const galleryImages = [
    ...(machine.image ? [machine.image] : []),
    ...(machine.images ?? []),
  ];

  const paragraphs = (machine.longDescription ?? machine.description)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  // --- Structured data (Product + BreadcrumbList) for rich results ---
  const site = "https://www.gintz.co.il";
  const productImage = machine.image
    ? machine.image.startsWith("http")
      ? machine.image
      : `${site}${machine.image}`
    : undefined;
  const BRANDS: [RegExp, string][] = [
    [/jura|יורה/i, "JURA"],
    [/melitta|מליטה/i, "Melitta"],
    [/nivona|ניבונה/i, "Nivona"],
    [/wmf/i, "WMF"],
    [/philips|פיליפס/i, "Philips"],
    [/gaggia|גאג/i, "Gaggia"],
    [/de'?\s?longhi|דלונגי/i, "De'Longhi"],
  ];
  const brandName = BRANDS.find(([re]) => re.test(machine.name))?.[1];
  // Used JURA machines are sold with a 1-month warranty.
  const hasWarranty = /jura|יורה/i.test(machine.name);
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: machine.name,
    description: (machine.longDescription ?? machine.description).slice(0, 500),
    category: "Home & Garden > Kitchen & Dining > Kitchen Appliances > Coffee Makers & Espresso Machines",
    ...(productImage ? { image: productImage } : {}),
    ...(brandName ? { brand: { "@type": "Brand", name: brandName } } : {}),
    sku: machine.id,
    itemCondition: "https://schema.org/UsedCondition",
    ...(machine.priceNumeric
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "ILS",
            price: machine.priceNumeric,
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/UsedCondition",
            ...(hasWarranty
              ? {
                  warranty: {
                    "@type": "WarrantyPromise",
                    durationOfWarranty: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
                    warrantyScope: "https://schema.org/PartsAndLabor-PartsAndLabor",
                  },
                }
              : {}),
            url: `${site}/bargains/${machine.id}`,
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: 60, currency: "ILS" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "IL" },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7, unitCode: "d" },
              },
            },
          },
        }
      : {}),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "דף הבית", item: site },
      { "@type": "ListItem", position: 2, name: "מכונות משומשות", item: `${site}/bargains` },
      { "@type": "ListItem", position: 3, name: machine.name, item: `${site}/bargains/${machine.id}` },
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
            href="/bargains"
            className="inline-flex items-center gap-1 text-sm text-brown/70 hover:text-brown transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            חזרה לכל המכונות המשומשות
          </Link>
        </div>
      </div>

      <section className="py-10 sm:py-14 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Gallery */}
            <MachineGallery images={galleryImages} alt={machine.name} />

            {/* Product info */}
            <div className="flex flex-col">
              <span className="self-start bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                מכונות משומשות
              </span>

              <h1 className="text-3xl sm:text-4xl font-bold text-brown mb-3 leading-tight">
                {machine.name}
              </h1>

              {machine.price && (
                <div className="mb-5 flex items-baseline gap-2 flex-wrap">
                  <span className="text-gold font-bold text-3xl">{formatPrice(machine.price)}</span>
                  {machine.originalPrice && (
                    <span className="text-brown/50 text-lg line-through decoration-red-500 decoration-2">
                      {formatPrice(machine.originalPrice)}
                    </span>
                  )}
                  <span className="text-brown/50 text-sm">מחיר לקנייה</span>
                </div>
              )}

              {/* Condition */}
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm">
                  <span className="text-brown/60 text-sm">מצב:</span>
                  <span className="text-brown font-semibold text-sm">{machine.condition}</span>
                </div>
                {hasWarranty && (
                  <div className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm">
                    <Check className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span className="text-brown font-semibold text-sm">חודש אחריות</span>
                  </div>
                )}
              </div>

              {/* CTAs — rendered unconditionally, same as the /bargains
                  listing. AddToCartButton already falls back to a "request
                  a quote" label when priceNumeric is unset, so gating it
                  here only removed the entire CTA (no button at all) for a
                  quote-only used machine on its own detail page while the
                  listing page still showed it. */}
              <div className="flex flex-col gap-2 mb-6">
                <AddToCartButton
                  item={{
                    id: machine.id,
                    name: machine.name,
                    price: machine.price,
                    priceNumeric: machine.priceNumeric,
                    category: "used",
                    image: machine.image,
                  }}
                />
              </div>

              {/* Short description */}
              <p className="text-brown/75 text-base leading-relaxed mb-5">
                {machine.description}
              </p>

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

              {/* Inspection note */}
              <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 mb-6 text-sm text-brown/75">
                כל המכונות המשומשות עוברות בדיקה טכנית מלאה לפני המכירה.
                {hasWarranty && " מכונות JURA משומשות נמכרות עם חודש אחריות."}
              </div>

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

          {/* Extended description */}
          {paragraphs.length > 0 && (
            <div className="mt-12 max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-brown mb-4">
                על המכונה
              </h2>
              <div className="space-y-4 text-brown/75 leading-relaxed">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
