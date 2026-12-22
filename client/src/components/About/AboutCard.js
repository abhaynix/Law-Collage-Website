"use client";

import React from "react";
import Image from "next/image";
import AnimatedElement from "@/components/Common/Animation/AnimatedElement";

const PILLARS = [
  {
    title: "Core Values",
    items: ["Justice", "Ethics", "Social Responsibility"],
  },
  {
    title: "Learning Approach",
    items: ["Personalized Mentorship", "Practical Court Training", "Legal Aid Outreach"],
  },
  {
    title: "Community Impact",
    items: ["First-Generation Learners", "Rural Access to Law", "Civic Leadership"],
  },
];

export default function AboutCard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedElement>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
            <Image
              src="https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_1_.jpg"
              alt="Shri Shivajirao Nagawade Law College campus"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight mb-4">
              About SSNLC
            </h2>
            <p className="text-slate-700 text-[15px] sm:text-base leading-relaxed max-w-[68ch]">
              Established in 2023 under the Tuljabhavani Seva Pratishthan, Shri Shivajirao Nagawade Law College (SSNLC), Shrigonda, is committed to accessible and rigorous legal education. Affiliated with Savitribai Phule Pune University and recognized by the Bar Council of India, the college serves semi-urban and rural communities with a strong grounding in constitutional principles, critical thinking, and practical courtroom training.
            </p>
            <p className="mt-4 text-slate-600 text-[15px] leading-relaxed max-w-[68ch]">
              Beyond classroom lectures, students participate in moot court exercises, legal literacy camps, court visits, guest lectures by judges and senior advocates, and supervised internships that bridge statutory study with real practice.
            </p>

            <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brass-700 mb-2.5">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedElement>
    </div>
  );
}
