"use client";

import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import SmartImage from "@/components/ui/SmartImage";

const control = "flex h-11 w-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20";

export default function Lightbox({ images, index, onChange }) {
  const open = index !== null;
  const image = open ? images[index] : null;
  const step = useCallback((d) => onChange((index + d + images.length) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <Dialog open={open} onClose={() => onChange(null)} label="Photograph viewer" className="w-[60rem]">
      {image && (
        <div className="rounded-lg bg-[#0a1226] p-3">
          <div className="mb-2 flex justify-end">
            <button type="button" onClick={() => onChange(null)} aria-label="Close" className={control}><X className="h-5 w-5" /></button>
          </div>
          <div className="relative h-[60dvh] overflow-hidden rounded-lg bg-black">
            <SmartImage key={image.src} src={image.src} alt={image.alt} sizes="100vw" className="object-contain" />
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className={control}><ChevronLeft className="h-5 w-5" /></button>
            <p className="min-w-0 text-center text-sm text-white" aria-live="polite">{image.alt}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className={control}><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
