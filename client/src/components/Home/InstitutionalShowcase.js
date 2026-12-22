"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Scale, BookOpen, CalendarDays, FileText, Gavel, Landmark } from "lucide-react";
import AnimatedElement from "@/components/Common/Animation/AnimatedElement";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function InstitutionalShowcase() {
  const { t } = useLanguage();
  return (
    <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedElement>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
                {t("show.title")}
              </h2>
              <p className="mt-2.5 text-slate-600 text-[15px] sm:text-base leading-relaxed">
                {t("show.intro")}
              </p>
            </div>
            <Link
              href="/academics"
              className="t-focus inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0"
            >
              <span>{t("show.explore")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </AnimatedElement>

        {/* Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Primary Pillar: Programs */}
          <AnimatedElement className="md:col-span-7">
            <div className="h-full bg-navy-950 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-navy-900">
              <div>
                <div className="flex items-center gap-2.5 text-crimson-300 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>{t("show.programmes")}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-white mb-2">
                  {t("show.pathways")}
                </h3>
                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-xl">
                  {t("show.pathwaysBody")}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    title: "show.llb",
                    meta: "show.llbMeta",
                    href: "/courses/LLB",
                  },
                  {
                    title: "show.llm",
                    meta: "show.llmMeta",
                    href: "/courses/LLM",
                  },
                  {
                    title: "show.cyber",
                    meta: "show.cyberMeta",
                    href: "/courses/CyberLaw",
                  },
                ].map((prog) => (
                  <Link
                    key={prog.href}
                    href={prog.href}
                    className="t-press t-focus group rounded-lg bg-navy-900 hover:bg-navy-800 border border-navy-800 hover:border-crimson-500/70 p-4 flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white text-base">{t(prog.title)}</span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-crimson-300 shrink-0 transition-colors duration-fast ease-ui-out" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{t(prog.meta)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </AnimatedElement>

          {/* Moot Court Hall Photo Card */}
          <AnimatedElement delay={40} className="md:col-span-5">
            <Link
              href="/academics/moot-court"
              className="t-focus group relative block h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-navy-950"
            >
              <Image
                src="https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_9_.png"
                alt={t("show.mootAlt")}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-end text-white">
                <div className="flex items-center gap-2 text-crimson-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
                  <Gavel className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t("show.practical")}</span>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif">{t("show.mootTitle")}</h3>
                    <p className="text-slate-200 text-sm mt-1">{t("show.mootBody")}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-crimson-300 shrink-0 mb-0.5" aria-hidden="true" />
                </div>
              </div>
            </Link>
          </AnimatedElement>

          {/* Law Library */}
          <AnimatedElement delay={80} className="md:col-span-4">
            <Link
              href="/academics/resources/library"
              className="t-focus group h-full bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-navy-700/40 p-6 flex flex-col justify-between transition-colors duration-fast ease-ui-out"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="w-5 h-5 text-navy-800" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-navy-800 transition-colors duration-fast ease-ui-out" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-1.5">{t("show.libTitle")}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("show.libBody")}
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-navy-800">{t("show.libCta")}</span>
            </Link>
          </AnimatedElement>

          {/* Notice Board & Updates */}
          <AnimatedElement delay={120} className="md:col-span-4">
            <Link
              href="/notice-board"
              className="t-focus group h-full bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-navy-700/40 p-6 flex flex-col justify-between transition-colors duration-fast ease-ui-out"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <FileText className="w-5 h-5 text-brass-700" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-navy-800 transition-colors duration-fast ease-ui-out" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-1.5">{t("show.noticeTitle")}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("show.noticeBody")}
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-navy-800">{t("show.noticeCta")}</span>
            </Link>
          </AnimatedElement>

          {/* Campus Events & Committees */}
          <AnimatedElement delay={160} className="md:col-span-4">
            <Link
              href="/events"
              className="t-focus group h-full bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-navy-700/40 p-6 flex flex-col justify-between transition-colors duration-fast ease-ui-out"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <CalendarDays className="w-5 h-5 text-navy-800" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-navy-800 transition-colors duration-fast ease-ui-out" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-1.5">{t("show.eventsTitle")}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("show.eventsBody")}
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-navy-800">{t("show.eventsCta")}</span>
            </Link>
          </AnimatedElement>
        </div>

        {/* Institutional Recognition Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-navy-800 shrink-0" aria-hidden="true" />
            <span>{t("show.affiliated")} <strong className="text-navy-950 font-semibold">{t("show.sppu")}</strong></span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{t("show.recognized")} <strong className="text-navy-950 font-semibold">{t("show.bci")}</strong></span>
            <span>{t("show.cet")} <strong className="font-mono text-navy-950 font-semibold">2603010812</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}
