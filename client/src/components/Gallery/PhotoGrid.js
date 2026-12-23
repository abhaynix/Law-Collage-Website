"use client";

import { useState } from "react";
import SmartImage from "@/components/ui/SmartImage";
import Lightbox from "./Lightbox";

export default function PhotoGrid({ images, className = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" }) {
  const [index, setIndex] = useState(null);
  return (
    <>
      <ul className={`fade-in ${className}`}>
        {images.map((image, i) => (
          <li key={image.src}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open ${image.alt}`} className="card card-link group relative block aspect-[4/3] w-full overflow-hidden">
              <SmartImage src={image.src} alt={image.alt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover group-hover:scale-[1.03] [transition-property:opacity,transform]" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} onChange={setIndex} />
    </>
  );
}
