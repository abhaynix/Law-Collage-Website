"use client";

import { useState } from "react";
import Link from "next/link";
import SmartImage from "@/components/ui/SmartImage";

const BASE = "https://ik.imagekit.io/sk67opnzi/images/carousel";
const PHOTOS = [
  { src: `${BASE}/collegepic_1_.jpg`, label: "Campus" },
  { src: `${BASE}/collegepic_9_.png`, label: "Moot Court Hall" },
  { src: `${BASE}/collegepic_2_.png`, label: "Law Library" },
  { src: `${BASE}/photo8.jpg`, label: "Campus life" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const photo = PHOTOS[index];

  return (
    <section className="section">
      <div className="shell grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div className="min-w-0">
          <div className="eyebrow-rule" />
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Legal education rooted in Shrigonda</h1>
          <p className="lede">LL.B., LL.M. and a Diploma in Cyber Law, affiliated with Savitribai Phule Pune University.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="beam rounded-md">
              <Link href="/academics/Enquiry" className="btn btn-primary">Apply now</Link>
            </span>
            <Link href="/academics/AdmissionProcedure" className="btn btn-secondary">Admission procedure</Link>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
            <SmartImage key={photo.src} src={photo.src} alt={photo.label} priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Campus photographs">
            {PHOTOS.map((p, i) => (
              <button key={p.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className="chip">{p.label}</button>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
