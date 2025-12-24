import React, { useState } from "react";
import Logo from "../../assets/interior-logo.jpg";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-between md:px-10 md:py-5 px-5 py-4 bg-[#7b6c48] text-white shadow-2xl fixed right-0 left-0 top-0 z-50">
      {/* Logo */}
      <div className="logo_container w-[120px] md:w-[140px]">
        <img src={Logo} alt="Logo" className="logo rounded-xl w-full" />
      </div>

      {/* Desktop Menu */}
      <nav className="hidden md:block">
        <ul className="nav-items flex items-center justify-center gap-x-10 bg-white/10 backdrop-blur-lg border border-white/20 py-3 rounded-full shadow-xl px-8 poppins-medium">
          <li className="relative group text-yellow-400 text-lg px-5 py-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:text-white hover:scale-110">
            Home
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </li>
          <li className="relative group text-gray-300 text-lg px-5 py-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:text-white hover:scale-110">
            About
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </li>
          <li className="relative group text-gray-300 text-lg px-5 py-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:text-white hover:scale-110">
            Projects
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </li>
          <li className="relative group text-gray-300 text-lg px-5 py-2 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:text-white hover:scale-110">
            Insight
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </li>
        </ul>
      </nav>

      {/* Mobile Hamburger Icon */}
      <div className="md:hidden text-3xl cursor-pointer z-50" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <IoMdClose /> : <GiHamburgerMenu />}
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-[#7b6c48] text-white flex flex-col items-center justify-center gap-8 text-2xl poppins-medium transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <li
          className="list-none hover:text-yellow-400 cursor-pointer transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          Home
        </li>
        <li
          className="list-none hover:text-yellow-400 cursor-pointer transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          About
        </li>
        <li
          className="list-none hover:text-yellow-400 cursor-pointer transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          Projects
        </li>
        <li
          className="list-none hover:text-yellow-400 cursor-pointer transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          Insight
        </li>
      </div>
    </div>
  );
};

export default Navbar;
