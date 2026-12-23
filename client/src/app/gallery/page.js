"use client";

import { useState } from "react";
import PhotoGrid from "@/components/Gallery/PhotoGrid";
import PageHeader from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/States";
import { GALLERY } from "@/data/gallery";

const FILTERS = ["All", "Campus", "Facilities", "Events"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const images = GALLERY.filter((g) => filter === "All" || g.category === filter);

  return (
    <div className="min-h-screen">
      <PageHeader title="Photo Gallery">Campus, facilities and student life.</PageHeader>
      <div className="shell section">
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Photo categories">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="chip">{f}</button>
          ))}
        </div>
        {images.length ? <PhotoGrid key={filter} images={images} /> : <EmptyState title="No photographs here yet">Choose another category.</EmptyState>}
      </div>
    </div>
  );
}
