"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SmartImage from "@/components/ui/SmartImage";
import { EmptyState } from "@/components/ui/States";

const formatDate = (value) => new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Complete list of events for 2024-25
const eventsData = [
  {
    id: 1,
    title: "Students Induction Program",
    date: "2024-09-26",
    description: "The Student Induction Program for the academic year 2024–25 welcomed first-year LL.B. students, featuring Chief Guest Satishchandra Suryavanshi and esteemed guests from Shrigonda Bar Association.",
    image: "https://ik.imagekit.io/sk67opnzi/images/student-induction/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/1.jpg",
    slug: "student-induction-program",
    buttonLabel: "View Details",
    buttonLink: "/events/1Student-induction",
    category: "Academic"
  },
  {
    id: 2,
    title: "Constitution Day",
    date: "2024-11-26",
    description: "Constitution Day was celebrated with active participation from students and teachers, featuring speeches, readings, and discussions on constitutional values.",
    image: "https://ik.imagekit.io/sk67opnzi/images/constitution-day/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/2.jpg",
    slug: "constitution-day",
    buttonLabel: "View Event",
    buttonLink: "/events/constitution-day",
    category: "Academic"
  },
  {
    id: 3,
    title: "Savitribai Phule Jayanti",
    date: "2025-01-03",
    description: "Celebration honoring India's first female teacher and social reformer, featuring speeches and activities highlighting her contributions to women's education and social justice.",
    image: "https://ik.imagekit.io/sk67opnzi/images/savitribai-phule-jayanti/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/3.jpg",
    slug: "savitribai-phule-jayanti",
    buttonLabel: "View Celebration",
    buttonLink: "/events/savitribai-phule-jayanti",
    category: "Cultural"
  },
  {
    id: 4,
    title: "Appointment of Students Council 2024-25",
    date: "2025-01-15",
    description: "Appointment ceremony of the Student Council with Shoyeb Khan as Student Representative, Pooja Bendre as Women's Student Representative, and Ashwin Waghmare as Cultural Representative.",
    image: "/images/Appointment-of-Students-Council/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/4.jpg",
    slug: "student-council-appointment",
    buttonLabel: "View Ceremony",
    buttonLink: "/events/Appointment-of-Students-Council",
    category: "Academic"
  },
  {
    id: 5,
    title: "Shri Shivajirao Nagawade Jayanti",
    date: "2025-01-18",
    description: "Rally and celebration honoring the legacy of Shri Shivajirao Nagawade, featuring student and staff participation in various commemorative activities.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Shri-Shivajirao-Nagawade-Jayanti/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/5.jpg",
    slug: "shivajirao-nagawade-jayanti",
    buttonLabel: "View Celebration",
    buttonLink: "/events/Shri-Shivajirao-Nagawade-Jayanti",
    category: "Cultural"
  },
  {
    id: 6,
    title: "Republic Day",
    date: "2025-01-26",
    description: "Patriotic celebration graced by Amol Nagawade and Principal Anjula Chowbe, highlighting the importance of the Constitution and democratic values.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Republic-Day/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/6.jpg",
    slug: "republic-day",
    buttonLabel: "View Celebration",
    buttonLink: "/events/Republic-Day",
    category: "Cultural"
  },
  {
    id: 7,
    title: "Picnic To Alibaug",
    date: "2025-02-06",
    description: "Two-day educational excursion to Alibaug, combining visits to scenic beaches and historical sites with group activities for students and faculty.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Picnic-To-Alibaug/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/7.jpg",
    slug: "picnic-to-alibaug",
    buttonLabel: "View Trip",
    buttonLink: "/events/Picnic-To-Alibaug",
    category: "Cultural"
  },
  {
    id: 8,
    title: "Shiv Jayanti Celebration",
    date: "2025-02-19",
    description: "Celebration of Chhatrapati Shivaji Maharaj's birth anniversary with guest Amol Nagawade and faculty members, featuring speeches and cultural performances.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Shiv-Jayanti-Celebration/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/8.jpg",
    slug: "shiv-jayanti",
    buttonLabel: "View Event",
    buttonLink: "/events/Shiv-Jayanti-Celebration",
    category: "Cultural"
  },
  {
    id: 9,
    title: "Traditional Day",
    date: "2025-03-01",
    description: "Students and faculty celebrated Traditional Day wearing traditional attire, showcasing India's rich cultural diversity through performances and activities.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Traditional_Day/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/9.jpg",
    slug: "traditional-day",
    buttonLabel: "View Celebration",
    buttonLink: "/events/Traditional-Day",
    category: "Cultural"
  },
  {
    id: 10,
    title: "Bollywood Day",
    date: "2025-03-02",
    description: "Fun-filled celebration with students dressed as iconic Bollywood characters, featuring music, dance, and entertainment activities.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Bollywood-day/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/10.jpg",
    slug: "bollywood-day",
    buttonLabel: "View Event",
    buttonLink: "/events/Bollywood-day",
    category: "Cultural"
  },
  {
    id: 11,
    title: "Mismatch Day",
    date: "2025-03-03",
    description: "Creative and fun-filled day where students showcased their quirky fashion sense through mismatched outfits.",
    image: "https://ik.imagekit.io/sk67opnzi/images/Mismatch-Day/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/11.jpg",
    slug: "mismatch-day",
    buttonLabel: "View Event",
    buttonLink: "/events/Mismatch-Day",
    category: "Cultural"
  },
  {
    id: 12,
    title: "Women's Day Celebration",
    date: "2025-03-08",
    description: "International Women's Day celebration featuring thought-provoking speeches, cultural performances, and activities promoting women's empowerment.",
    image: "/images/Women's-Day-Celebration/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/12.jpg",
    slug: "womens-day",
    buttonLabel: "View Celebration",
    buttonLink: "/events/womens-day-celebration",
    category: "Cultural"
  },
  {
    id: 13,
    title: "Anuraj Youth Fest 2025",
    date: "2025-03-15",
    description: "Youth festival featuring prize distribution ceremony and inspiring guest speeches during Mahatma Phule Jayanti celebrations.",
    image: "/images/Anuraj-Youth-Fest-2025/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/13.jpg",
    slug: "anuraj-youth-fest",
    buttonLabel: "View Festival",
    buttonLink: "/events/Anuraj-Youth-Fest-2025",
    category: "Cultural"
  },
  {
    id: 14,
    title: "Shaskiya Yojna Mohotsav",
    date: "2025-03-20",
    description: "Informative event raising awareness about various government schemes through sessions, presentations, and interactive displays.",
    image: "/images/Shaskiya-Yojna-Mohotsav/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/14.jpg",
    slug: "shaskiya-yojna-mohotsav",
    buttonLabel: "View Event",
    buttonLink: "/events/Shaskiya-Yojna-Mohotsav",
    category: "Academic"
  },
  {
    id: 15,
    title: "Legal Charts Making Session",
    date: "2025-03-25",
    description: "Interactive session conducted by Prof. Sakshi Prathamshetty where students created informative legal charts combining knowledge with creativity.",
    image: "/images/LEGAL-CHARTS-MAKING-SESSION/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/16.jpg",
    slug: "legal-charts-making",
    buttonLabel: "View Session",
    buttonLink: "/events/LEGAL-CHARTS-MAKING-SESSION",
    category: "Academic"
  },
  {
    id: 16,
    title: "Ambedkar Jayanti",
    date: "2025-04-14",
    description: "Celebration commemorating Dr. B.R. Ambedkar's birth anniversary with speeches and discussions on constitutional values and social justice.",
    image: "/images/Ambedkar-Jayanti/1.jpg",
    thumbnail: "https://ik.imagekit.io/sk67opnzi/images/thumbnails/15.jpg",
    slug: "ambedkar-jayanti",
    buttonLabel: "View Celebration",
    buttonLink: "/events/Ambedkar-Jayant",
    category: "Cultural"
  }
];

const CATEGORIES = ["All", "Academic", "Cultural"];
const sorted = [...eventsData].sort((a, b) => b.date.localeCompare(a.date));

export default function EventsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const events = sorted.filter(
    (e) => (category === "All" || e.category === category) && `${e.title} ${e.description}`.toLowerCase().includes(q),
  );

  return (
    <div className="min-h-screen">
      <PageHeader title="College Events">Academic and cultural events at the college.</PageHeader>
      <div className="shell section">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input type="search" aria-label="Search events" placeholder="Search events" value={query} onChange={(e) => setQuery(e.target.value)} className="field sm:max-w-sm" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Event category">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className="chip">{c}</button>
            ))}
          </div>
        </div>
        {events.length ? (
          <div key={category} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article key={event.id} className="card card-link fade-in relative flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <SmartImage src={event.thumbnail || event.image} alt={event.title} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-[var(--accent)]">{formatDate(event.date)} · {event.category}</p>
                  <h2 className="mt-2 text-lg font-bold leading-snug">
                    <Link href={event.buttonLink} className="after:absolute after:inset-0">{event.title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title="No events match" action={<button type="button" className="btn btn-secondary" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>}>
            Try another word or category.
          </EmptyState>
        )}
      </div>
    </div>
  );
}
