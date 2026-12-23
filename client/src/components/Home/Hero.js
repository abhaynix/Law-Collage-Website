"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

// Swap this path to change the hero visual.
const HERO_IMAGE = "https://ik.imagekit.io/sk67opnzi/images/carousel/photo9.jpg";

const pill =
  "t-press t-focus inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] px-6 py-3 text-sm font-semibold sm:text-base";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#f8fafc] to-[#eef2f7]">
      {/* Desktop visual, faded into the background by the overlay below */}
      <div className="absolute inset-y-0 left-[40%] right-0 hidden lg:block">
        <Image src={HERO_IMAGE} alt={t("homeHero.imageAlt")} fill priority sizes="65vw" className="object-cover object-center" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(to_right,#f8fafc_0%,#f8fafc_46%,transparent_70%)] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:flex lg:min-h-[500px] lg:items-center lg:px-8 lg:pb-24">
        <div className="lg:max-w-[58%]">
          <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold uppercase leading-[1.1] [html[lang=mr]_&]:leading-[1.35]">
            <span className="block text-navy-900">{t("homeHero.line1")}</span>
            <span className="block text-gold-600">{t("homeHero.line2")}</span>
          </h1>
          <p className="mt-5 text-lg font-semibold leading-snug text-navy-950 sm:text-xl">{t("homeHero.institution")}</p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">{t("homeHero.tagline")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/academics/AdmissionProcedure" className={`${pill} border-crimson-700 bg-crimson-700 text-white hover:border-crimson-800 hover:bg-crimson-800`}>
              {t("homeHero.apply")}
            </Link>
            <Link href="/academics" className={`${pill} border-navy-900 text-navy-900 hover:bg-navy-50`}>
              {t("homeHero.explore")}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile and tablet visual, stacked under the buttons */}
      <div className="relative mt-8 h-60 sm:h-80 md:h-96 lg:hidden">
        <Image src={HERO_IMAGE} alt={t("homeHero.imageAlt")} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#f4f7fa] to-transparent" />
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-gold-500" />
    </section>
  );
}
