"use client";

import "flowbite";
import React from "react";
import Link from "next/link";
import { Carousel } from "flowbite-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import "./Carousel.css";

const manualCarouselImages = [
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo2.png",
    alt: "Shri Shivajirao Nagawade Law College campus view",
    caption: "Shri Shivajirao Nagawade Law College",
    description: "Accessible, practice-oriented legal education in Shrigonda, Ahilyanagar.",
  },
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_9_.png",
    alt: "Moot Court Hall at SSNLC",
    caption: "Dedicated Moot Court Hall",
    description: "Hands-on courtroom advocacy, drafting, and trial simulation.",
  },
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_2_.png",
    alt: "Law Library at SSNLC",
    caption: "Comprehensive Law Library",
    description: "Bare acts, case reporters, and curated legal research resources.",
  },
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/collegepic_1_.jpg",
    alt: "Interactive classroom at SSNLC",
    caption: "Guided Academic Mentorship",
    description: "Close faculty support focused on constitutional clarity and ethics.",
  },
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo8.jpg",
    alt: "College events and activities",
    caption: "Vibrant Campus Life",
    description: "Constitution Day readings, legal aid camps, and student programmes.",
  },
  {
    ImageLink: "https://ik.imagekit.io/sk67opnzi/images/carousel/photo9.jpg",
    alt: "SSNLC faculty members",
    caption: "Experienced Faculty",
    description: "Learn from scholars and practitioners committed to the rule of law.",
  },
];

export function CarouselCompo() {
  return (
    <div className="relative h-[52vh] min-h-[340px] max-h-[580px] w-full bg-navy-950">
      <Carousel
        slideInterval={5500}
        indicators={true}
        leftControl={
          <span
            aria-label="Previous slide"
            className="t-press hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-navy-950/70 hover:bg-navy-950 text-white border border-white/20"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </span>
        }
        rightControl={
          <span
            aria-label="Next slide"
            className="t-press hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-navy-950/70 hover:bg-navy-950 text-white border border-white/20"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </span>
        }
      >
        {manualCarouselImages.map((image, index) => (
          <div key={image.ImageLink} className="relative h-full w-full">
            <Image
              src={image.ImageLink}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/10" />
            <div className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-2xl text-white">
                  {index === 0 ? (
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif leading-tight tracking-tight">
                      {image.caption}
                    </h1>
                  ) : (
                    <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif leading-tight tracking-tight">
                      {image.caption}
                    </h2>
                  )}
                  <p className="mt-2.5 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                    {image.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/academics/AdmissionProcedure"
                      className="t-press t-focus inline-flex items-center gap-2 bg-white text-navy-950 hover:bg-slate-100 text-sm font-semibold px-4 py-2.5 rounded-lg"
                    >
                      <span>Admissions</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/notice-board"
                      className="t-press t-focus inline-flex items-center gap-2 bg-navy-950/60 hover:bg-navy-950/80 text-white border border-white/30 text-sm font-semibold px-4 py-2.5 rounded-lg"
                    >
                      <span>Notice Board</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
