"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Scale } from "lucide-react";
import Disclosure from "@/components/ui/Disclosure";
import { EmptyState, ErrorState } from "@/components/ui/States";
import { ADMISSION_PROCEDURES } from "@/data/admission-procedures";
import { formatDate, useNotices } from "@/lib/notices";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

const PROGRAMMES = [
  { slug: "llb", name: "LL.B. (3 Years)", href: "/courses/LLB" },
  { slug: "llm", name: "LL.M.", href: "/courses/LLM" },
  { slug: null, name: "Diploma in Cyber Law", href: "/courses/CyberLaw" },
];

function Tile({ title, href, linkLabel, className = "", children }) {
  return (
    <div className={`card card-link flex flex-col p-5 sm:p-6 ${className}`}>
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-3 flex-1">{children}</div>
      {href && (
        <Link href={href} className="group mt-3 inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold">
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Segmented({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)} className="chip">
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Fees() {
  const [state, setState] = useState({ status: "loading", fees: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setState({ status: "loading", fees: [] });
    fetch(`${API_BASE_URL}/fees`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error())))
      .then((d) => setState({ status: "ok", fees: d.fees || [] }))
      .catch(() => setState({ status: "error", fees: [] }));
  }, [attempt]);

  if (state.status === "loading") return <div className="space-y-2" role="status" aria-label="Loading fees"><div className="skeleton h-5" /><div className="skeleton h-5" /><div className="skeleton h-5 w-2/3" /></div>;
  if (state.status === "error") return <ErrorState message="Fees could not be loaded." onRetry={() => setAttempt((n) => n + 1)} />;
  if (!state.fees.length) return <p className="text-sm text-slate-600">No fee details are published yet.</p>;
  return (
    <dl className="fade-in divide-y divide-slate-100 text-sm">
      {state.fees.map((f) => (
        <div key={f.id} className="flex justify-between gap-4 py-2">
          <dt className="min-w-0 break-words">{f.name}</dt>
          <dd className="shrink-0 font-semibold tabular-nums">₹{Number(f.amount).toLocaleString("en-IN")}</dd>
        </div>
      ))}
    </dl>
  );
}

function Programmes() {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState("eligibility");
  const programme = PROGRAMMES[index];
  const data = ADMISSION_PROCEDURES.find((p) => p.slug === programme.slug);

  return (
    <Tile title="Programmes, eligibility and fees" href={view === "fees" ? "/academics/fees" : programme.href} linkLabel={view === "fees" ? "Full fee structure" : `About ${programme.name}`} className="lg:col-span-2">
      <Segmented label="Programme" options={PROGRAMMES.map((p, i) => ({ value: i, label: p.name }))} value={index} onChange={setIndex} />
      <div className="mt-3 flex gap-4 border-b border-slate-200 text-sm font-semibold">
        {["eligibility", "fees"].map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="min-h-[40px] border-b-2 border-transparent capitalize text-slate-600 aria-pressed:border-[var(--accent)] aria-pressed:text-[var(--ink)]">
            {v}
          </button>
        ))}
      </div>
      <div key={`${index}-${view}`} className="fade-in min-h-[8rem] pt-3">
        {view === "fees" ? (
          <>
            <Fees />
            <p className="mt-2 text-xs text-slate-600">College fee heads. Confirm the amount for your programme with the office.</p>
          </>
        ) : data?.eligibility?.length ? (
          data.eligibility.map((e) => (
            <p key={e.label} className="text-sm leading-6 text-slate-700">{e.details}</p>
          ))
        ) : (
          <p className="text-sm leading-6 text-slate-700">
            Eligibility details for this programme are not published here yet. <Link href="/contact" className="font-semibold underline">Contact the office</Link>.
          </p>
        )}
      </div>
    </Tile>
  );
}

function Notices() {
  const { notices, loading, error, reload } = useNotices();
  const [filter, setFilter] = useState("All");
  const shown = notices.filter((n) => filter === "All" || n.category === filter).slice(0, 3);
  const filters = ["All", "Admissions", "Examinations"];

  return (
    <Tile title="Latest notices" href="/notice-board" linkLabel="All notices" className="lg:row-span-2">
      <Segmented label="Filter notices" options={filters.map((f) => ({ value: f, label: f }))} value={filter} onChange={setFilter} />
      <div className="mt-3">
        {loading ? (
          <div className="space-y-4" role="status" aria-label="Loading notices">
            {[0, 1, 2].map((i) => <div key={i} className="skeleton h-14" />)}
          </div>
        ) : error && !notices.length ? (
          <ErrorState message={error} onRetry={reload} />
        ) : shown.length ? (
          <ul key={filter} className="fade-in divide-y divide-slate-100">
            {shown.map((n) => (
              <li key={n.id} className="py-3">
                <p className="text-xs text-slate-600">
                  {n.important && <span className="mr-2 font-bold text-[var(--danger)]">Pinned</span>}
                  {formatDate(n.createdAt)}
                </p>
                <p className="mt-0.5 line-clamp-2 break-words text-sm font-semibold leading-6">{n.title}</p>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No notices here">Check another category or the full board.</EmptyState>
        )}
      </div>
    </Tile>
  );
}

export default function Showcase() {
  const steps = ADMISSION_PROCEDURES.find((p) => p.slug === "llb")?.steps ?? [];
  return (
    <section aria-labelledby="explore-heading" className="section bg-[var(--wash)]">
      <div className="shell">
        <h2 id="explore-heading" className="section-title">Study at SSNLC</h2>
        <p className="lede">Programmes, the admission route, current notices and the places where you will practise.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Programmes />
          <Notices />
          <Tile title="LL.B. admission, step by step" href="/academics/AdmissionProcedure" linkLabel="Full procedure and documents" className="lg:col-span-2">
            <ol className="grid gap-2 sm:grid-cols-2">
              {steps.map((step, i) => (
                <li key={step}>
                  <Disclosure summary={<span className="text-sm">Step {i + 1}</span>}>
                    <p className="text-sm leading-6 text-slate-700">{step}</p>
                  </Disclosure>
                </li>
              ))}
            </ol>
          </Tile>
          <Tile title="Moot Court Society" href="/academics/moot-court" linkLabel="Visit the Moot Court page">
            <Scale className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-3 text-sm leading-6 text-slate-700">Simulated court proceedings and intra-college competitions that build advocacy skills, mentored by faculty.</p>
          </Tile>
          <Tile title="Law Library" href="/academics/resources/library" linkLabel="Visit the Library page">
            <BookOpen className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-3 text-sm leading-6 text-slate-700">Books, journals and legal resources for coursework and research.</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
