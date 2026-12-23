import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export const metadata = { title: "Academics" };

const LINKS = [
  ["LL.B. (3 years)", "/courses/LLB", "Curriculum, eligibility and careers."],
  ["LL.M.", "/courses/LLM", "Postgraduate study in law."],
  ["Cyber Law", "/courses/CyberLaw", "Certificate course details."],
  ["Admission procedure", "/academics/AdmissionProcedure", "Eligibility, steps and documents."],
  ["Fee structure", "/academics/fees", "Fee categories and total."],
  ["Syllabus", "/academics/departments/syllabus", "LL.B. rules and syllabus."],
  ["Library", "/academics/resources/library", "Books, journals and reading room."],
  ["Moot Court", "/academics/moot-court", "Advocacy practice for students."],
];

export default function AcademicsPage() {
  return (
    <>
      <PageHeader title="Academics">Programmes, admission and study resources.</PageHeader>
      <ul className="shell section grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LINKS.map(([title, href, text]) => (
          <li key={href}>
            <Link href={href} className="card card-link block h-full p-5">
              <span className="block font-bold">{title}</span>
              <span className="mt-1 block text-sm text-slate-600">{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
