import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white px-6 md:px-12 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">

          {/* Left */}
          <div>
            <p className="text-sm text-gray-400 leading-relaxed">
              QA Engineer
              <br />
              Manual Testing, Automation Testing
              <br />
              API Testing & SQL
            </p>
          </div>

          {/* Center */}
          <div className="md:text-center">
            <p className="text-sm text-gray-400 mb-3">
              Open to Opportunities
            </p>

            <a
              href="#contact"
              className="text-white underline underline-offset-4 hover:text-gray-400 transition"
            >
              Contact Me
            </a>
          </div>

          {/* Right */}
          <div className="md:text-right">
            <p className="text-sm text-gray-400">
              Chennai, India
            </p>

            <p className="text-sm text-gray-400 mt-2">
              2026
            </p>
          </div>

        </div>


        {/* Big Name */}
        <div className="overflow-hidden">
          <h2
            className="
              text-[18vw]
              md:text-[15vw]
              font-bold
              leading-none
              tracking-[-0.06em]
              text-white
            "
          >
            
          </h2>
        </div>


        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-10 pt-6 border-t border-gray-800">

          <p className="text-sm text-gray-500">
            © 2026 Venkatesh K. All rights reserved.
          </p>

          <div className="flex gap-6">

           <a
  href="mailto:venkatprakash05972@gmail.com"
  className="text-sm text-gray-400 hover:text-white transition cursor-pointer"
>
  Email
</a>

            <a
              href="tel:+917397154850"
              className="text-sm text-gray-400 hover:text-white transition"
            >
              Phone
            </a>

            <a
              href="#home"
              className="text-sm text-gray-400 hover:text-white transition"
            >
              Back to Top ↑
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;