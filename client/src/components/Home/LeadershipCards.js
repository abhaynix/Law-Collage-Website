"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedElement from "@/components/Common/Animation/AnimatedElement";
import { useLanguage } from "@/i18n/LanguageProvider";

const leaders = [
  {
    id: "founder",
    name: "lead.founder",
    title: "lead.founderTitle",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/bapu.jpg",
    description:
      "lead.founderBody",
    link: "/academics/leadership/founder",
  },
  {
    id: "president",
    name: "lead.president",
    title: "lead.presidentTitle",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/dada.jpg",
    description:
      "lead.presidentBody",
    link: "/academics/leadership/president",
  },
  {
    id: "secretary",
    name: "lead.secretary",
    title: "lead.secretaryTitle",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/vahini.jpg",
    description:
      "lead.secretaryBody",
    link: "/academics/leadership/secretary",
  },
];

export default function LeadershipCards() {
  const { t } = useLanguage();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedElement>
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            {t("lead.title")}
          </h2>
          <p className="mt-2 text-slate-600 text-[15px] sm:text-base">
            {t("lead.intro")}
          </p>
        </div>
      </AnimatedElement>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leaders.map((leader, index) => (
          <AnimatedElement key={leader.id} delay={index * 40}>
            <article className="h-full bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-20 h-20 shrink-0 rounded-full overflow-hidden border border-slate-300 bg-white">
                    <Image
                      src={leader.image}
                      alt={t(leader.name)}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-navy-950 leading-snug break-words">
                      {t(leader.name)}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brass-700 mt-1">
                      {t(leader.title)}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(leader.description)}
                </p>
              </div>
              <Link
                href={leader.link}
                className="t-press t-focus mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 w-fit"
              >
                <span>{t("lead.read")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          </AnimatedElement>
        ))}
      </div>
    </div>
  );
}
