export const NAV_LINKS = [
  { title: "Home", path: "/" },
  {
    title: "About",
    links: [
      { title: "About TSP", path: "/academics/AboutTSP/" },
      { title: "About SSNLC", path: "/academics/AboutSSNLC/" },
      { title: "Leadership", path: "/academics/leadership/" },
      { title: "Governing Body", path: "/academics/GoverningBody/" },
    ],
  },
  {
    title: "Courses",
    links: [
      { title: "LL.B. (3 Years)", path: "/courses/LLB" },
      { title: "LL.M. (2 Years)", path: "/courses/LLM" },
      { title: "Diploma in Cyber Law", path: "/courses/CyberLaw" },
    ],
  },
  {
    title: "Academics",
    links: [
      { title: "Library", path: "/academics/resources/library" },
      { title: "Moot Court", path: "/academics/moot-court" },
      { title: "Committees", path: "/academics/resources/committes" },
      { title: "Syllabus", path: "/academics/departments/syllabus" },
      { title: "Fees Structure", path: "/academics/fees" },
      { title: "Important Links", path: "/important-links" },
    ],
  },
  { title: "Faculty", path: "/faculty" },
  {
    title: "Admissions",
    links: [
      { title: "Admission Procedure", path: "/academics/AdmissionProcedure" },
      { title: "Prospectus", path: "/academics/departments/llb#prospectus" },
      { title: "Admission Enquiry", path: "/academics/Enquiry" },
    ],
  },
  { title: "Notice Board", path: "/notice-board" },
  { title: "Events", path: "/events" },
  { title: "Contact", path: "/contact" },
];

export const isActivePath = (pathname, path) => {
  const clean = (value) => value.split("#")[0].replace(/(.)\/$/, "$1");
  return clean(pathname || "") === clean(path);
};
