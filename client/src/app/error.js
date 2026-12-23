"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <div role="alert" className="shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <h1 className="section-title">Something went wrong</h1>
      <p className="lede">This page could not be displayed. Try again, or return to the home page.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => reset()} className="btn btn-primary">Try again</button>
        <Link href="/" className="btn btn-secondary">Home</Link>
      </div>
    </div>
  );
}
