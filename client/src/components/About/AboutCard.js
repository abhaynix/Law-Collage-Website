"use client";

import React from "react";
import Image from "next/image";
import AnimatedElement from "@/components/Common/Animation/AnimatedElement";
import { useLanguage } from "@/i18n/LanguageProvider";

const PILLARS = [
  {
    title: "about.values",
    items: ["about.justice", "about.ethics", "about.social"],
  },
  {
    title: "about.approach",
    items: ["about.mentor", "about.court", "about.aid"],
  },
  {
    title: "about.impact",
    items: ["about.firstGen", "about.rural", "about.civic"],
  },
];

export default function AboutCard() {
  const { t } = useLanguage();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedElement>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
            <Image
              src="https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_1_.jpg"
              alt={t("about.alt")}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight mb-4">
              {t("footer.aboutSsnlc")}
            </h2>
            <p className="text-slate-700 text-[15px] sm:text-base leading-relaxed max-w-[68ch]">
              {t("about.p1")}
            </p>
            <p className="mt-4 text-slate-600 text-[15px] leading-relaxed max-w-[68ch]">
              {t("about.p2")}
            </p>

            <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brass-700 mb-2.5">
                    {t(pillar.title)}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {pillar.items.map((item) => (
                      <li key={item}>{t(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedElement>
    </div>
  );
}
