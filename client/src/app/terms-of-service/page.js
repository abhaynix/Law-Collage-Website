import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Shri Shivajirao Nagawade Law College",
  description:
    "Terms governing the use of the official Shri Shivajirao Nagawade Law College website (ssnlc.in).",
};

const SECTIONS = [
  {
    title: "Institutional Information",
    body: "The content on ssnlc.in is published for general informational purposes regarding academic programs, admissions, notices, events, and faculty at Shri Shivajirao Nagawade Law College.",
  },
  {
    title: "Accuracy and Official Records",
    body: "While we strive to keep schedules, fee structures, and notices accurate and current, official circulars issued by the College Office, Savitribai Phule Pune University, Bar Council of India, and the Maharashtra State CET Cell always take precedence.",
  },
  {
    title: "Fee Summaries",
    body: "Any fee calculator or printable fee summary on this website is strictly for estimation and reference. It does not constitute an official fee receipt or confirmation of admission.",
  },
  {
    title: "Permitted Use",
    body: "Visitors may view, download, and print public notices, syllabi, and brochures for personal educational use. Unauthorized alteration, scraping, or misuse of administrative systems is strictly prohibited.",
  },
  {
    title: "Contact",
    body: "If you notice inaccurate information or have questions regarding these terms, please reach out to snlawcollegeshrigonda@gmail.com.",
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="t-focus inline-flex items-center gap-1.5 text-sm font-medium text-navy-800 hover:text-navy-950 mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Link>

        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6 text-navy-800 shrink-0" aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
              Terms of Service
            </h1>
          </div>
          <p className="text-sm text-slate-500 mb-8 pb-6 border-b border-slate-200">
            Shri Shivajirao Nagawade Law College, Shrigonda (ssnlc.in)
          </p>

          <div className="space-y-7">
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-semibold text-navy-900 mb-2">
                  {section.title}
                </h2>
                <p className="text-slate-700 leading-relaxed text-[15px] max-w-[72ch]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
