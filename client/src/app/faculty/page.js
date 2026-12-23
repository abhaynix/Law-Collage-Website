"use client";

import { useState } from "react";
import FacultyCard from "@/components/FacultyCard";
import PageHeader from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/States";
import { FACULTY } from "@/data/faculty";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "teaching", label: "Teaching Faculty" },
  { key: "non-teaching", label: "Non-Teaching Staff" },
];

export default function Faculty() {
  const [active, setActive] = useState("all");
  const members = active === "all" ? FACULTY : FACULTY.filter((m) => m.category === active);

  return (
    <div className="min-h-screen">
      <PageHeader title="Faculty and Staff">The people who teach and run the college.</PageHeader>
      <div className="shell section">
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Staff category">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" aria-pressed={active === f.key} onClick={() => setActive(f.key)} className="chip">{f.label}</button>
          ))}
        </div>
        {members.length ? (
          <div key={active} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => <FacultyCard key={m.slug} member={m} />)}
          </div>
        ) : (
          <EmptyState title="No staff listed">No one is listed in this category yet.</EmptyState>
        )}
      </div>
    </div>
  );
}
