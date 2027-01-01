"use client";

import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface PromoBannerProps {
  src: string;
  alt: string;
  zoomLabel?: string;
}

/**
 * Promo banner thumbnail on a product page. Clicking it opens the full-size
 * image in a lightbox (click outside / X / Esc closes it).
 */
export default function PromoBanner({ src, alt, zoomLabel = "הגדלת תמונת המבצע" }: PromoBannerProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={zoomLabel}
        className="group relative mb-5 block w-full max-w-[12rem] overflow-hidden rounded-xl border-2 border-gold shadow-md"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
        <span className="absolute bottom-2 start-2 flex items-center gap-1 rounded-full bg-brown/85 px-2 py-0.5 text-[10px] font-bold text-white">
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
          לחצו להגדלה
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="סגירה"
            className="absolute top-4 end-4 rounded-full bg-white/90 p-2 text-brown hover:bg-white"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-h-[92vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
