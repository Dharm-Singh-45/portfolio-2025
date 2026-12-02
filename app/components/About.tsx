'use client';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate developer crafting innovative solutions with modern technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 lg:p-8 shadow-lg border border-blue-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">👑</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Product Ownership & Founder Mindset</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Beyond writing code, I bring end-to-end product ownership and an entrepreneurial mindset. By architecting, launching, and scaling <strong className="text-blue-600">RajasthanTestSeries.com</strong> to 15,800+ registered users within seven months, I understand the complete software lifecycle—from system architecture and database design to technical SEO, payments, deployment, and reliability.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">💻</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Full Stack Developer</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    I&apos;m a Full Stack Engineer with 4+ years of experience building production applications with React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, and MongoDB. I currently deliver enterprise solutions at Damco Solutions.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">📚</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Mentoring Experience</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    I have conducted 50+ hours of one-on-one mentoring for 10+ developers,
                    covering full-stack development and programming fundamentals while
                    helping others translate complex concepts into working applications.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">🧮</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Data Structures & Algorithms</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    I have strong problem-solving skills and a deep understanding of data structures and algorithms.
                    I&apos;ve solved over 150+ LeetCode problems covering arrays, linked lists, trees, graphs, dynamic
                    programming, and more. This helps me write efficient, optimized code and tackle complex
                    algorithmic challenges.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">🚀</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Continuous Learning & Microservices</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    I&apos;m passionate about staying updated with the latest engineering best practices. I actively design distributed systems, event-driven background queues (Redis + Bull Queue), and performance-optimized Next.js and NestJS microservices.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-8 lg:p-10 shadow-xl border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Key Highlights</h3>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
                <div className="text-5xl font-bold text-emerald-600 mb-2">15,800+</div>
                <div className="text-gray-700 font-semibold text-lg">Registered Student Users</div>
                <div className="text-gray-500 text-sm mt-1">Acquired within seven months</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
                <div className="text-5xl font-bold text-blue-600 mb-2">7+</div>
                <div className="text-gray-700 font-semibold text-lg">Services & Applications</div>
                <div className="text-gray-500 text-sm mt-1">Microservices Architecture & Portals</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
                <div className="text-5xl font-bold text-blue-600 mb-2">4+</div>
                <div className="text-gray-700 font-semibold text-lg">Years Experience</div>
                <div className="text-gray-500 text-sm mt-1">Full Stack Development</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
                <div className="text-5xl font-bold text-blue-600 mb-2">23+</div>
                <div className="text-gray-700 font-semibold text-lg">Technologies</div>
                <div className="text-gray-500 text-sm mt-1">Mastered & Working</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
                <div className="text-5xl font-bold text-blue-600 mb-2">150+</div>
                <div className="text-gray-700 font-semibold text-lg">LeetCode Problems</div>
                <div className="text-gray-500 text-sm mt-1">Solved & Practiced</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

