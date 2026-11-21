"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Dropdown from "./Dropdown";

function NavLinks({ setNavOpen }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleAdmissionClick = (e) => {
    e.preventDefault();
    if (setNavOpen) setNavOpen(false);

    // Use setTimeout to ensure the menu closes before scrolling
    setTimeout(() => {
      if (typeof document !== "undefined") {
        const element = document.getElementById("admission-enquiry");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 100);
  };

  // Handle direct link navigation
  const handleLinkClick = (path) => (e) => {
    e.preventDefault();
    if (setNavOpen) setNavOpen(false);

    // Use setTimeout to ensure the menu closes before navigation
    setTimeout(() => {
      if (typeof window !== "undefined") {
        router.push(path);
      }
    }, 100);
  };

  const links = [
    {
      title: "Home",
      path: "/",
    },
    {
      isDropdown: true,
      title: "About",
      links: [
        {
          title: "About TSP",
          path: "/academics/AboutTSP/",
        },
        {
          title: "About SSNLC",
          path: "/academics/AboutSSNLC/",
        },
        {
          title: "Leadership",
          path: "/academics/leadership/",
        },
        {
          title: "Governing Body",
          path: "/academics/GoverningBody/",
        },
      ],
    },
    {
      isDropdown: true,
      title: "Academics",
      links: [
        {
          title: "Library",
          path: "/academics/resources/library",
        },
        {
          title: "Moot Court",
          path: "/academics/moot-court",
        },
        {
          title: "Committees",
          path: "/academics/resources/committes",
        },
        {
          title: "Syllabus",
          path: "/academics/departments/syllabus",
        },
        {
          title: "Fees Structure",
          path: "/academics/fees",
        },
      ],
    },
    {
      isDropdown: true,
      title: "Courses",
      links: [
        {
          title: "Degree-LLM",
          path: "/courses/LLM",
        },
        {
          title: "Degree-LLB",
          path: "/courses/LLB",
        },
        {
          title: "Diploma-CyberLaw",
          path: "/courses/CyberLaw",
        },
      ],
    },
    {
      isDropdown: true,
      title: "Admission Enquiry",
      links: [
        {
          title: "Admission Procedure",
          path: "/academics/AdmissionProcedure",
        },
        {
          title: "Prospectus",
          path: "/academics/departments/llb#prospectus",
        },
        {
          title: "Admission Enquiry",
          path: "/academics/Enquiry",
          //onClick: handleAdmissionClick
        },
      ],
    },
    {
      title: "Important Links",
      path: "/important-links",
    },
    {
      title: "Notice Board",
      path: "/notice-board",
    },
    {
      title: "Events",
      path: "/events",
    },
    {
      title: "Faculty",
      path: "/faculty",
    },
    {
      title: "Contact",
      path: "/contact",
    },
  ];

  return (
    <>
      {links.map((el) => (
        <React.Fragment key={el.path || el.title}>
          {el.isDropdown ? (
            <Dropdown data={el} setNavOpen={setNavOpen} />
          ) : (
            <li className="transition duration-300 ease-in-out">
              <button
                onClick={handleLinkClick(el.path)}
                aria-current={pathname === el.path ? "page" : undefined}
                className={`font-medium px-3 py-3 md:py-2 block text-center md:text-left w-full focus:outline-none focus:ring-2 focus:ring-blue-400 ${pathname === el.path ? "text-blue-700 md:text-blue-200" : "text-blue-950 md:text-white hover:text-blue-600 md:hover:text-blue-200"}`}
              >
                {el.title}
              </button>
            </li>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

export default NavLinks;
