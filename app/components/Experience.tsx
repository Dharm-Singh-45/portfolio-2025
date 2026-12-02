export default function Experience() {
  const experiences = [
    {
      title: 'Founder & Full Stack Engineer',
      company: 'Rajasthan Test Series',
      location: 'India',
      period: 'May 2026–Present',
      description: [
        'Independently architected, developed, and launched a production EdTech platform, acquiring 15,800+ registered users within seven months.',
        'Built an online examination engine with timed assessments, automated evaluation, question management, results, and student performance analytics.',
        'Developed secure REST APIs, database schemas, authentication, authorization, and subscription-based premium examination access.',
        'Integrated Razorpay with server-side verification, webhook processing, and idempotent transaction handling.',
        'Owned deployment and technical SEO, achieving 59K organic Google clicks and 609K impressions over three months.',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Damco Solutions',
      location: 'Remote, India',
      period: 'September 2025–Present',
      description: [
        'Built QSYS, a full-stack device management platform for monitoring, configuring, and administering 500+ network-connected peripheral devices.',
        'Designed REST APIs for device communication, network configuration, restart, reset, and synchronization workflows.',
        'Developed centralized dashboards for real-time monitoring, configuration management, and operational administration.',
        'Delivered UH Hospital Management features for staff onboarding, audit logging, event tracking, and departmental operations using Next.js, React, Node.js, Express, PostgreSQL, and Microsoft Azure.',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'NxtGen Cloud Technologies',
      location: 'Bangalore',
      period: 'April 2025 – July 2025',
      description: [
        'Developed frontend features for a cloud hosting platform, enabling storage purchases, application deployment, and resource management.',
        'Built responsive, reusable UI components using React, Tailwind CSS, and Zustand.',
        'Collaborated with cross-functional engineering teams to integrate backend APIs and improve performance and usability.',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'One Hour Study',
      location: 'Jodhpur',
      period: 'August 2023 - March 2025',
      description: [
        'Developed an education marketplace connecting 800+ students and 200+ teachers with tutor discovery, scheduling, bookings, and online payments.',
        'Implemented search and filtering, teacher profiles, booking workflows, and attendance management.',
        'Integrated Razorpay payments and automated payment-related workflows.',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Novulis Consulting Pvt Ltd',
      location: 'Hyderabad',
      period: 'August 2022 - July 2023',
      description: [
        'Developed a hospital diagnostic and laboratory management platform covering patients, tests, laboratory operations, billing, and payments.',
        'Implemented patient registration, test booking, sample tracking, diagnostic reports, and automated laboratory workflows.',
        'Designed secure REST APIs and role-based access control for patient, diagnostic, and billing data.',
        'Integrated payment gateways, automated email notifications, scheduled background jobs, and Twilio workflows.',
      ],
    },
    {
      title: 'Full Stack Web Developer',
      company: 'AttainU (Internship)',
      location: 'Bangalore',
      period: 'December 2021 - May 2022',
      description: [
        'Developed learning management features including secure authentication, CRUD-based course management, and student workflows.',
        'Optimized MongoDB queries and data retrieval through database indexing and query improvements.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-300 flex flex-col"
            >
              <div className="mb-5 pb-5 border-b border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 flex-1">
                    {exp.title}
                  </h3>
                  <span className="inline-block px-3 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold text-xs lg:text-sm whitespace-nowrap shadow-md ml-3 flex-shrink-0">
                    {exp.period}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg lg:text-xl text-blue-600 font-semibold">
                    {exp.company}
                  </p>
                  {exp.location && (
                    <>
                      <span className="text-gray-400">•</span>
                      <p className="text-base text-gray-600 font-medium">
                        {exp.location}
                      </p>
                    </>
                  )}
                </div>
              </div>
              <div className="flex-1">
                {Array.isArray(exp.description) ? (
                  <ul className="space-y-2.5">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2.5 mt-1.5 flex-shrink-0 text-sm">▸</span>
                        <span className="text-gray-700 leading-relaxed text-sm lg:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

