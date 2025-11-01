import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";

gsap.registerPlugin(ScrollTrigger, CustomEase, CustomBounce, CustomWiggle);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.to(".nav", {
      y: 30,
      duration: 1,
      ease: "power3.inout",
      scrollTrigger: {
        trigger: ".nav",
        scroller: "body",
        toggleActions: "play reverse play reverse",
      },
    });
  });

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="nav absolute w-[99%] mx-auto top-[20px] z-50">
      <div className="max-w-screen-xl nav flex flex-wrap items-center border border-gray-300/30 justify-between backdrop-blur-3xl mx-auto p-4 rounded-lg z-50">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
            PORTFOLIO
          </span>
        </a>

        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button
            type="button"
            className="text-white bg-black hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-500 rounded-lg text-sm px-4 py-2 text-center transition-all duration-300 font-medium"
          >
            Get started
          </button>
          <button
            onClick={toggleMenu}
            type="button"
            className="inline-flex items-center p-2 w-10 z-30 h-10 justify-center text-sm text-gray-900 rounded-lg md:hidden hover:bg-gray-100/50 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors duration-200"
            aria-controls="navbar-cta"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        <div
          className={`items-center justify-between w-full md:flex z-20 md:w-auto md:order-1 ${
            isMenuOpen ? "block" : "hidden"
          }`}
          id="navbar-cta"
        >
          <ul className="flex flex-col font-medium z-50 md:z-20 lg:z-20 p-4 md:p-0 mt-4 border border-gray-300/50 rounded-lg bg-white/80 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
            <li>
              <a
                style={{ color: "#ffffff" }}
                href="#"
                className="block py-2 px-3 md:p-0 hover:text-gray-600 md:hover:bg-transparent transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                style={{ color: "#ffffff" }}
                href="#"
                className="block py-2 px-3 md:p-0 rounded hover:text-gray-600 md:hover:bg-transparent transition-colors duration-200"
              >
                About
              </a>
            </li>
            <li>
              <a
                style={{ color: "#ffffff" }}
                href="#"
                className="block py-2 px-3 md:p-0 rounded hover:text-gray-600 md:hover:bg-transparent transition-colors duration-200"
              >
                Services
              </a>
            </li>
            <li>
              <a
                style={{ color: "#ffffff" }}
                href="#"
                className="block py-2 px-3 md:p-0 rounded hover:text-gray-600 md:hover:bg-transparent transition-colors duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
