import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import profilePhoto from '../assets/about/Photo1.jpeg';

const About = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section
      id="about"
      className="w-full min-h-screen bg-white text-black flex items-center px-6 md:px-12 py-20 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* ================= LEFT - PHOTO ================= */}
        <div
          data-aos="fade-right"
          className="flex justify-center md:justify-start"
        >
          <div className="relative">

            {/* Photo Frame */}
            <div
              className="
                relative
                w-[280px] h-[360px]
                md:w-[360px] md:h-[460px]
                bg-black
                rounded-[28px]
                p-4
                shadow-2xl
                rotate-[-3deg]
              "
            >

              {/* Photo */}
              <img
                src={profilePhoto}
                alt="Venkatesh K"
                className="
                  w-full
                  h-full
                  object-cover
                  rounded-[18px]
                "
              />

            </div>

            {/* Decorative small circle */}
            <div className="absolute -top-5 -right-5 w-10 h-10 bg-black rounded-full hidden md:block"></div>

          </div>
        </div>


        {/* ================= RIGHT - CONTENT ================= */}
        <div
          data-aos="fade-left"
          className="flex flex-col items-start"
        >

          {/* Hello */}
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Hello!
          </h2>


          {/* Introduction */}
          <p className="text-lg md:text-xl font-semibold leading-relaxed text-gray-800 max-w-2xl">

            Hi, my name is
            <span className="font-bold text-black"> Venkatesh K</span>,
            a passionate QA Engineer focused on Manual and Automation
            Testing. I specialize in identifying bugs, validating
            requirements, testing web applications and APIs, and
            delivering reliable, high-quality software products.

          </p>


          {/* Second Paragraph */}
          <p className="text-base md:text-lg leading-relaxed text-gray-600 mt-5 max-w-2xl">

            I have hands-on experience with Selenium WebDriver,
            Java, TestNG, Maven, Postman, SQL and software testing
            processes. I enjoy finding defects, improving application
            quality, and learning new testing technologies.

          </p>


          {/* ================= SKILLS ================= */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="flex flex-wrap gap-4 mt-10"
          >

            {/* Java */}
            <div className="flex items-center justify-center w-24 h-20 rounded-xl bg-gray-100 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300">
              <span className="font-bold text-lg">
                Java
              </span>
            </div>


            {/* Selenium */}
            <div className="flex items-center justify-center w-24 h-20 rounded-xl bg-gray-100 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300">
              <span className="font-bold text-sm">
                Selenium
              </span>
            </div>


            {/* TestNG */}
            <div className="flex items-center justify-center w-24 h-20 rounded-xl bg-gray-100 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300">
              <span className="font-bold text-lg">
                TestNG
              </span>
            </div>


            {/* Postman */}
            <div className="flex items-center justify-center w-24 h-20 rounded-xl bg-gray-100 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300">
              <span className="font-bold text-sm">
                Postman
              </span>
            </div>


            {/* SQL */}
            <div className="flex items-center justify-center w-24 h-20 rounded-xl bg-gray-100 border border-gray-200 hover:bg-black hover:text-white transition-all duration-300">
              <span className="font-bold text-lg">
                SQL
              </span>
            </div>

          </div>


          {/* ================= BUTTONS ================= */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex flex-wrap gap-4 mt-10"
          >

            {/* Resume */}
            <a
  href="/Venkatesh_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="
    px-7
    py-3
    rounded-full
    bg-black
    text-white
    font-semibold
    hover:bg-gray-800
    transition-all
    duration-300
    hover:scale-105
  "
>
  View Resume
</a>


            {/* Contact */}
            <a
              href="#contact"
              className="
                px-7
                py-3
                rounded-full
                border-2
                border-black
                text-black
                font-semibold
                hover:bg-black
                hover:text-white
                transition-all
                duration-300
                hover:scale-105
              "
            >
              Contact Me
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;