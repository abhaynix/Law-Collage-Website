import { CardSkeletons } from "@/components/ui/States";

/** Route-level placeholder shaped like a page header plus cards, so nothing jumps on load. */
export default function PageLoading() {
  return (
    <div className="min-h-screen">
      <div className="border-b bg-[var(--wash)] py-10 sm:py-14" aria-hidden="true">
        <div className="shell space-y-3">
          <div className="skeleton h-9 w-2/3 max-w-sm" />
          <div className="skeleton h-4 w-full max-w-xl" />
        </div>
      </div>
      <div className="shell section">
        <CardSkeletons />
      </div>
    </div>
  );
}
