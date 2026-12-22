import Link from "next/link";
import { ArrowRight, BookOpen, Gavel, ReceiptText, Scale, ScrollText, Users } from "lucide-react";

export const metadata = {
  title: "Academics | Shri Shivajirao Nagawade Law College",
  description:
    "Explore academic programmes, moot court training, law library, committees, syllabus, and fees structure at SSNLC.",
};

const ACADEMIC_SECTIONS = [
  {
    title: "LL.B. (3 Years)",
    description: "Bar Council of India approved 6-semester degree programme.",
    href: "/courses/LLB",
    icon: Scale,
  },
  {
    title: "LL.M. (2 Years)",
    description: "Postgraduate legal studies focused on research and specialization.",
    href: "/courses/LLM",
    icon: BookOpen,
  },
  {
    title: "Diploma in Cyber Law",
    description: "Focused diploma addressing digital governance and cyber regulation.",
    href: "/courses/CyberLaw",
    icon: ScrollText,
  },
  {
    title: "Moot Court Hall",
    description: "Simulated courtroom training, drafting, and advocacy competitions.",
    href: "/academics/moot-court",
    icon: Gavel,
  },
  {
    title: "Law Library",
    description: "Textbooks, bare acts, journals, and dedicated reading space.",
    href: "/academics/resources/library",
    icon: BookOpen,
  },
  {
    title: "Committees",
    description: "IQAC, CDC, Anti-Ragging, Women Cell, Grievance, and Student Council.",
    href: "/academics/resources/committes",
    icon: Users,
  },
  {
    title: "Syllabus",
    description: "Semester-wise SPPU syllabus references and downloadable PDFs.",
    href: "/academics/departments/syllabus",
    icon: ScrollText,
  },
  {
    title: "Fees Structure",
    description: "Interactive reference estimator for applicable fee categories.",
    href: "/academics/fees",
    icon: ReceiptText,
  },
];

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-navy-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-navy-900">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            Academics
          </h1>
          <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Programmes, clinical legal facilities, syllabus resources, and institutional committees at Shri Shivajirao Nagawade Law College.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACADEMIC_SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="t-press t-focus group bg-white hover:bg-slate-50 border border-slate-200 hover:border-navy-700/40 rounded-xl p-6 flex flex-col justify-between transition-colors duration-fast ease-ui-out"
              >
                <div>
                  <Icon className="w-5 h-5 text-navy-800 mb-4" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-navy-950 mb-1.5">{item.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 group-hover:text-navy-950">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
