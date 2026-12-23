import Link from "next/link";
import SmartImage from "@/components/ui/SmartImage";

const initials = (name) => name.replace(/^(Dr|Mr|Mrs|Ms|Prof|Shri|Smt)\.?\s+/i, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("");

export default function FacultyCard({ member }) {
  return (
    <article className="card card-link fade-in relative flex gap-4 p-4 sm:flex-col sm:items-center sm:p-6 sm:text-center">
      <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-slate-100 sm:h-28 sm:w-28">
        <SmartImage src={member.image} alt={member.name} sizes="112px" className="object-cover object-top" fallback={<span className="font-serif text-2xl font-bold">{initials(member.name)}</span>} />
      </span>
      <div className="min-w-0 sm:w-full">
        <h2 className="text-base font-bold leading-snug sm:text-lg">
          {/* One link stretched over the card keeps a single, large target */}
          <Link href={`/faculty/staff/${member.slug}`} className="after:absolute after:inset-0">{member.name}</Link>
        </h2>
        <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{member.role}</p>
        {member.specialization && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{member.specialization}</p>}
      </div>
    </article>
  );
}
