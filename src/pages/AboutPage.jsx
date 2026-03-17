import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 pt-32 pb-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Profile Avatar with Animation */}
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-70 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-linear-to-rrom-blue-500 to-purple-500 rounded-full flex items-center justify-center text-5xl font-bold text-white shadow-2xl float-animation">
                JD
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">About</span>
              <span className="text-white"> Me</span>
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed">
              Hi, I'm a passionate self-taught frontend developer who built this
              project to demonstrate my skills and land my first developer role.
            </p>

            {/* Social Links */}
            <div className="flex justify-center space-x-4 mt-8">
              <a
                href="https://github.com/myangga7"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 bg-slate-800/80 backdrop-blur rounded-2xl hover:bg-slate-700 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-slate-300 group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-300"></div>
              </a>

              <a
                href="https://www.linkedin.com/in/angga-n-96181157/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 bg-slate-800/80 backdrop-blur rounded-2xl hover:bg-slate-700 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-slate-300 group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-300"></div>
              </a>

              <a
                href="mailto:angga7nugraha@gmail.com"
                className="group relative p-4 bg-slate-800/80 backdrop-blur rounded-2xl hover:bg-slate-700 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-slate-300 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-300"></div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        {/* Project Overview */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="glass-card p-8 rounded-3xl hover-lift">
            <div className="w-16 h-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">The Project</h2>
            <p className="text-slate-300 leading-relaxed">
              CryptoTracker is a real-time cryptocurrency dashboard built as a
              portfolio project to demonstrate frontend development skills. It
              features live price tracking, interactive charts, and a personal
              watchlist system.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl hover-lift">
            <div className="w-16 h-16 bg-linear-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                Real-time price data from CoinCap API
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                Interactive charts with multiple timeframes
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                Personal watchlist with localStorage persistence
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                Responsive design for all devices
              </li>
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="glass-card p-8 rounded-3xl mb-8">
          <h2 className="text-3xl font-bold gradient-text mb-8 text-center">
            Tech Stack
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
              {
                name: "Tailwind",
                icon: "🎨",
                color: "from-teal-500 to-green-500",
              },
              {
                name: "Zustand",
                icon: "🐻",
                color: "from-yellow-500 to-orange-500",
              },
              {
                name: "Recharts",
                icon: "📊",
                color: "from-purple-500 to-pink-500",
              },
              {
                name: "Vite",
                icon: "⚡",
                color: "from-indigo-500 to-purple-500",
              },
              { name: "Axios", icon: "🔄", color: "from-red-500 to-pink-500" },
              {
                name: "CoinCap",
                icon: "📡",
                color: "from-green-500 to-emerald-500",
              },
              {
                name: "Vercel",
                icon: "🚀",
                color: "from-slate-500 to-gray-500",
              },
              { name: "Git", icon: "📦", color: "from-orange-500 to-red-500" },
              {
                name: "Figma",
                icon: "🎯",
                color: "from-purple-500 to-indigo-500",
              },
            ].map((tech, index) => (
              <div
                key={index}
                className="group relative p-6 bg-slate-800/50 rounded-2xl text-center hover-lift"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-r ${tech.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                ></div>
                <div className="relative">
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                    {tech.icon}
                  </div>
                  <h3 className="font-semibold text-white">{tech.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Journey */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1 h-8 bg-linear-to-b from-blue-500 to-purple-500 rounded-full mr-3"></span>
              My Learning Journey
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-blue-400 font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Started with HTML/CSS
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Built basic static websites to understand the fundamentals
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-purple-400 font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Mastered JavaScript
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Learned DOM manipulation, async operations, and ES6+
                    features
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-pink-400 font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Dove into React
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Built multiple projects to understand components, hooks, and
                    state
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-green-400 font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Built CryptoTracker
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Applied everything I learned to create this production-ready
                    app
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1 h-8 bg-linear-to-b from-green-500 to-teal-500 rounded-full mr-3"></span>
              Challenges Solved
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <h3 className="text-white font-semibold mb-1">
                  API Integration
                </h3>
                <p className="text-slate-400 text-sm">
                  Implemented multiple API fallback system to ensure app always
                  works
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4 py-2">
                <h3 className="text-white font-semibold mb-1">
                  Real-time Updates
                </h3>
                <p className="text-slate-400 text-sm">
                  Simulated live price changes and WebSocket integration
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4 py-2">
                <h3 className="text-white font-semibold mb-1">
                  State Persistence
                </h3>
                <p className="text-slate-400 text-sm">
                  Used Zustand with localStorage for watchlist persistence
                </p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4 py-2">
                <h3 className="text-white font-semibold mb-1">
                  Responsive Design
                </h3>
                <p className="text-slate-400 text-sm">
                  Mobile-first approach with Tailwind CSS for all screen sizes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="glass-card p-12 rounded-3xl text-center relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to build something{" "}
              <span className="gradient-text">amazing?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              I'm actively looking for my first frontend developer role. Let's
              connect!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="group relative px-8 py-4 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/30 transition-all"
              >
                <span className="relative z-10">Explore CryptoTracker</span>
                <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>

              <a
                href="mailto:angga7nugraha@gmail.com"
                className="group relative px-8 py-4 bg-slate-800 text-white rounded-2xl font-semibold text-lg hover:bg-slate-700 transition-all flex items-center justify-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>Hire Me</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
