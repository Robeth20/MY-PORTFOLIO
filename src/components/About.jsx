import { Download, Eye } from "lucide-react"

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 flex items-center overflow-hidden 
                 bg-gradient-to-br from-[#1a0f00] via-[#2a1200] to-[#1a0f00] text-white"
    >
      {/* 🏀 Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15)_0%,transparent_70%)]"></div>

      {/* 🏀 Floating Sparks */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 8}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* 🟠 Glows */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

      {/* 🌟 Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-10 md:gap-16">
        
        {/* 🖼️ Left Side - Profile Picture */}
        <div className="flex-shrink-0">
          <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.5)] animate-spin-slow">
            <img
              src="/images/pics1.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 🧑‍💻 Right Side */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_#f97316]">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full shadow-[0_0_10px_#f97316] mb-8"></div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed">
            Hi! I'm{" "}
            <span className="font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Robeth O. Dimas
            </span>
            , a passionate web developer who enjoys creating clean, responsive,
            and user-friendly websites. I love turning ideas into functional designs
            using HTML, CSS, JavaScript, and modern frameworks. My goal is to build
            websites that not only look great but also provide a smooth and engaging
            user experience.
          </p>

          {/* 🌐 Languages Section */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4 text-orange-300">Languages I Use:</h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-8">
              {[
                { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "PHP", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
                

              ].map((lang, i) => (
                <div key={i} className="group flex flex-col items-center hover:scale-110 transition-transform duration-300">
                  <img
                    src={lang.src}
                    alt={lang.name}
                    className="w-12 h-12 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(249,115,22,0.9)] transition-all duration-300"
                  />
                  <span className="mt-2 text-sm text-gray-300">{lang.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 🧰 Frameworks & Tools Section */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-4 text-orange-300">Frameworks & Tools:</h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-8">
              {[
                { name: "Bootstrap", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
                { name: "TailwindCSS", src: "tailwindcss-icon-svgrepo-com.svg" },
                { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
              ].map((tool, i) => (
                <div key={i} className="group flex flex-col items-center hover:scale-110 transition-transform duration-300">
                  <img
                    src={tool.src}
                    alt={tool.name}
                    className="w-12 h-12 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(249,115,22,0.9)] transition-all duration-300"
                  />
                  <span className="mt-2 text-sm text-gray-300">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 🔘 Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold 
                         shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.7)] hover:scale-105 transition-transform duration-300"
            >
              <Eye className="w-5 h-5" />
              View My Works
            </a>

            <a
              href="/Dimas-R.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-orange-400 text-orange-300 font-semibold 
                         hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white transition-all duration-300"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* ⚙️ Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
