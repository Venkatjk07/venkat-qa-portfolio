import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl md:text-3xl font-bold text-white"
        >
          <span className="text-red-500"></span>
        </a>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">

          <a
            href="#home"
            className="text-white font-semibold hover:text-gray-300 transition"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-white font-semibold hover:text-gray-300 transition"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-white font-semibold hover:text-gray-300 transition"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-white font-semibold hover:text-gray-300 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-white font-semibold hover:text-gray-300 transition"
          >
            Contact
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;