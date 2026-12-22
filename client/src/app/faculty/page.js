"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FACULTY } from "@/data/faculty";
import { ArrowRight } from "lucide-react";

const FILTERS = [
  { key: "all", label: "All Members" },
  { key: "teaching", label: "Teaching Faculty" },
  { key: "non-teaching", label: "Non-Teaching Staff" },
];

export default function Faculty() {
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () => (active === "all" ? FACULTY : FACULTY.filter((m) => m.category === active)),
    [active]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Band */}
      <header className="bg-navy-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-navy-900">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            Faculty &amp; Staff
          </h1>
          <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Meet the teaching faculty and administrative staff dedicated to mentoring students at Shri Shivajirao Nagawade Law College.
          </p>

          {/* Filter Tabs */}
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter faculty">
            {FILTERS.map((f) => {
              const isSelected = active === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(f.key)}
                  className={`t-press t-focus px-4 py-2 rounded-lg text-sm font-semibold border ${
                    isSelected
                      ? "bg-white text-navy-950 border-white"
                      : "bg-navy-900 text-slate-200 border-navy-800 hover:bg-navy-800 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((member) => (
            <article
              key={member.slug}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-5">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="80px"
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded shrink-0 ${
                      member.category === "teaching"
                        ? "bg-slate-100 text-navy-900"
                        : "bg-crimson-50 text-crimson-700"
                    }`}
                  >
                    {member.category === "teaching" ? "Teaching" : "Staff"}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-navy-950 leading-snug break-words">
                  {member.name}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-brass-700 mt-1 break-words">
                  {member.role}
                </p>
                {member.specialization && (
                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5 line-clamp-3 break-words">
                    {member.specialization}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  href={`/faculty/staff/${member.slug}`}
                  className="t-press t-focus inline-flex items-center justify-between w-full text-sm font-semibold text-navy-800 hover:text-navy-950"
                >
                  <span>View profile</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
            No faculty members found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
