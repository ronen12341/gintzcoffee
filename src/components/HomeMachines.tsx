import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import SmartImage from "@/components/SmartImage";
import { homeMachines } from "@/data/home-machines";
import { formatPrice } from "@/lib/utils";

export default function HomeMachines() {
  return (
    <>
      <section className="page-hero" aria-labelledby="home-machines-heading">
        <div className="mx-auto max-w-3xl px-4">
          <h1 id="home-machines-heading" className="font-bold">
            מכונות קפה לבית
          </h1>
          <p>בחרנו כמה מכונות שמתאימות לבית. כולן טוחנות פולים טריים לכל כוס.</p>
        </div>
      </section>

      <section className="bg-cream pb-14 pt-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ul className="grid gap-4 md:grid-cols-3">
            {homeMachines.map(({ machine: m, why }) => (
              <li
                key={m.id}
                className="flex overflow-hidden rounded-2xl border border-brown/[0.06] bg-white shadow-sm md:flex-col"
              >
                <Link
                  href={`/machines/${m.id}`}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="relative block w-2/5 flex-shrink-0 md:aspect-[4/3] md:w-full"
                >
                  {m.image && (
                    <SmartImage
                      src={m.image}
                      alt=""
                      fill
                      className="object-contain p-3 md:p-6"
                      sizes="(max-width: 768px) 40vw, 33vw"
                    />
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col p-4 md:p-5">
                  <h3 className="mb-1 font-bold leading-snug text-brown">
                    <Link href={`/machines/${m.id}`} className="hover:text-gold-dark">
                      {m.name}
                    </Link>
                  </h3>
                  <p className="mb-3 text-sm leading-6 text-brown/70">{why}</p>
                  <div className="mt-auto">
                    {m.price && (
                      <p className="mb-2 text-lg font-bold text-gold-dark">{formatPrice(m.price)}</p>
                    )}
                    <AddToCartButton
                      item={{
                        id: m.id,
                        name: m.name,
                        price: m.price,
                        priceNumeric: m.priceNumeric,
                        category: "machine",
                        image: m.image,
                      }}
                    />
                    <Link
                      href={`/machines/${m.id}`}
                      className="mt-2 block py-1 text-center text-sm font-semibold text-brown underline"
                    >
                      פרטים מלאים
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center text-brown/70">
            <Link href="/machines" className="font-bold text-gold-dark underline">
              לכל המכונות באתר
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
