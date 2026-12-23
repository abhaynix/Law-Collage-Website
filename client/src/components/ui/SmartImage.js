"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

/** next/image that fills its positioned parent, with a skeleton and a readable fallback. */
export default function SmartImage({ src, alt, className = "", fallback, ...props }) {
  const [state, setState] = useState(src ? "loading" : "error");
  const ref = useRef(null);

  useEffect(() => {
    // The image can finish (or fail) before React attaches its handlers
    const img = ref.current;
    if (!src) setState("error");
    else if (img?.complete) setState(img.naturalWidth ? "ready" : "error");
    else setState("loading");
  }, [src]);

  if (state === "error") {
    return (
      <div role="img" aria-label={alt} className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-slate-100 p-2 text-center text-slate-600">
        {fallback ?? (
          <>
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="line-clamp-2 text-xs">{alt}</span>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      {state === "loading" && <span className="skeleton absolute inset-0" aria-hidden="true" />}
      <Image
        ref={ref}
        src={src}
        alt={alt}
        fill
        {...props}
        className={`${className} transition-opacity ${state === "ready" ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setState("ready")}
        onError={() => setState("error")}
      />
    </>
  );
}
