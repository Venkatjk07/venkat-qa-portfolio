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
        <div
          data-aos="fade-up"
          className="mb-14"
        >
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
            data-aos="fade-up"
            data-aos-delay="100"
            className="p-7 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2"
          >
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">
              Email
            </p>

            <h3 className="text-lg font-semibold break-all">
              venkatprakash05972@gmail.com
            </h3>
          </a>

          {/* Phone */}
          <a
            href="tel:+917397154850"
            data-aos="fade-up"
            data-aos-delay="200"
            className="p-7 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2"
          >
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">
              Phone
            </p>

            <h3 className="text-lg font-semibold">
              +91 73971 54850
            </h3>
          </a>

          {/* Location */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="p-7 rounded-2xl border border-gray-200 bg-gray-50"
          >
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">
              Location
            </p>

            <h3 className="text-lg font-semibold">
              Chennai, India
            </h3>
          </div>

        </div>

        {/* Bottom CTA */}
        <div
          data-aos="fade-up"
          className="mt-10 p-8 md:p-10 rounded-2xl bg-black text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >

          <div>
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">
              Open to Opportunities
            </p>

            <h3 className="text-2xl md:text-3xl font-bold">
              Let's build quality software together.
            </h3>
          </div>

          <a
            href="mailto:venkatprakash05972@gmail.com"
            className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Send Me an Email
          </a>

        </div>

      </div>

    </section>
  );
};

export default Contact;