import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Projects = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const projects = [
    {
      number: '01',
      title: 'E-Commerce Web Application Automation',
      category: 'QA Automation Project',
      description:
        'Automated key e-commerce user flows including application launch, login, product selection and cart operations using Selenium WebDriver and TestNG.',
      technologies: [
        'Java',
        'Selenium WebDriver',
        'TestNG',
        'Maven',
        'Page Object Model'
      ],
      points: [
        'Automated login functionality',
        'Automated product selection',
        'Automated cart operations',
        'Created reusable Page Object classes',
        'Used TestNG annotations and assertions'
      ]
    },
    {
      number: '02',
      title: 'AI College FAQ Chatbot',
      category: 'Java & Database Project',
      description:
        'Developed a college FAQ chatbot that provides answers to common questions related to admissions, courses, fees and campus information.',
      technologies: [
        'Java',
        'OOP',
        'JDBC',
        'MySQL'
      ],
      points: [
        'Implemented keyword-based question matching',
        'Connected Java application with MySQL',
        'Used JDBC for database operations',
        'Applied Object-Oriented Programming concepts'
      ]
    },
    {
      number: '03',
      title: 'Smart Traffic Control System',
      category: 'Java OOP Project',
      description:
        'Developed a traffic control simulation using Java to manage different types of vehicles and simulate traffic signal operations.',
      technologies: [
        'Java',
        'OOP',
        'Inheritance',
        'Polymorphism'
      ],
      points: [
        'Implemented vehicle management',
        'Used inheritance for different vehicle types',
        'Applied polymorphism',
        'Implemented queue-based traffic management',
        'Simulated traffic signal operations'
      ]
    }
  ];

  return (
    <section
      id="projects"
      className="relative w-full bg-black text-white py-24 px-6 md:px-12"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div
          data-aos="fade-up"
          className="mb-16"
        >
          <p className="text-sm md:text-base tracking-[0.3em] text-gray-400 uppercase mb-4">
            My Work
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Projects
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl text-sm md:text-lg leading-relaxed">
            Hands-on projects demonstrating my skills in software testing,
            automation, Java programming, databases and problem solving.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <div
              key={project.number}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group border border-white/10 rounded-2xl p-6 md:p-8 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-2"
            >

              {/* Number */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl font-bold text-white/20">
                  {project.number}
                </span>

                <span className="text-xs uppercase tracking-wider border border-white/20 rounded-full px-3 py-1 text-gray-300">
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-7 mb-6">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-7">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-gray-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
                  Key Highlights
                </h4>

                <ul className="space-y-3">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-gray-400"
                    >
                      <span className="text-white mt-1">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}

        </div>

        {/* QA Highlight */}
        <div
          data-aos="fade-up"
          className="mt-16 border border-white/10 rounded-2xl p-8 md:p-10 bg-white/[0.03]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-gray-400 mb-3">
                QA Focus
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Testing with Quality in Mind
              </h3>

              <p className="text-gray-400 leading-7 text-sm md:text-base">
                My primary focus is software quality. I enjoy understanding
                requirements, designing test cases, executing tests,
                identifying defects and validating fixes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold">01</p>
                <p className="text-gray-400 text-sm mt-2">
                  Test Design
                </p>
              </div>

              <div className="border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold">02</p>
                <p className="text-gray-400 text-sm mt-2">
                  Automation
                </p>
              </div>

              <div className="border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold">03</p>
                <p className="text-gray-400 text-sm mt-2">
                  API Testing
                </p>
              </div>

              <div className="border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold">04</p>
                <p className="text-gray-400 text-sm mt-2">
                  Defect Tracking
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default Projects;