"use client"
import React, { useState, useEffect } from 'react';
import { CardSkeletons } from '@/components/ui/States';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export default function ImportantLinks() {
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/important-links`);
        if (!response.ok) throw new Error(`Failed to fetch important links: ${response.status}`);

        const data = await response.json();
        
        setLinks(data.links || []);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching important links:', error);
        setError('The latest links could not be loaded.');
        setIsLoading(false);
      }
    };

    fetchLinks();
  }, []);

  // Fallback links in case the API fails or for initial development
  const fallbackLinks = [
    {
      _id: '1',
      title: 'Academic Calendar',
      url: '/documents/academic-calendar.pdf',
      isExternal: false,
      icon: 'calendar'
    },
    {
      _id: '2',
      title: 'Document for Admission Form',
      url: '/documents/admission-form-document.pdf',
      isExternal: false,
      icon: 'document'
    },
    {
      _id: '3',
      title: 'Academic Banks of Credits',
      url: 'https://www.abc.gov.in',
      isExternal: true,
      icon: 'bank'
    },
    {
      _id: '4',
      title: 'University Exam Form',
      url: 'https://exam.unipune.ac.in',
      isExternal: true,
      icon: 'form'
    },
    {
      _id: '5',
      title: 'University Exam Timetables',
      url: 'https://timetable.unipune.ac.in',
      isExternal: true,
      icon: 'clock'
    },
    {
      _id: '6',
      title: 'Ph. D. Interview Result',
      url: '/documents/phd-interview-result.pdf',
      isExternal: false,
      icon: 'result'
    }
  ];

  const displayLinks = links.length > 0 ? links : fallbackLinks;

  // Function to get icon based on link type
  const getLinkIcon = (link) => {
    const iconMap = {
      calendar: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      document: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      bank: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      ),
      form: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      clock: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      result: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      default: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    };

    if (link.icon && iconMap[link.icon]) {
      return iconMap[link.icon];
    }
    return iconMap.default;
  };

  return (
    <section aria-labelledby="links-heading" className="section">
      <div className="shell">
        <h2 id="links-heading" className="section-title">Important Links</h2>
        <p className="lede">Forms, timetables and university resources for students.</p>
        <div className="mt-8">
          {isLoading ? (
            <CardSkeletons count={6} />
          ) : (
            <>
              {error && <p role="alert" className="mb-4 text-sm text-amber-900">{error} Showing the standard university links.</p>}
              <ul className="fade-in grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(error ? fallbackLinks.filter((l) => l.isExternal) : displayLinks).map((link) => {
                  const pdf = !link.isExternal && link.url.endsWith('.pdf');
                  return (
                    <li key={link._id} className="min-w-0">
                      <a href={link.url} {...(link.isExternal || pdf ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card card-link flex h-full items-center gap-3 p-4">
                        <span className="shrink-0 text-[var(--accent)]" aria-hidden="true">{getLinkIcon(link)}</span>
                        <span className="min-w-0 flex-1 text-sm font-semibold [overflow-wrap:anywhere]">{link.title}</span>
                        <span className="shrink-0 text-xs font-medium text-slate-600">{pdf ? 'PDF' : link.isExternal ? 'External' : ''}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
