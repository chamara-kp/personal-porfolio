import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setshowmenu] = useState(false);
  return (
    <div className=" fixed w-full z-50 bg-gray-900 backdrop:blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a href="#" className="text-3xl font-bold text-white">
            {" "}
            Pethum
            <span className="text-purple-800">Chamara</span>
            <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
          </a>
        </div>
        <div className="hidden md:flex space-x-10">
          {/* buttons in navigatin bar*/}
          <a
            href="#"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#about"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="skills"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#projects"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Projects</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#experience"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Experience</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#contact"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Contact</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-800 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/** mobile  buttons*/}
        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setshowmenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setshowmenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>
      {/**mobile menu */}
      {showMenu && (
        <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center bg-gray-800 text-2xl">
          <a
            onClick={() => setshowmenu(!showMenu)}
            href="#"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Home</span>
          </a>
          <a
            onClick={() => setshowmenu(!showMenu)}
            href="#about"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>About</span>
          </a>
          <a
            onClick={() => setshowmenu(!showMenu)}
            href="skills"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Skills</span>
          </a>
          <a
            onClick={() => setshowmenu(!showMenu)}
            href="projects"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Projects</span>
          </a>
          <a
            href="contact"
            className="relative text-white transition duration-300 hover:text-purple-800 group  hover:scale-110 "
          >
            <span>Contact</span>
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
