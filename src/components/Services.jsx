import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Services = () => {
  const services = [
    {
      number: '01',
      title: 'Manual Testing',
      description:
        'Testing web applications to verify functionality, usability, and reliability through structured test execution.',
      skills: [
        'Functional Testing',
        'Regression Testing',
        'Smoke Testing',
        'Sanity Testing',
        'UAT',
        'Web Testing'
      ]
    },
    {
      number: '02',
      title: 'Automation Testing',
      description:
        'Building and executing automated web application tests using Java and Selenium WebDriver.',
      skills: [
        'Java',
        'Selenium WebDriver',
        'TestNG',
        'Maven',
        'Page Object Model',
        'Assertions'
      ]
    },
    {
      number: '03',
      title: 'API Testing',
      description:
        'Testing REST APIs and validating requests, responses, status codes, and JSON data using Postman.',
      skills: [
        'Postman',
        'REST APIs',
        'JSON Validation',
        'Request & Response',
        'Status Codes',
        'API Validation'
      ]
    },
    {
      number: '04',
      title: 'Database Testing',
      description:
        'Working with databases to validate stored data and application-to-database connectivity.',
      skills: [
        'MySQL',
        'SQL',
        'JDBC',
        'Data Validation',
        'Database Queries',
        'Connectivity Testing'
      ]
    }
  ];

  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-12 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div
          data-aos="fade-up"
          className="mb-14"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-gray-400 mb-3">
            What I Do
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            QA & Testing
            <br />
            <span className="text-gray-500">
              Skills
            </span>
          </h2>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {services.map((service, index) => (

            <div
              key={service.number}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group p-7 md:p-9 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500"
            >

              {/* Number */}
              <div className="flex items-center justify-between mb-7">

                <span className="text-sm text-gray-500 font-semibold">
                  {service.number}
                </span>

                <span className="w-10 h-[1px] bg-white/30 group-hover:w-16 transition-all duration-500"></span>

              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">

                {service.skills.map((skill) => (

                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs rounded-full border border-white/20 text-gray-300"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Testing Process */}
        <div
          data-aos="fade-up"
          className="mt-16 p-8 md:p-10 rounded-2xl border border-white/10 bg-white/5"
        >

          <p className="text-sm font-semibold tracking-widest uppercase text-gray-500 mb-3">
            My Approach
          </p>

          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            From Requirement to Quality
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">

            <div>
              <span className="text-gray-500 text-sm">
                01
              </span>
              <h4 className="font-semibold mt-2">
                Understand
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                Understand requirements and expected behavior.
              </p>
            </div>

            <div>
              <span className="text-gray-500 text-sm">
                02
              </span>
              <h4 className="font-semibold mt-2">
                Plan
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                Identify test scenarios and test cases.
              </p>
            </div>

            <div>
              <span className="text-gray-500 text-sm">
                03
              </span>
              <h4 className="font-semibold mt-2">
                Execute
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                Execute manual or automated tests.
              </p>
            </div>

            <div>
              <span className="text-gray-500 text-sm">
                04
              </span>
              <h4 className="font-semibold mt-2">
                Report
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                Identify and report defects clearly.
              </p>
            </div>

            <div>
              <span className="text-gray-500 text-sm">
                05
              </span>
              <h4 className="font-semibold mt-2">
                Validate
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                Re-test fixes and perform regression testing.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;


