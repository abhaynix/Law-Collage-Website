import Link from "next/link";
import PhotoGrid from "@/components/Gallery/PhotoGrid";
import { GALLERY } from "@/data/gallery";

export default function Gallery() {
  return (
    <section aria-labelledby="gallery-heading" className="section">
      <div className="shell">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 id="gallery-heading" className="section-title">Around the college</h2>
          <Link href="/gallery" className="flex min-h-[40px] items-center text-sm font-semibold underline underline-offset-4">View all photographs</Link>
        </div>
        <PhotoGrid images={GALLERY.slice(0, 4)} className="grid grid-cols-2 gap-3 lg:grid-cols-4" />
      </div>
    </section>
  );
}
