import React from "react";
import ImportantLinks from "@/components/Home/ImportantLinks/ImportantLinks";

export const metadata = {
  title: "Important Links | Shri Shivajirao Nagawade Law College",
  description:
    "Official university portals, examination forms, timetables, and downloadable student documents for SSNLC.",
};

export default function ImportantLinksPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <ImportantLinks />
    </div>
  );
}
