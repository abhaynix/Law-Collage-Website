import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Shri Shivajirao Nagawade Law College",
  description:
    "How Shri Shivajirao Nagawade Law College collects, uses, and protects information submitted through ssnlc.in.",
};

const SECTIONS = [
  {
    title: "Information We Collect",
    body: "When you submit an admission enquiry or complaint form on this website, we collect only the contact details you provide—such as your name, email address, mobile number, course preference, and message—solely to respond to your request.",
  },
  {
    title: "How We Use Your Information",
    body: "Submitted information is used by the college administrative and admissions teams to answer queries, share admission guidance, and address student or visitor grievances. We do not sell, rent, or trade personal information with third parties.",
  },
  {
    title: "Cookies and Analytics",
    body: "We use essential cookies to support secure administrative sessions and standard analytics tools to understand aggregate website traffic and improve accessibility for students and parents.",
  },
  {
    title: "External Links and Documents",
    body: "This website links to university portals (such as Savitribai Phule Pune University and the State CET Cell) and official PDF notices. External websites operate under their own privacy policies.",
  },
  {
    title: "Contact Regarding Privacy",
    body: "For any questions about how your information is handled, please contact the college office at snlawcollegeshrigonda@gmail.com or call +91 9404449696 during office hours (Mon–Sat, 10:00 AM – 5:00 PM).",
  },
];

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-6 h-6 text-navy-800 shrink-0" aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
              Privacy Policy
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
