"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const galleryImages = [
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo1.jpg", alt: "SSNLC campus moment 1" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo2.jpg", alt: "SSNLC campus moment 2" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo3.jpg", alt: "SSNLC campus moment 3" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/photo4.jpg", alt: "SSNLC campus moment 4" },
];

export default function Gallery() {
  const { t } = useLanguage();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            {t("gal.title")}
          </h2>
          <p className="mt-2 text-slate-600 text-[15px]">
            {t("gal.intro")}
          </p>
        </div>
        <Link
          href="/gallery"
          className="t-focus inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0"
        >
          <span>{t("gal.all")}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {galleryImages.map((image) => (
          <Link
            key={image.src}
            href="/gallery"
            className="t-focus block relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-200"
          >
            <Image
              src={image.src}
              alt={`${t("gal.title")} ${galleryImages.indexOf(image) + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
