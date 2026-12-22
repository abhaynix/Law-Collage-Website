export const NAV_LINKS = [
  { title: "nav.home", path: "/" },
  {
    title: "nav.about",
    links: [
      { title: "nav.aboutTsp", path: "/academics/AboutTSP/" },
      { title: "nav.aboutSsnlc", path: "/academics/AboutSSNLC/" },
      { title: "nav.leadership", path: "/academics/leadership/" },
      { title: "nav.governingBody", path: "/academics/GoverningBody/" },
    ],
  },
  {
    title: "nav.courses",
    links: [
      { title: "nav.llb", path: "/courses/LLB" },
      { title: "nav.llm", path: "/courses/LLM" },
      { title: "nav.cyber", path: "/courses/CyberLaw" },
    ],
  },
  {
    title: "nav.academics",
    links: [
      { title: "nav.library", path: "/academics/resources/library" },
      { title: "nav.moot", path: "/academics/moot-court" },
      { title: "nav.committees", path: "/academics/resources/committes" },
      { title: "nav.syllabus", path: "/academics/departments/syllabus" },
      { title: "nav.fees", path: "/academics/fees" },
      { title: "nav.links", path: "/important-links" },
    ],
  },
  { title: "nav.faculty", path: "/faculty" },
  {
    title: "nav.admissions",
    links: [
      { title: "nav.procedure", path: "/academics/AdmissionProcedure" },
      { title: "nav.prospectus", path: "/academics/departments/llb#prospectus" },
      { title: "nav.enquiry", path: "/academics/Enquiry" },
    ],
  },
  { title: "nav.notices", path: "/notice-board" },
  { title: "nav.events", path: "/events" },
  { title: "nav.contact", path: "/contact" },
];

export const isActivePath = (pathname, path) => {
  const clean = (value) => value.split("#")[0].replace(/(.)\/$/, "$1");
  return clean(pathname || "") === clean(path);
};
