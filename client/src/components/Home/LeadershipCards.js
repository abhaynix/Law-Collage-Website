"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedElement from "@/components/Common/Animation/AnimatedElement";

const leaders = [
  {
    id: "founder",
    name: "Hon'ble Shri Shivajirao (Bapu) Nagawade",
    title: "Founder (Late)",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/bapu.jpg",
    description:
      "A visionary statesman, former Member of the Legislative Assembly (MLA), and President of the Maharashtra State Cooperative Sugar Association who championed rural education.",
    link: "/academics/leadership/founder",
  },
  {
    id: "president",
    name: "Shri Rajendra (Dada) Nagawade",
    title: "President",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/dada.jpg",
    description:
      "Chairman of Sahakarmaharshi Shivajirao Narayanrao Nagawade Cooperative Sugar Factory Ltd. and Member of the Maharashtra State Board of Higher Secondary Education, Pune.",
    link: "/academics/leadership/president",
  },
  {
    id: "secretary",
    name: "Mrs. Anuradha (Tai) Nagawade",
    title: "Secretary",
    image: "https://ik.imagekit.io/sk67opnzi/images/founder/vahini.jpg",
    description:
      "District President of the Ahmednagar Mahila Congress Committee and Chairperson of the Women Welfare and Child Development Committee, Zilla Parishad, Ahmednagar.",
    link: "/academics/leadership/secretary",
  },
];

export default function LeadershipCards() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedElement>
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            Our Leadership
          </h2>
          <p className="mt-2 text-slate-600 text-[15px] sm:text-base">
            Guiding Tuljabhavani Seva Pratishthan&apos;s Shri Shivajirao Nagawade Law College.
          </p>
        </div>
      </AnimatedElement>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leaders.map((leader, index) => (
          <AnimatedElement key={leader.id} delay={index * 40}>
            <article className="h-full bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-20 h-20 shrink-0 rounded-full overflow-hidden border border-slate-300 bg-white">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-navy-950 leading-snug break-words">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brass-700 mt-1">
                      {leader.title}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {leader.description}
                </p>
              </div>
              <Link
                href={leader.link}
                className="t-press t-focus mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 w-fit"
              >
                <span>Read profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          </AnimatedElement>
        ))}
      </div>
    </div>
  );
}
