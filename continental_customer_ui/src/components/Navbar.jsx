import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-20">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="text-xl font-bold text-indigo-600">Continental Hotels</div>
        <button
          className="sm:hidden text-indigo-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {/* Hamburger icon */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
        <ul
          className={`sm:flex sm:items-center sm:static absolute bg-white top-full left-0 w-full sm:w-auto transition-all duration-300 ease-in ${
            isOpen ? "max-h-40" : "max-h-0 overflow-hidden"
          }`}
        >
          {["Home", "Amenities", "Rooms", "Testimonials", "Contact"].map(
            (item) => (
              <li key={item} className="mx-4 my-2 sm:my-0">
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-indigo-600 hover:text-indigo-800 font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
