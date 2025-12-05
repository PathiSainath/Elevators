import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <nav className="bg-white shadow-md h-20 flex items-center relative z-50">
      <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
        {/* Left Side - Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-black uppercase tracking-wide"
        >
          Elevator
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 pr-6 relative">
          <ul className="flex space-x-6">
            <li>
              <Link
                to="/"
                className="text-black font-semibold hover:text-red-600 transition-colors duration-300 px-2"
              >
                HOME
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="text-black font-semibold hover:text-red-600 transition-colors duration-300 px-2"
              >
                ABOUT
              </Link>
            </li>

            {/* PRODUCT Dropdown */}
            <li className="relative group">
              <span className="text-black font-semibold hover:text-red-600 transition-colors duration-300 px-2 cursor-pointer">
                PRODUCT
              </span>
              <ul className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                {["RM Series", "VL Series", "SL Series"].map((item, i, arr) => (
                  <li key={item}>
                    <Link
                      to="/product"
                      className="block px-6 py-2 text-black hover:text-red-600 hover:bg-gray-100"
                    >
                      {item}
                    </Link>
                    {i < arr.length - 1 && (
                      <hr className="border-t border-black/10 mx-4" />
                    )}
                  </li>
                ))}
              </ul>
            </li>

            {/* ACCESSORIES Dropdown */}
            <li className="relative group">
              <span className="text-black font-semibold hover:text-red-600 transition-colors duration-300 px-2 cursor-pointer">
                ACCESSORIES
              </span>
              <ul className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                {["Cabins", "Door Series", "LOP & COP"].map((item, i, arr) => (
                  <li key={item}>
                    <Link
                      to="/accessories"
                      className="block px-6 py-2 text-black hover:text-red-600 hover:bg-gray-100"
                    >
                      {item}
                    </Link>
                    {i < arr.length - 1 && (
                      <hr className="border-t border-black/10 mx-4" />
                    )}
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link
                to="/contact"
                className="text-black font-semibold hover:text-red-600 transition-colors duration-300 px-2"
              >
                CONTACT
              </Link>
            </li>
          </ul>

          <Link
            to="/contact"
            className="ml-4 bg-red-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-black transition-colors duration-300"
          >
            Get Custom Design
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-black text-3xl focus:outline-none"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setOpenDropdown(null);
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ✅ Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-lg border-t border-gray-200 md:hidden overflow-y-auto max-h-[85vh]">
          <ul className="flex flex-col text-left px-6 py-4 space-y-3">
            <li>
              <Link
                to="/"
                className="block text-gray-800 font-medium hover:text-red-600"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="block text-gray-800 font-medium hover:text-red-600"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
            </li>

            {/* Products dropdown */}
            <li>
              <button
                onClick={() =>
                  setOpenDropdown(openDropdown === "product" ? null : "product")
                }
                className="flex justify-between items-center w-full text-gray-800 font-medium hover:text-red-600"
              >
                Products
                <span
                  className={`transform transition-transform ${
                    openDropdown === "product" ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openDropdown === "product" && (
                <ul className="pl-4 mt-2 space-y-2">
                  {["RM Series", "VL Series", "SL Series"].map((item) => (
                    <li key={item}>
                      <Link
                        to="/product"
                        className="block text-gray-700 hover:text-red-600"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Accessories dropdown */}
            <li>
              <button
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "accessories" ? null : "accessories"
                  )
                }
                className="flex justify-between items-center w-full text-gray-800 font-medium hover:text-red-600"
              >
                Accessories
                <span
                  className={`transform transition-transform ${
                    openDropdown === "accessories" ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openDropdown === "accessories" && (
                <ul className="pl-4 mt-2 space-y-2">
                  {["Cabins", "Door Series", "LOP & COP"].map((item) => (
                    <li key={item}>
                      <Link
                        to="/accessories"
                        className="block text-gray-700 hover:text-red-600"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/contact"
                className="block text-gray-800 font-medium hover:text-red-600"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </li>

            <li className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center bg-red-600 text-white font-semibold py-2 rounded-md hover:bg-black transition-colors duration-300"
              >
                Get Custom Design
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
