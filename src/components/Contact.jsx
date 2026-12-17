import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section
      id="contact"
      className="bg-white text-black py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div data-aos="fade-up" className="mb-14">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-gray-500 mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Contact <span className="text-gray-400">Me</span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl text-base md:text-lg leading-relaxed">
            I'm currently looking for opportunities in QA and Software
            Testing. If you would like to discuss a job opportunity,
            project, or collaboration, feel free to contact me.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Email */}
          <a
            href="mailto:venkatprakash05972@gmail.com"
            className="group p-8 border border-gray-200 rounded-2xl hover:bg-black hover:text-white transition-all duration-300"
          >
            <p className="text-sm text-gray-500 group-hover:text-gray-400 mb-3">
              Email
            </p>
            <p className="text-base md:text-lg font-semibold break-all">
              venkatprakash05972@gmail.com
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+917397154850"
            className="group p-8 border border-gray-200 rounded-2xl hover:bg-black hover:text-white transition-all duration-300"
          >
            <p className="text-sm text-gray-500 group-hover:text-gray-400 mb-3">
              Phone
            </p>
            <p className="text-lg font-semibold">
              +91 7397154850
            </p>
          </a>

          {/* Location */}
          <div className="p-8 border border-gray-200 rounded-2xl hover:bg-black hover:text-white transition-all duration-300">
            <p className="text-sm text-gray-500 mb-3">
              Location
            </p>
            <p className="text-lg font-semibold">
              Chennai, India
            </p>
          </div>

        </div>

        {/* Bottom CTA */}
        <div
          data-aos="fade-up"
          className="mt-10 p-8 md:p-12 bg-black text-white rounded-3xl"
        >
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-3">
            Open to Opportunities
          </p>

          <h3 className="text-3xl md:text-5xl font-bold mb-6">
            Let's build quality software together.
          </h3>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=venkatprakash05972@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-7 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all duration-300"
          >
            Send Me an Email
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;