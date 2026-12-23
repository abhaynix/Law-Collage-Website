"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, ChevronRight } from "lucide-react";

const QUICK_LINKS = [
  { href: "/academics/AboutSSNLC", label: "About SSNLC" },
  { href: "/courses/LLB", label: "LL.B. (3 Years)" },
  { href: "/courses/LLM", label: "LL.M. (2 Years)" },
  { href: "/academics/resources/library", label: "Law Library" },
  { href: "/academics/moot-court", label: "Moot Court Hall" },
  { href: "/academics/resources/committes", label: "Committees" },
];

const RESOURCE_LINKS = [
  { href: "/notice-board", label: "Notice Board" },
  { href: "/academics/AdmissionProcedure", label: "Admission Procedure" },
  { href: "/academics/fees", label: "Fees Structure" },
  { href: "/important-links", label: "Important Links" },
  { href: "/events", label: "Events" },
  { href: "/faculty", label: "Faculty Directory" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-200 pt-14 pb-8 border-t border-navy-900">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* College Identity */}
          <div className="flex flex-col items-start min-w-0">
            <Link href="/" className="t-focus flex items-center gap-3 mb-4 rounded-lg">
              <Image
                src="https://ik.imagekit.io/sk67opnzi/images/logo.png"
                alt="SSNLC Logo"
                width={52}
                height={52}
                className="rounded-full shrink-0"
              />
              <div>
                <div className="text-lg font-bold text-white tracking-tight">SSNLC</div>
                <div className="text-xs text-slate-400">Shrigonda, Ahilyanagar</div>
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-5 max-w-xs">
              Shri Shivajirao Nagawade Law College is affiliated with Savitribai Phule Pune University and recognized by the Bar Council of India.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/ssnlc_official_?igsh=amtldmV2OXpxZmNu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="t-press t-focus bg-navy-900 hover:bg-navy-800 border border-navy-800 text-slate-200 hover:text-white p-2.5 rounded-lg"
              >
                <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.427.41a4.92 4.92 0 011.675 1.072 4.922 4.922 0 011.072 1.674c.17.457.356 1.257.41 2.427.058 1.266.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.41 2.427a4.92 4.92 0 01-1.072 1.675 4.92 4.92 0 01-1.674 1.072c-.457.17-1.257.356-2.427.41-1.266.058-1.645.069-4.85.069s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.427-.41a4.92 4.92 0 01-1.675-1.072 4.92 4.92 0 01-1.072-1.674c-.17-.457-.356-1.257-.41-2.427C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.41-2.427a4.92 4.92 0 011.072-1.675A4.92 4.92 0 015.39 2.642c.457-.17 1.257-.356 2.427-.41C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.736 0 8.332.015 7.052.072 5.773.13 4.672.387 3.758.818a6.918 6.918 0 00-2.505 1.638A6.917 6.917 0 00.818 4.96c-.43.914-.688 2.015-.746 3.295C.015 8.332 0 8.736 0 12c0 3.264.015 3.668.072 4.948.058 1.28.315 2.381.746 3.295a6.918 6.918 0 001.638 2.505 6.918 6.918 0 002.505 1.638c.914.43 2.015.688 3.295.746C8.332 23.985 8.736 24 12 24c3.264 0 3.668-.015 4.948-.072 1.28-.058 2.381-.315 3.295-.746a6.918 6.918 0 002.505-1.638 6.917 6.917 0 001.638-2.505c.43-.914.688-2.015.746-3.295.058-1.28.072-1.684.072-4.948 0-3.264-.015-3.668-.072-4.948-.058-1.28-.315-2.381-.746-3.295a6.918 6.918 0 00-1.638-2.505 6.918 6.918 0 00-2.505-1.638c-.914-.43-2.015-.688-3.295-.746C15.668.015 15.264 0 12 0z" />
                  <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zM18.406 4.594a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ssnl-college-55421836b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="t-press t-focus bg-navy-900 hover:bg-navy-800 border border-navy-800 text-slate-200 hover:text-white p-2.5 rounded-lg"
              >
                <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.23 0H1.77C.79 0 0 .774 0 1.727v20.546C0 23.225.79 24 1.77 24h20.46c.98 0 1.77-.775 1.77-1.727V1.727C24 .774 23.21 0 22.23 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.612a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zm14.887 12.84h-3.55v-5.906c0-1.408-.028-3.222-1.964-3.222-1.965 0-2.265 1.533-2.265 3.12v6.008H9.14V9h3.41v1.56h.047c.475-.9 1.635-1.85 3.365-1.85 3.6 0 4.267 2.37 4.267 5.45v6.792z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Academics */}
          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-crimson-300 mb-4 pb-2 border-b border-navy-800">
              Academics
            </h2>
            <nav aria-label="Quick links navigation">
              <ul className="space-y-2 text-sm">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="t-focus text-slate-300 hover:text-white transition-colors duration-fast ease-ui-out inline-flex items-center gap-1.5 py-0.5"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Student Resources */}
          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-crimson-300 mb-4 pb-2 border-b border-navy-800">
              Resources
            </h2>
            <nav aria-label="Important resources navigation">
              <ul className="space-y-2 text-sm">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="t-focus text-slate-300 hover:text-white transition-colors duration-fast ease-ui-out inline-flex items-center gap-1.5 py-0.5"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-crimson-300 mb-4 pb-2 border-b border-navy-800">
              Contact Us
            </h2>
            <address className="not-italic text-sm text-slate-300 space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 mt-1 shrink-0" aria-hidden="true" />
                <a
                  href="https://www.google.com/maps/place/SHRI.+SHIVAJIRAO+NAGAWADE+LAW+COLLEGE/@18.617426,74.7046267,21z/data=!4m12!1m5!3m4!2zMTjCsDM3JzAyLjYiTiA3NMKwNDInMTcuMSJF!8m2!3d18.61739!4d74.70476!3m5!1s0x3bc3430013fb6133:0x1e3583b91f87ce95!8m2!3d18.6173688!4d74.7047615!16s%2Fg%2F11xf3knvhs?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-focus leading-relaxed hover:text-white transition-colors duration-fast ease-ui-out"
                >
                  Balaji Nagar, Mandavgaon Road, MH SH 55, Shrigonda, Ahilyanagar, Maharashtra 413701
                </a>
              </div>
              <div className="flex items-start gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:snlawcollegeshrigonda@gmail.com"
                  className="t-focus hover:text-white transition-colors duration-fast ease-ui-out break-all"
                >
                  snlawcollegeshrigonda@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <a
                  href="tel:+919404449696"
                  className="t-focus hover:text-white transition-colors duration-fast ease-ui-out"
                >
                  +91 9404449696
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="t-press t-focus inline-flex items-center justify-center bg-navy-800 hover:bg-navy-700 border border-navy-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
                >
                  Contact &amp; Directions
                </Link>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-navy-900 pt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-3 text-xs sm:text-sm text-slate-400">
          <p className="text-center md:text-left">
            &copy; {currentYear} Shri Shivajirao Nagawade Law College. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/privacy-policy" className="t-focus hover:text-white transition-colors duration-fast ease-ui-out">
              Privacy Policy
            </Link>
            <span className="text-navy-700" aria-hidden="true">|</span>
            <Link href="/terms-of-service" className="t-focus hover:text-white transition-colors duration-fast ease-ui-out">
              Terms of Service
            </Link>
          </div>
          <p className="text-center md:text-right">
            Developed by{" "}
            <Link href="/developers" className="t-focus text-slate-200 font-medium hover:text-white transition-colors duration-fast ease-ui-out">
              Mr. Jadhav A. A.
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
