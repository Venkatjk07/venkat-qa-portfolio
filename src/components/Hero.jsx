import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import profilePhoto from '../assets/about/profile-photo.png';

const Hero = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden bg-black"
    >

      {/* Background Photo */}
    <img
  src="/profile-photo.png"
  alt="Venkatesh K"
  className="absolute inset-0 w-full h-full object-cover z-0"
/>

      {/* Dark Overlay */}
<div className="absolute inset-0 bg-black/10 z-10"></div>
      {/* Main Content */}
      <div className="absolute inset-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex items-end pb-20 md:pb-[8%] w-full">

        {/* Left Content */}
        <div className="flex flex-col items-start text-left max-w-2xl">

          {/* Introduction */}
          <p
            data-aos="fade-up"
            className="text-white text-sm md:text-lg font-medium mb-3 tracking-wide"
          >
            Hi, I'm Venkatesh K
          </p>

          {/* Main Heading */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-white text-4xl md:text-6xl font-bold mb-5 tracking-tight"
          >
            QA Engineer
            <br />

            <span className="text-transparent [-webkit-text-stroke:1.5px_white]">
              Manual & Automation Testing
            </span>
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white text-sm md:text-lg font-medium mb-8 max-w-xl drop-shadow-md leading-relaxed"
          >
            Detail-oriented QA Engineer with hands-on experience in
            Manual Testing, Selenium Automation, API Testing, Java,
            TestNG, Maven and SQL. Passionate about finding defects
            and delivering reliable, high-quality software.
          </p>

          {/* Skills */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex flex-wrap gap-2 mb-8"
          >
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs md:text-sm backdrop-blur-md">
              Java
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs md:text-sm backdrop-blur-md">
              Selenium
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs md:text-sm backdrop-blur-md">
              TestNG
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs md:text-sm backdrop-blur-md">
              Postman
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs md:text-sm backdrop-blur-md">
              SQL
            </span>
          </div>

          {/* Buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-wrap items-center gap-3"
          >

            <a
              href="#projects"
              className="px-5 py-2.5 md:px-7 md:py-3 text-sm md:text-base rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="px-5 py-2.5 md:px-7 md:py-3 text-sm md:text-base rounded-full bg-black/40 border border-white text-white font-semibold hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md"
            >
              Contact Me
            </a>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="animate-bounce">

          <svg
            className="w-6 h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>

        </div>
      </div>

    </section>
  );
};

export default Hero;