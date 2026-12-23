import PageHeader from "@/components/ui/PageHeader";
import PdfDocument from "@/components/ui/PdfDocument";

export default function SyllabusPage() {
  return (
    <>
      <PageHeader title="LL.B. syllabus">
        Revised (CBCS) rules and syllabus for First Year and Third Year LL.B.
      </PageHeader>
      <div className="shell section">
        <PdfDocument href="/pdfs/llb-cbcs-syllabus.pdf" label="LL.B. syllabus" preview />
      </div>
    </>
  );
}
