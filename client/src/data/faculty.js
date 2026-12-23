/**
 * Faculty data — single source of truth.
 * Used by the listing page AND all profile pages via FacultyProfileLayout.
 *
 * fields[] rows are rendered in order; every profile shows all 9 rows.
 * Use null/undefined value → renders as "N/A" in the table.
 *
 * category: "teaching" | "non-teaching" — used by Faculty.tsx filter tabs.
 *   Existing slugs use mixed case (PascalCase & kebab-case); do NOT rename in this pass
 *   to avoid breaking deployed profile routes. New entries use kebab-case.
 */
export const FACULTY = [
  {
    slug: "anjula-chowbe",
    name: "Dr. Chowbe A. S.",
    shortName: "Dr. Anjula Chowbe",
    role: "Principal",
    category: "teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/principal.jpg",
    specialization: "Constitutional Law",
    fields: [
      { label: "Designation", value: "Principal", type: "designation" },
      { label: "Additional Designation", value: "", type: "additional" },
      { label: "Education", value: "BSC, LLB, LLM, PhD", type: "education" },
      {
        label: "Specialization",
        value: "Constitutional Law",
        type: "specialization",
      },
      { label: "Industrial Experience", value: "10 Years", type: "industry" },
      { label: "Teaching Experience", value: "10 Years", type: "teaching" },
      {
        label: "Contact",
        value: "dr.anjula.chowbe@lawcollege.edu",
        type: "contact",
      },
      {
        label: "Area of Interest",
        value: "Constitutional Law",
        type: "interest",
      },
    ],
  },
  {
    slug: "fate-jagannath",
    name: "Prof. Fate P. J.",
    shortName: "Prof. Fate Jagannath",
    role: "HOD & Assistant Professor",
    category: "teaching",
    image: "https://ik.imagekit.io/ssnlc/client/public/images/faculty/fate.jpg",
    specialization: "Business Law",
    fields: [
      {
        label: "Designation",
        value: "HOD & Assistant Professor",
        type: "designation",
      },
      { label: "Additional Designation", value: "HOD", type: "additional" },
      {
        label: "Education",
        value: "B.SL, LL.B, LL.M, DCL, DLL & LW",
        type: "education",
      },
      {
        label: "Specialization",
        value: "Business Law",
        type: "specialization",
      },
      { label: "Industrial Experience", value: "7 Years", type: "industry" },
      { label: "Teaching Experience", value: "3–4 Years", type: "teaching" },
      { label: "Contact", value: "pjfate96@gmail.com", type: "contact" },
      {
        label: "Area of Interest",
        value:
          "Constitutional Law, Criminal Law, Civil Law, Contract Law, Tort Law, Property Law",
        type: "interest",
      },
    ],
  },
  {
    slug: "DipaliJawale",
    name: "Dr. Jawale D. V. (More)",
    shortName: "Dr. Dipali Jawale",
    role: "Assistant Professor",
    category: "teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/Depali.jpeg",
    specialization: "Business Law",
    fields: [
      {
        label: "Designation",
        value: "Assistant Professor, College Examination Officer",
        type: "designation",
      },
      {
        label: "Additional Designation",
        value:
          "College Examination Officer (additional charge) at Shri. Shivajirao Nagawade Law College, Shrigonda, since 20-03-2026",
        type: "additional",
      },
      {
        label: "Education",
        value:
          "B.S.L. LL.B (ILS Law College, Pune, 2009), LL.M (Pune University, 2011), Ph.D (Sant Gadge Baba Amravati University, 2017)",
        type: "education",
      },
      {
        label: "Specialization",
        value: "Business Law",
        type: "specialization",
      },
      { label: "Industrial Experience", value: null, type: "industry" },
      {
        label: "Teaching Experience",
        value:
          "9+ Years — Bhavan's College (Mumbai), BYK College (Nashik), PG Teaching Dept. of Law, Sant Gadge Baba Amravati University",
        type: "teaching",
      },
      { label: "Contact", value: null, type: "contact" },
      {
        label: "Area of Interest",
        value:
          "Research: 10 published papers (incl. 1 Scopus-indexed), 1 academic patent, National Guru Ratna Award (National Public Grievance and Investigation Commission)",
        type: "interest",
      },
    ],
  },
  {
    slug: "RupaliGole",
    name: "Adv. Gole R. D.",
    shortName: "Adv. Rupali Gole",
    role: "Assistant Professor",
    category: "teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/Rupali.jpeg",
    specialization: "Corporate Law, Insolvency & Bankruptcy Law, Criminal Law",
    fields: [
      {
        label: "Designation",
        value: "Assistant Professor",
        type: "designation",
      },
      { label: "Additional Designation", value: null, type: "additional" },
      {
        label: "Education",
        value:
          "B.S.L., LL.B., LL.M. (Corporate Law), MBA (Human Resource Management), B.A. (Psychology), Diploma in Labour Laws & Human Rights (Symbiosis Law College, Pune), PhD (Pursuing) — Sant Gadge Baba Amravati University, Insolvency and Bankruptcy Code (IBC)",
        type: "education",
      },
      {
        label: "Specialization",
        value: "Corporate Law, Insolvency & Bankruptcy Law, Criminal Law",
        type: "specialization",
      },
      {
        label: "Industrial Experience",
        value: "District and Civil Court Practice – 8 Years",
        type: "industry",
      },
      { label: "Teaching Experience", value: "5 Years", type: "teaching" },
      { label: "Contact", value: null, type: "contact" },
      {
        label: "Area of Interest",
        value:
          "New Criminal Laws, Code of Criminal Procedure, Law of Evidence, Indian Penal Code, Civil Procedure Code, Law of Contract, Sale of Goods Act, Partnership Act, Transfer of Property Act, Constitution of India, Media Law, Advocates Act, Code of Conduct, Specific Relief Act, Law of Limitation",
        type: "interest",
      },
    ],
  },
  {
    slug: "sandip-avachite",
    name: "Prof. Avachite S. B.",
    shortName: "Prof. Sandip Avachite",
    role: "Assistant Professor (Librarian)",
    category: "teaching",
    image: "https://ik.imagekit.io/sk67opnzi/images/faculty/sandip-avachite.jpg",
    specialization: "Master Library & Information Science",
    fields: [
      {
        label: "Designation",
        value: "Assistant Professor (Librarian)",
        type: "designation",
      },
      {
        label: "Additional Designation",
        value:
          "Head of NAAC Criteria 04 & 07; Asst. Program Officer (NSS); Member-Library Advisory, IQAC, Academic, Discipline, Grievance Redressal, Student Council & Anti-Ragging Committees",
        type: "additional",
      },
      {
        label: "Education",
        value:
          "SPPU-M-SET (M. Lib. & I. Sci., 2022), M. Lib. & I. Sci. (Bharati Vidyapeeth, 2014), B. Lib. & I. Sci. (Bharati Vidyapeeth, 2013), G.D.C. & A (2009), B.Com (SPPU, 2008), DTL, MSCIT",
        type: "education",
      },
      {
        label: "Specialization",
        value: "Master Library & Information Science",
        type: "specialization",
      },
      { label: "Industrial Experience", value: null, type: "industry" },
      {
        label: "Teaching Experience",
        value:
          "1. MIT-School of Government, Pune — Librarian (May 2014 – Oct 2018, 5 Years)\n2. D. G. W. P. College, Pargaon (4 Years); Shri Shivajirao Nagawade Law College, Shrigonda (from August 2026)",
        type: "teaching",
      },
      {
        label: "Contact",
        value:
          "sandipavachite@gmail.com | sandipavachite@yahoo.com | +91 94041-30500 / +91 94037-56700",
        type: "contact",
      },
      {
        label: "Area of Interest",
        value:
          "Library Acquisition, Classification (DDC, UDC, LCC), Cataloguing & Metadata (MARC21, RDA, Dublin Core), Circulation, Serial Control, OPAC / M-OPAC, Information Retrieval & Research Support, Digital Repositories (DSpace, EPrints), ILS Software (Koha, LIBSYS 10, SLIM, Auto Lib, MasterSoft ERP, vmedulife), Open Access & OER, Copyright & Legal Literacy. Member: National Library of India, NDLI, Indian Library Association. Books authored: SPPU SET II Paper of Library & Information Science; Reference Services for M. Lib. & Inf. Sci. (II Yr.)",
        type: "interest",
      },
    ],
  },

  /* ────────────────────────────────────────────────────────────────
     NON-TEACHING STAFF  (source: non-TEACHING_FACULTY.pdf, AY 2026-27)
     ──────────────────────────────────────────────────────────────── */
  {
    slug: "arpit-ransing",
    name: "Mr. Ransing A. P.",
    shortName: "Arpit Ransing",
    role: "Admin",
    category: "non-teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/Arpit.jpeg",
    specialization: null,
    fields: [
      { label: "Designation", value: "Admin", type: "designation" },
      { label: "Additional Designation", value: null, type: "additional" },
      { label: "Education", value: "BSc, MCA, Tally", type: "education" },
      { label: "Specialization", value: null, type: "specialization" },
      { label: "Industrial Experience", value: null, type: "industry" },
      { label: "Teaching Experience", value: null, type: "teaching" },
      { label: "Contact", value: null, type: "contact" },
      { label: "Area of Interest", value: null, type: "interest" },
    ],
  },
  {
    slug: "kshitij-shitole",
    name: "Mr. Shitole K. S.",
    shortName: "Kshitij Shitole",
    role: "Admin",
    category: "non-teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/Kshitij.jpeg",
    specialization: null,
    fields: [
      { label: "Designation", value: "Admin", type: "designation" },
      { label: "Additional Designation", value: null, type: "additional" },
      { label: "Education", value: "M.A (History)", type: "education" },
      { label: "Specialization", value: null, type: "specialization" },
      { label: "Industrial Experience", value: null, type: "industry" },
      { label: "Teaching Experience", value: null, type: "teaching" },
      { label: "Contact", value: null, type: "contact" },
      { label: "Area of Interest", value: null, type: "interest" },
    ],
  },
  {
    slug: "ashwini-purane",
    name: "Mrs. Purane A. B.",
    shortName: "Ashwini Purane",
    role: "Admin",
    category: "non-teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/profile.jpg",
    specialization: null,
    fields: [
      { label: "Designation", value: "Admin", type: "designation" },
      { label: "Additional Designation", value: null, type: "additional" },
      { label: "Education", value: "BSc (CS), Tally", type: "education" },
      { label: "Specialization", value: null, type: "specialization" },
      { label: "Industrial Experience", value: null, type: "industry" },
      { label: "Teaching Experience", value: null, type: "teaching" },
      { label: "Contact", value: null, type: "contact" },
      { label: "Area of Interest", value: null, type: "interest" },
    ],
  },
  {
    slug: "aditya-danave",
    name: "Mr. Danave A. S.",
    shortName: "Aditya Danave",
    role: "Admin",
    category: "non-teaching",
    image:
      "https://ik.imagekit.io/ssnlc/client/public/images/faculty/Aditya.jpeg",
    specialization: null,
    fields: [
      { label: "Designation", value: "Admin", type: "designation" },
      { label: "Additional Designation", value: null, type: "additional" },
      { label: "Education", value: "B.Com", type: "education" },
      { label: "Specialization", value: null, type: "specialization" },
      { label: "Industrial Experience", value: null, type: "industry" },
      { label: "Teaching Experience", value: null, type: "teaching" },
      { label: "Contact", value: null, type: "contact" },
      { label: "Area of Interest", value: null, type: "interest" },
    ],
  },
];

/** Quick lookup by slug */
export function getFacultyBySlug(slug) {
  return FACULTY.find((f) => f.slug === slug) ?? null;
}

/** All faculty except the one with the given slug */
export function getOtherFaculty(slug) {
  return FACULTY.filter((f) => f.slug !== slug);
}
