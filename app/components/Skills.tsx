export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'Next.js', level: 88 },
        { name: 'Redux Toolkit', level: 85 },
        { name: 'Zustand', level: 80 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Material UI & Shadcn UI', level: 82 },
        { name: 'TanStack Query', level: 80 },
        { name: 'JavaScript & TypeScript', level: 90 },
        { name: 'HTML5 & CSS3', level: 95 },
      ],
    },
    {
      title: 'Backend & Architecture',
      skills: [
        { name: 'NestJS', level: 90 },
        { name: 'Node.js & Express.js', level: 88 },
        { name: 'REST APIs & GraphQL', level: 90 },
        { name: 'Microservices', level: 88 },
        { name: 'JWT & RBAC', level: 88 },
        { name: 'Socket.IO & Cron Jobs', level: 82 },
        { name: 'Rate Limiting & API Security', level: 85 },
      ],
    },
    {
      title: 'Data, Cloud & DevOps',
      skills: [
        { name: 'MongoDB & Mongoose', level: 88 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis & Caching', level: 85 },
        { name: 'Database Indexing', level: 85 },
        { name: 'Microsoft Azure', level: 80 },
        { name: 'Docker, Linux & Nginx', level: 75 },
        { name: 'Vercel & VPS', level: 82 },
        { name: 'CI/CD & GitHub Actions', level: 82 },
      ],
    },
    {
      title: 'Engineering & Integrations',
      skills: [
        { name: 'System & API Design', level: 88 },
        { name: 'Data Structures & Algorithms', level: 85 },
        { name: 'Jest & Unit Testing', level: 82 },
        { name: 'Technical SEO', level: 85 },
        { name: 'Razorpay & Stripe', level: 85 },
        { name: 'Twilio & WhatsApp Cloud API', level: 82 },
        { name: 'Git & GitHub', level: 90 },
        { name: 'Postman', level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

