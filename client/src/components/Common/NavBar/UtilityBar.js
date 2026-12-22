import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

const focusRing =
  "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function UtilityBar() {
  return (
    <div className="w-full bg-navy-950 text-xs text-white">
      <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-center gap-4 px-3 sm:px-4 md:justify-between">
        <p className="hidden whitespace-nowrap md:block xl:hidden">
          SPPU Affiliated | BCI Approved | CET Code: 2603010812
        </p>
        <p className="hidden whitespace-nowrap xl:block">
          Affiliated to Savitribai Phule Pune University | Approved by Bar Council of India (BCI) | CET Code:
          2603010812
        </p>
        <ul className="flex items-center divide-x divide-white/35 whitespace-nowrap">
          <li className="pr-3">
            <a href="tel:+919404449696" className={`flex items-center gap-1.5 py-1 hover:underline ${focusRing}`}>
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              +91 94044 49696
            </a>
          </li>
          <li className="pl-3 sm:pr-3">
            <Link
              href="/academics/AdmissionProcedure"
              className={`block bg-crimson-700 px-2 py-1 font-semibold hover:bg-crimson-800 ${focusRing}`}
            >
              Admissions Open
            </Link>
          </li>
          <li className="hidden pl-3 sm:block">
            <Link href="/contact" className={`block py-1 hover:underline ${focusRing}`}>
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
