import React from "react";
import { CarouselCompo } from "@/components/Home/Carousel/Carousel";
import AdmissionCodeAlert from "@/components/admission-code-alert";
import InstitutionalShowcase from "@/components/Home/InstitutionalShowcase";
import AdmissionPreview from "@/components/Home/AdmissionPreview";
import LeadershipCards from "@/components/Home/LeadershipCards";
import AboutCard from "@/components/About/AboutCard";
import ImportantLinks from "@/components/Home/ImportantLinks/ImportantLinks";
import Gallery from "@/components/Home/Gallery/Gallery";
import dynamic from "next/dynamic";

const LazyReachUsForm = dynamic(() => import("@/components/ReachUs/ReachUsForm"));

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* CAP Round Choice Code Alert */}
      <AdmissionCodeAlert />

      {/* Hero Section */}
      <section className="relative bg-navy-950">
        <CarouselCompo />
      </section>

      {/* Stage Show: Animated Institutional Bento Grid */}
      <InstitutionalShowcase />

      {/* Stage Show: Interactive Admission Preview */}
      <AdmissionPreview />

      {/* Leadership */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <LeadershipCards />
      </section>

      {/* About SSNLC */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <AboutCard />
      </section>

      {/* Quick Access Important Links */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <ImportantLinks />
      </section>

      {/* Photo Gallery Preview */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <Gallery />
      </section>

      {/* Admission Enquiry */}
      <section id="admission-enquiry" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazyReachUsForm />
        </div>
      </section>
    </div>
  );
}
