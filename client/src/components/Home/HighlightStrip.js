"use client";

import Link from "next/link";
import { BookOpen, GraduationCap, Landmark, Scale } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const ITEMS = [
  { key: "moot", Icon: Landmark, href: "/academics/moot-court" },
  { key: "aid", Icon: Scale },
  { key: "library", Icon: BookOpen, href: "/academics/resources/library" },
  { key: "faculty", Icon: GraduationCap, href: "/faculty" },
];

export default function HighlightStrip() {
  const { t } = useLanguage();

  return (
    <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 pb-10 lg:-mt-12">
      <ul className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgba(0,24,88,0.10)] backdrop-blur-sm sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {ITEMS.map(({ key, Icon, href }, index) => {
          const content = (
            <>
              <Icon className="h-8 w-8 shrink-0 text-navy-900" strokeWidth={1.75} aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-navy-950">{t(`highlight.${key}.title`)}</span>
                <span className="mt-0.5 block text-sm leading-snug text-[#475569]">{t(`highlight.${key}.text`)}</span>
              </span>
            </>
          );
          const cell = "flex h-full items-center gap-3 px-5 py-4";
          // Two-column layout needs its own rules; four columns use divide-x.
          const rules = `${index > 1 ? "sm:border-t sm:border-slate-200 lg:border-t-0" : ""} ${index % 2 ? "sm:border-l sm:border-slate-200" : ""}`;
          return (
            <li key={key} className={rules}>
              {href ? (
                <Link href={href} className={`t-focus ${cell} transition-colors hover:bg-navy-50`}>
                  {content}
                </Link>
              ) : (
                <div className={cell}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
