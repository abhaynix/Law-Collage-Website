"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
const FALLBACK = "Welcome to Shri Shivajirao Nagawade Law College. Check the notice board for updates.";

/** Shows one announcement at a time so long and Marathi text can wrap and be read. */
export default function ScrollingAnnouncements() {
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/announcements`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`Status ${res.status}`))))
      .then((data) => data.success && setItems(data.announcements.filter((a) => a.text)))
      .catch((err) => console.error("Error fetching announcements:", err));
  }, []);

  useEffect(() => {
    if (paused || hovered || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [paused, hovered, items.length]);

  const text = items[index % items.length]?.text ?? FALLBACK;

  return (
    <aside aria-label="Announcements" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} className="border-b border-[#ead9b8] bg-[var(--accent-wash)]">
      <div className="shell flex min-h-[48px] items-center gap-3 py-1.5 text-sm">
        <Link href="/notice-board" className="min-w-0 flex-1 font-medium hover:underline">
          <span key={text} className="fade-in line-clamp-2">{text}</span>
        </Link>
        {items.length > 1 && (
          <>
            <span className="shrink-0 text-xs tabular-nums text-slate-600">{(index % items.length) + 1}/{items.length}</span>
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Resume announcements" : "Pause announcements"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md">
              {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
