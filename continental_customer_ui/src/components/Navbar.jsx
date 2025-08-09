import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full transition-colors duration-500 ${
        scrolled ? "bg-white bg-opacity-90 shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-center items-center p-4 space-x-10 relative">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#FF6F61] cursor-pointer">
          Continental
        </div>

        {/* Menu */}
        <ul
          className={`flex space-x-8 text-white ${
            scrolled ? "text-[#FF6F61]" : "text-white"
          }`}
        >
          {["Home", "Amenities", "Rooms", "Testimonials", "Contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-[#FFD166] transition-colors duration-300 font-semibold"
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Mobile Hamburger - Optional to add later */}
      </div>
    </nav>
  );
};

export default Navbar;
