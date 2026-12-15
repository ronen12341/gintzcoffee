"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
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

/** Supplier photos frame the machine at different sizes. Crop each one to the
 *  machine itself and re-centre it on a fixed 4:3 canvas so every colour
 *  shows the machine at the same size. Falls back to the original photo. */
async function normalizePhoto(url: string): Promise<string | null> {
  try {
    const img = new window.Image();
    img.src = `/api/machine-image?u=${encodeURIComponent(url)}`;
    await img.decode();
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const src = document.createElement("canvas");
    src.width = w;
    src.height = h;
    const sctx = src.getContext("2d", { willReadFrequently: true });
    if (!sctx) return null;
    sctx.drawImage(img, 0, 0);
    const { data } = sctx.getImageData(0, 0, w, h);
    // Background = corner colour (or transparent); foreground = clearly different.
    const br = data[0], bg = data[1], bb = data[2], ba = data[3];
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const a = data[i + 3];
        let fg: boolean;
        if (ba < 20) fg = a > 40;
        else fg = a > 40 && Math.abs(data[i] - br) + Math.abs(data[i + 1] - bg) + Math.abs(data[i + 2] - bb) > 60;
        if (fg) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    const bw = maxX - minX + 1;
    const bh = maxY - minY + 1;
    if (maxX < 0 || bw < w * 0.15 || bh < h * 0.15) return null;
    const W = 1200;
    const H = 900;
    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const octx = out.getContext("2d");
    if (!octx) return null;
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, W, H);
    const scale = Math.min((W * 0.86) / bw, (H * 0.86) / bh);
    const dw = bw * scale;
    const dh = bh * scale;
    octx.drawImage(img, minX, minY, bw, bh, (W - dw) / 2, (H - dh) / 2, dw, dh);
    return out.toDataURL("image/jpeg", 0.92);
  } catch {
    return null;
  }
}

export function ColorGallery({ extraImages, alt }: { extraImages?: string[]; alt: string }) {
  const { colors, selected } = useColors();
  const [norm, setNorm] = useState<Record<string, string>>({});
  useEffect(() => {
    let dead = false;
    colors.forEach((c) => {
      normalizePhoto(c.image).then((d) => {
        if (d && !dead) setNorm((p) => ({ ...p, [c.id]: d }));
      });
    });
    return () => {
      dead = true;
    };
  }, [colors]);
  return (
    <MachineGallery
      key={selected.id}
      images={[norm[selected.id] ?? selected.image, ...(extraImages ?? [])]}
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
