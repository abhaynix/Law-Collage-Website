import Link from "next/link";
import { Mail, ExternalLink, ArrowLeft } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import DeveloperPhoto from "./DeveloperPhoto";

export const metadata = {
  title: "Developer | Shri Shivajirao Nagawade Law College",
  description:
    "Meet the developer behind the Shri Shivajirao Nagawade Law College (SSNLC) website.",
};

const DEVELOPER = {
  name: "Mr. Jadhav A. A.",
  initials: "AJ",
  role: "Full Stack Developer",
  email: "abhayyy.dev@gmail.com",
  github: "https://github.com/abhaynix",
  linkedin: "https://www.linkedin.com/in/abhay-jadhav-56a623309/",
  instagram: "https://www.instagram.com/dev.abhayyy/",
  photo: "https://ik.imagekit.io/sk67opnzi/images/developers/abhay.jpg?v=20261223",
  experience: "3 years",
};

const SOCIAL_LINKS = [
  {
    key: "email",
    label: "Email",
    handle: DEVELOPER.email,
    href: `mailto:${DEVELOPER.email}`,
    icon: Mail,
    external: false,
  },
  {
    key: "github",
    label: "GitHub",
    handle: "github.com/abhaynix",
    href: DEVELOPER.github,
    icon: FaGithub,
    external: true,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "Mr. Jadhav A. A.",
    href: DEVELOPER.linkedin,
    icon: FaLinkedin,
    external: true,
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@dev.abhayyy",
    href: DEVELOPER.instagram,
    icon: FaInstagram,
    external: true,
  },
];

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Institutional Header */}
      <header className="bg-navy-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-navy-900">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            Developer
          </h1>
          <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Built and maintained for Shri Shivajirao Nagawade Law College, Shrigonda.
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        {/* Profile Card */}
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <DeveloperPhoto
              src={DEVELOPER.photo}
              alt={DEVELOPER.name}
              initials={DEVELOPER.initials}
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
                  {DEVELOPER.name}
                </h2>
                <span className="text-sm font-medium text-slate-600 tabular-nums">
                  {DEVELOPER.experience} experience
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-navy-800">
                {DEVELOPER.role}
              </p>
            </div>
          </div>

          {/* Contact & Links Row */}
          <div className="border-t border-slate-200 bg-slate-50 px-6 sm:px-8 py-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Connect
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map(({ key, label, handle, href, icon: Icon, external }) => (
                <li key={key}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="t-focus group flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white hover:border-navy-700/40 hover:bg-navy-50/40 px-3.5 py-2.5 transition-colors duration-fast ease-ui-out"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className="w-4 h-4 text-navy-800 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-navy-950 leading-tight">
                          {label}
                        </span>
                        <span className="block text-xs text-slate-600 truncate mt-0.5">
                          {handle}
                        </span>
                      </span>
                    </span>
                    {external && (
                      <ExternalLink
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-navy-800 shrink-0 transition-colors duration-fast ease-ui-out"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Project Attribution & Back Link */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 text-sm text-slate-600">
          <p>Computer Dept. (SGP), Batch 2024–25</p>
          <Link
            href="/"
            className="t-focus t-press inline-flex items-center gap-1.5 font-medium text-navy-800 hover:text-navy-950 w-fit rounded-md py-1"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
