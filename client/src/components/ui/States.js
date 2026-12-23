import { AlertCircle, Inbox } from "lucide-react";

export function EmptyState({ title, children, action }) {
  return (
    <div className="card fade-in border-dashed px-6 py-12 text-center">
      <Inbox className="mx-auto mb-3 h-8 w-8 text-slate-400" aria-hidden="true" />
      <p className="font-serif text-lg font-bold">{title}</p>
      {children && <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
      <span className="flex min-w-0 items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {message}
      </span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="min-h-[40px] px-2 font-semibold underline underline-offset-2">
          Try again
        </button>
      )}
    </div>
  );
}

export function CardSkeletons({ count = 6, className = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", media = false }) {
  return (
    <div className={className} role="status">
      <span className="sr-only">Loading</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card space-y-3 p-5" aria-hidden="true">
          {media && <div className="skeleton aspect-[4/3] w-full" />}
          <div className="skeleton h-5 w-3/4" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
