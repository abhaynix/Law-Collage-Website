"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

const HERO_SLIDES = [
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo9.jpg", altKey: "homeHero.imageAlt" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo2.png", altKey: "hero.alt1" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_9_.png", altKey: "hero.alt2" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_2_.png", altKey: "hero.alt3" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_1_.jpg", altKey: "hero.alt4" },
  { src: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo8.jpg", altKey: "hero.alt5" },
];

const SLIDE_INTERVAL_MS = 4500;

const pill =
  "t-press t-focus inline-flex min-h-[42px] items-center justify-center rounded-full border-[1.5px] px-5 py-2.5 text-sm font-semibold";

export default function Hero() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-r from-[#f8fafc] to-[#eef2f7]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Desktop visual carousel, faded into the background by the overlay below */}
      <div className="absolute inset-y-0 left-[28%] right-0 hidden lg:block">
        {HERO_SLIDES.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={t(slide.altKey)}
            fill
            priority={index === 0}
            sizes="65vw"
            aria-hidden={index !== activeIndex}
            className={`object-cover object-center transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(to_right,#f8fafc_0%,rgba(248,250,252,0.94)_30%,transparent_56%)] lg:block"
      />

      <div className="relative w-full px-4 pt-10 sm:px-6 sm:pt-14 lg:flex lg:min-h-[500px] lg:items-center lg:px-10 xl:px-14 lg:pb-24">
        <div className="text-left lg:max-w-[54%]">
          <h1 className="font-serif text-[clamp(1.75rem,3.4vw,2.85rem)] font-bold uppercase leading-[1.12] [html[lang=mr]_&]:leading-[1.35]">
            <span className="block text-navy-900">{t("homeHero.line1")}</span>
            <span className="block text-gold-600">{t("homeHero.line2")}</span>
          </h1>
          <p className="mt-4 text-base font-semibold leading-snug text-navy-950 sm:text-lg">{t("homeHero.institution")}</p>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-[15px]">{t("homeHero.tagline")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/academics/AdmissionProcedure" className={`${pill} border-crimson-700 bg-crimson-700 text-white hover:border-crimson-800 hover:bg-crimson-800`}>
              {t("homeHero.apply")}
            </Link>
            <Link href="/academics" className={`${pill} border-navy-900 text-navy-900 hover:bg-navy-50`}>
              {t("homeHero.explore")}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile and tablet visual carousel, stacked under the buttons */}
      <div className="relative mt-8 h-60 sm:h-80 md:h-96 lg:hidden">
        {HERO_SLIDES.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={t(slide.altKey)}
            fill
            priority={index === 0}
            sizes="100vw"
            aria-hidden={index !== activeIndex}
            className={`object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#f4f7fa]/85 to-transparent" />
      </div>

      {/* Subtle slide indicator dots */}
      <div
        className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-navy-950/55 px-2.5 py-1.5 backdrop-blur-sm lg:bottom-20 lg:right-8"
        role="group"
        aria-label="Hero image slides"
      >
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show slide ${index + 1} of ${HERO_SLIDES.length}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              index === activeIndex
                ? "w-6 bg-white"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-gold-500" />
    </section>
  );
}
