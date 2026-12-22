"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, FileText, GraduationCap, ReceiptText } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

const TABS = [
  { id: "timeline", label: "adm.tabSteps", icon: CheckCircle2 },
  { id: "eligibility", label: "adm.tabElig", icon: GraduationCap },
  { id: "notices", label: "adm.tabNotices", icon: FileText },
];

const ADMISSION_STEPS = [
  {
    step: "1",
    title: "adm.s1",
    detail: "adm.s1d",
  },
  {
    step: "2",
    title: "cap.title",
    detail: "adm.s2d",
  },
  {
    step: "3",
    title: "adm.s3",
    detail: "adm.s3d",
  },
  {
    step: "4",
    title: "adm.s4",
    detail: "adm.s4d",
  },
];

const PROGRAM_SUMMARY = [
  {
    name: "nav.llb",
    intake: "adm.llbSeats",
    eligibility: "adm.llbElig",
    href: "/courses/LLB",
  },
  {
    name: "nav.llm",
    intake: "adm.llmSeats",
    eligibility: "adm.llmElig",
    href: "/courses/LLM",
  },
  {
    name: "nav.cyber",
    intake: "adm.cyberSeats",
    eligibility: "adm.cyberElig",
    href: "/courses/CyberLaw",
  },
];

export default function AdmissionPreview() {
  const { t, localized, locale } = useLanguage();
  const [activeTab, setActiveTab] = useState("timeline");
  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(false);
  const [noticeError, setNoticeError] = useState(false);

  useEffect(() => {
    if (activeTab !== "notices" || notices.length > 0) return;
    let active = true;
    setLoadingNotices(true);
    setNoticeError(false);

    Promise.allSettled([
      fetch(`${API_BASE_URL}/notices`, { cache: "no-store" }),
      fetch(`${API_BASE_URL}/announcements`, { cache: "no-store" }),
    ])
      .then(async (results) => {
        const parsed = await Promise.all(
          results.map(async (r) => (r.status === "fulfilled" && r.value.ok ? r.value.json() : null))
        );
        const items = [
          ...(Array.isArray(parsed[0]?.notices) ? parsed[0].notices : []),
          ...(Array.isArray(parsed[1]?.announcements) ? parsed[1].announcements : []),
        ]
          .map((item, idx) => ({
            id: item.id || item._id || `n-${idx}`,
            title: item.title || item.text || "adm.noticeDefault",
            title_mr: item.title_mr || item.text_mr || "",
            category: item.category || "adm.notice",
            createdAt: item.createdAt || null,
            important: Boolean(item.important || item.isImportant),
          }))
          .sort((a, b) => (new Date(b.createdAt).getTime() || 0) - (new Date(a.createdAt).getTime() || 0))
          .slice(0, 4);

        if (!active) return;
        const failedAll = results.every((r) => r.status !== "fulfilled" || !r.value.ok);
        if (failedAll) {
          setNoticeError(true);
        } else {
          setNotices(items);
        }
      })
      .catch(() => {
        if (active) setNoticeError(true);
      })
      .finally(() => {
        if (active) setLoadingNotices(false);
      });

    return () => {
      active = false;
    };
  }, [activeTab, notices.length]);

  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            {t("adm.title")}
          </h2>
          <p className="mt-2 text-slate-600 text-[15px] sm:text-base leading-relaxed">
            {t("adm.intro")}
          </p>
        </div>

        {/* Interactive Tabbed Preview Frame */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div
            className="flex flex-wrap border-b border-slate-200 bg-slate-50/70 px-2 pt-2 gap-1"
            role="tablist"
            aria-label={t("adm.overview")}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`t-press t-focus inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 transition-colors duration-fast ease-ui-out ${
                    isSelected
                      ? "bg-white text-navy-950 border-brass-600"
                      : "text-slate-600 border-transparent hover:text-navy-900 hover:bg-white/60"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t(tab.label)}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8 min-h-[260px]">
            {activeTab === "timeline" && (
              <div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {ADMISSION_STEPS.map((item) => (
                    <li key={item.step} className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-6 h-6 rounded-full bg-navy-900 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <span className="h-px flex-1 bg-slate-200 hidden sm:block" aria-hidden="true" />
                      </div>
                      <h3 className="font-semibold text-navy-950 text-base mb-1.5">{t(item.title)}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{t(item.detail)}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <Link
                    href="/academics/AdmissionProcedure"
                    className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>{t("adm.full")}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/academics/Enquiry"
                    className="t-press t-focus inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-navy-900 text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>{t("adm.enquire")}</span>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "eligibility" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {PROGRAM_SUMMARY.map((prog) => (
                    <div
                      key={t(prog.name)}
                      className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between bg-slate-50/50"
                    >
                      <div>
                        <h3 className="font-bold text-navy-950 text-lg">{prog.name}</h3>
                        <p className="text-xs font-semibold text-brass-700 mt-1">{t(prog.intake)}</p>
                        <p className="text-sm text-slate-600 leading-relaxed mt-3">{t(prog.eligibility)}</p>
                      </div>
                      <Link
                        href={prog.href}
                        className="t-focus mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950"
                      >
                        <span>{t("adm.details")}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-slate-600">
                    {t("adm.feesNote")}
                  </p>
                  <Link
                    href="/academics/fees"
                    className="t-press t-focus inline-flex items-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-sm font-semibold px-4 py-2 rounded-lg"
                  >
                    <ReceiptText className="w-4 h-4" aria-hidden="true" />
                    <span>{t("adm.feesCta")}</span>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "notices" && (
              <div>
                {loadingNotices ? (
                  <div className="space-y-3" role="status" aria-label={t("adm.loading")}>
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="t-skeleton h-16 rounded-lg" aria-hidden="true" />
                    ))}
                  </div>
                ) : noticeError ? (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                    {t("adm.fetchError")}
                  </div>
                ) : notices.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
                    {t("adm.empty")}
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {notices.map((notice) => (
                      <li key={notice.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 min-w-0">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-xs font-medium text-navy-800 bg-slate-100 px-2 py-0.5 rounded">
                              {t(notice.category)}
                            </span>
                            {notice.important && (
                              <span className="text-xs font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded">
                                {t("adm.important")}
                              </span>
                            )}
                          </div>
                          <p className="text-sm sm:text-[15px] font-medium text-navy-950 break-words">
                            {t(localized(notice, "title"))}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                          <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                          {notice.createdAt && !Number.isNaN(new Date(notice.createdAt).getTime())
                            ? new Date(notice.createdAt).toLocaleDateString(locale, {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : t("adm.recent")}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <Link
                    href="/notice-board"
                    className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>{t("adm.openBoard")}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
