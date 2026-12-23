"use client";

import React from 'react';
import Link from 'next/link';
import PhotoGrid from '@/components/Gallery/PhotoGrid';
import PageHeader from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/States';

export default function EventPageTemplate({ 
  title, 
  subtitle, 
  date, 
  images, 
  description, 
  highlights, 
  significance 
}) {
  return (
    <article className="min-h-screen">
      <PageHeader
        title={title}
        actions={<Link href="/events" className="btn btn-secondary">Back to Events</Link>}
      >
        {[subtitle, date].filter(Boolean).join(" · ")}
      </PageHeader>
      <div className="shell section">
        {images?.length ? (
          <PhotoGrid images={images} className="grid gap-4 sm:grid-cols-2" />
        ) : (
          <EmptyState title="No photographs yet">Photographs from this event have not been added.</EmptyState>
        )}
        <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="min-w-0">
            <h2 className="section-title">About the event</h2>
            <p className="mt-4 break-words leading-7 text-slate-700">{description}</p>
            {significance && (
              <>
                <h2 className="mt-8 text-xl font-bold">Significance</h2>
                <p className="mt-3 break-words leading-7 text-slate-700">{significance}</p>
              </>
            )}
          </div>
          {highlights?.length > 0 && (
            <aside className="card h-fit p-5">
              <h2 className="text-lg font-bold">Highlights</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
}
