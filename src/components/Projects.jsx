import { ArrowUpRight, Github, Globe } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Coffee Menu",
      description:
        "My First Activity in ITEC-50.",
      github: "https://github.com/Robeth20/Coffee_Menu.git",
      demo: "https://robeth20.github.io/Coffee_Menu/coffeshop.html",
      image:
        "/images/Picture3.png",
      tech: ["HTML", "CSS"],
    },
    {
      title: "My Music Video",
      description:
        "My Activity in ITEC-50.",
      github: "https://github.com/Robeth20/My.Music.Video.git",
      demo: "https://robeth20.github.io/My.Music.Video/index.html",
      image:
        "/images/Picture4.png",
      tech: ["HTML", "CSS"],
    },
  ]

  return (
    <section
      id="projects"
      className="relative min-h-screen py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 
                 bg-gradient-to-br from-[#1a0f00] via-[#2a1200] to-[#1a0f00] overflow-hidden text-white"
    >
      {/* 🏀 Animated Glow Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15)_0%,transparent_70%)]"></div>

      {/* 🏀 Floating Sparks */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* 🟠 Section Header */}
      <div className="max-w-7xl mx-auto mb-12 sm:mb-16 lg:mb-20 relative z-10 text-center">
        <span className="inline-block px-4 py-2 bg-orange-500/10 text-orange-400 border border-orange-500/30 rounded-full text-sm font-semibold mb-4 shadow-[0_0_10px_#f97316]">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_#f97316]">
          Featured Projects
        </h2>
        
      </div>

      {/* 🧱 Projects Grid */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid gap-8 sm:gap-10 lg:gap-12 grid-cols-1 lg:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-[#111]/80 rounded-3xl overflow-hidden border border-orange-500/20 
                         shadow-[0_0_20px_rgba(249,115,22,0.2)] hover:shadow-[0_0_35px_rgba(249,115,22,0.4)] 
                         transition-all duration-500"
            >
              {/* 🏀 Project Image */}
              <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden bg-gradient-to-br from-orange-500 to-amber-600">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* 🔗 Floating Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 bg-black/50 rounded-full text-white hover:bg-orange-500 transition-colors"
    >
      <Github className="w-5 h-5" />
    </a>
  )}
  {project.demo && project.demo !== "#" && (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 bg-black/50 rounded-full text-white hover:bg-amber-500 transition-colors"
    >
      <Globe className="w-5 h-5" />
    </a>
  )}
                 
                 
                </div>
              </div>

              {/* 📋 Project Content */}
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-orange-300 mb-3 group-hover:text-amber-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* 🧠 Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-[#1a1a1a] border border-orange-500/30 text-orange-300 rounded-lg text-xs sm:text-sm font-medium 
                                 hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 🚀 View Project Link */}
                <a
                  href={project.demo}
                  className="inline-flex items-center gap-2 text-orange-400 font-semibold text-sm sm:text-base group/link hover:gap-3 transition-all duration-300"
                >
                  View Project
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 🏗️ Coming Soon Box */}
        {projects.length % 2 !== 0 && (
          <div className="mt-12 text-center">
            <div className="inline-block p-8 sm:p-12 bg-[#111]/80 border border-orange-500/30 rounded-3xl shadow-[0_0_20px_rgba(249,115,22,0.3)]">
              <h3 className="text-xl sm:text-2xl font-bold text-orange-300 mb-3">
                More Projects Coming Soon
              </h3>
              <p className="text-gray-300 mb-6">
                I’m constantly working on new and exciting projects
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg"
              >
                Get in Touch
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* ⚙️ Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  )
}
