import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold text-[var(--accent)]">404</p>
      <h1 className="section-title mt-2">Page not found</h1>
      <p className="lede">This page may have moved. The links below cover what most visitors look for.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/notice-board" className="btn btn-secondary">Notice Board</Link>
        <Link href="/contact" className="btn btn-secondary">Contact</Link>
      </div>
    </div>
  );
}
