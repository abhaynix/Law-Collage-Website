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
          title: "LL.B. (3 Years)",
          path: "/courses/LLB",
        },
        {
          title: "LL.M. (2 Years)",
          path: "/courses/LLM",
        },
        {
          title: "Diploma in Cyber Law",
          path: "/courses/CyberLaw",
        },
      ],
    },
    {
      isDropdown: true,
      title: "Admissions",
      alignRight: true,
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
            <li>
              <Link
                href={el.path}
                onClick={handleLinkClick(el.path)}
                aria-current={pathname === el.path ? "page" : undefined}
                className={`relative flex items-center text-[14px] xl:text-[13px] 2xl:text-[14px] font-medium px-3 xl:px-2 2xl:px-2.5 py-3 xl:py-2 min-h-[44px] xl:min-h-0 whitespace-nowrap rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B] ${
                  pathname === el.path
                    ? "text-[#0B2C6B] font-semibold xl:after:content-[''] xl:after:absolute xl:after:left-2 xl:after:right-2 xl:after:bottom-0 xl:after:h-[2px] xl:after:bg-[#0B2C6B]"
                    : "text-[#1E293B] hover:text-[#0B2C6B]"
                }`}
              >
                {el.title}
              </Link>
            </li>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

export default NavLinks;
