"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import MachineGallery from "@/components/MachineGallery";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/utils";
import type { MachineColor } from "@/data/products";

interface Ctx {
  colors: MachineColor[];
  selected: MachineColor;
  select: (id: string) => void;
}

const ColorCtx = createContext<Ctx | null>(null);

function useColors(): Ctx {
  const c = useContext(ColorCtx);
  if (!c) throw new Error("MachineColors components must be inside <MachineColorProvider>");
  return c;
}

/** Holds the chosen colour so the gallery (left column) and the buy box
 *  (right column) of the detail page stay in sync. Hidden (out-of-stock)
 *  colours are not offered. */
export function MachineColorProvider({
  colors,
  children,
}: {
  colors: MachineColor[];
  children: ReactNode;
}) {
  const visible = colors.filter((c) => !c.hidden);
  const [id, setId] = useState(visible[0]?.id);
  const selected = visible.find((c) => c.id === id) ?? visible[0];
  if (!selected) return null;
  return (
    <ColorCtx.Provider value={{ colors: visible, selected, select: setId }}>
      {children}
    </ColorCtx.Provider>
  );
}

export function ColorGallery({ extraImages, alt }: { extraImages?: string[]; alt: string }) {
  const { selected } = useColors();
  return (
    <MachineGallery
      key={selected.id}
      images={[selected.image, ...(extraImages ?? [])]}
      alt={`${alt} – ${selected.label}`}
    />
  );
}

function Swatch({ color, active, onClick }: { color: MachineColor; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="radio"
      aria-checked={active}
      aria-label={color.label}
      title={color.label}
      className={`h-9 w-9 rounded-full border-2 transition focus:outline-none focus:ring-2 focus:ring-gold ${
        active ? "border-gold ring-2 ring-gold/60 scale-110" : "border-brown/20 hover:border-gold/70"
      }`}
      style={
        color.pattern
          ? {
              backgroundColor: color.hex,
              backgroundImage:
                "linear-gradient(45deg, rgba(255,255,255,.25) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.25) 75%), linear-gradient(45deg, rgba(255,255,255,.25) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.25) 75%)",
              backgroundSize: "8px 8px",
              backgroundPosition: "0 0, 4px 4px",
            }
          : { backgroundColor: color.hex }
      }
    />
  );
}

/** Price + colour swatches + add-to-cart for a machine with colour options. */
export function ColorBuy({
  machineId,
  name,
}: {
  machineId: string;
  name: string;
}) {
  const { colors, selected, select } = useColors();
  const price = selected.price;
  return (
    <>
      {price && (
        <div className="mb-5 flex items-baseline gap-2 flex-wrap">
          <span className="text-gold font-bold text-3xl">{formatPrice(price)}</span>
          <span className="text-brown/50 text-sm">מחיר לקנייה</span>
        </div>
      )}

      <div className="mb-5">
        <p className="mb-2 text-sm text-brown">
          <span className="font-bold">צבע:</span> {selected.label}
        </p>
        <div role="radiogroup" aria-label="בחירת צבע" className="flex flex-wrap gap-3">
          {colors.map((c) => (
            <Swatch key={c.id} color={c} active={c.id === selected.id} onClick={() => select(c.id)} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-6">
        <AddToCartButton
          item={{
            id: `${machineId}::${selected.id}`,
            name: `${name} – ${selected.label}`,
            price: selected.price,
            priceNumeric: selected.priceNumeric,
            category: "machine",
            image: selected.image,
          }}
        />
      </div>
    </>
  );
}
