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

function FacultyCard({ member }) {
  return (
    <article className="h-full bg-white rounded-xl border border-slate-200 p-5 flex flex-col min-w-0">
      <div className="flex items-start justify-between gap-2 mb-4 shrink-0">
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

      <div className="flex-1 flex flex-col min-w-0">
        <h3 className="text-base font-bold text-navy-950 leading-snug line-clamp-2 min-h-[2.75rem] break-words">
          {member.name}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wider text-brass-700 mt-1.5 leading-snug line-clamp-2 min-h-[2rem] break-words">
          {member.role}
        </p>
        {member.specialization ? (
          <p className="text-sm text-slate-600 leading-relaxed mt-2 line-clamp-2 min-h-[2.75rem] break-words">
            {member.specialization}
          </p>
        ) : (
          <div className="mt-2 min-h-[2.75rem]" aria-hidden="true" />
        )}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-100 shrink-0">
        <Link
          href={`/faculty/staff/${member.slug}`}
          className="t-press t-focus inline-flex items-center justify-between w-full text-sm font-semibold text-navy-800 hover:text-navy-950"
        >
          <span>View profile</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function FacultySection({ id, title, members, gridClass }) {
  if (members.length === 0) return null;

  return (
    <section aria-labelledby={id} className="space-y-6">
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <h2
          id={id}
          className="text-xl sm:text-2xl font-bold font-serif text-navy-950 tracking-tight"
        >
          {title}
        </h2>
        <span className="text-xs font-semibold text-navy-800 bg-navy-50 border border-navy-100 px-2.5 py-1 rounded-md tabular-nums">
          {members.length} {members.length === 1 ? "member" : "members"}
        </span>
      </div>

      <div className={`grid gap-4 ${gridClass}`}>
        {members.map((member) => (
          <FacultyCard key={member.slug} member={member} />
        ))}
      </div>
    </section>
  );
}

export default function Faculty() {
  const [active, setActive] = useState("all");

  const teachingMembers = useMemo(
    () => FACULTY.filter((m) => m.category === "teaching"),
    []
  );
  const nonTeachingMembers = useMemo(
    () => FACULTY.filter((m) => m.category === "non-teaching"),
    []
  );

  const showTeaching = active === "all" || active === "teaching";
  const showNonTeaching = active === "all" || active === "non-teaching";
  const hasAny =
    (showTeaching && teachingMembers.length > 0) ||
    (showNonTeaching && nonTeachingMembers.length > 0);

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

      {/* Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-12">
        {showTeaching && (
          <FacultySection
            id="teaching-faculty-heading"
            title="Teaching Faculty"
            members={teachingMembers}
            gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
          />
        )}

        {showNonTeaching && (
          <FacultySection
            id="non-teaching-staff-heading"
            title="Non-Teaching Staff"
            members={nonTeachingMembers}
            gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        )}

        {!hasAny && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
            No faculty members found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
