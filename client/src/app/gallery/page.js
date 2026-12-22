"use client";

import React, { useState, useEffect, useCallback } from "react";
import OptimizedImage from "@/components/Common/OptimizedImage";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const galleryImages = [
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo1.jpg", alt: "SSNLC Campus Moment 1" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo2.jpg", alt: "SSNLC Campus Moment 2" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo3.jpg", alt: "SSNLC Campus Moment 3" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo4.jpg", alt: "SSNLC Campus Moment 4" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo5.jpg", alt: "SSNLC Campus Moment 5" },
];

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  const selectedImage = selectedIndex !== null ? galleryImages[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-navy-950 tracking-tight">
            Photo Gallery
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
            Moments from academic sessions, moot court exercises, celebrations, and campus life at SSNLC.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="t-focus group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200 text-left"
              aria-label={`Open ${image.alt}`}
            >
              <OptimizedImage
                src={image.src}
                alt={image.alt}
                className="w-full h-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={index < 3}
              />
              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/20 transition-colors duration-fast ease-ui-out" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="t-modal-backdrop fixed inset-0 bg-slate-950/85 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
        >
          <div
            className="t-modal-panel relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white mb-3">
              <span className="text-sm font-medium text-slate-200">
                {selectedImage.alt} ({selectedIndex + 1} / {galleryImages.length})
              </span>
              <button
                type="button"
                aria-label="Close lightbox"
                className="t-focus p-2 rounded-lg text-white hover:bg-white/15"
                onClick={() => setSelectedIndex(null)}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-navy-950 rounded-xl overflow-hidden border border-white/10">
              <OptimizedImage
                src={selectedImage.src}
                alt={selectedImage.alt}
                objectFit="contain"
                className="w-full h-full"
                sizes="(max-width: 768px) 100vw, 80vw"
                priority
              />
            </div>

            <div className="flex items-center justify-between mt-3">
              <button
                type="button"
                onClick={showPrev}
                className="t-press t-focus inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={showNext}
                className="t-press t-focus inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
