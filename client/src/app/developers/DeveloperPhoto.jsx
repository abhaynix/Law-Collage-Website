"use client";

import { useState } from "react";
import Image from "next/image";

export default function DeveloperPhoto({ src, alt, initials }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl bg-navy-900 text-white flex items-center justify-center text-3xl font-serif font-bold tracking-tight select-none shrink-0"
      >
        {initials}
      </div>
    );
  }

  return (
    <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 640px) 144px, 112px"
        className="object-cover object-top"
        onError={() => setFailed(true)}
        priority
      />
    </div>
  );
}
