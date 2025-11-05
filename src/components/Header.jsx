import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] backdrop-blur-md border-b border-orange-500/30 shadow-[0_0_20px_#f97316]/20 animate-gradient-x">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 text-white">
        
        {/* 🏀 Logo/Title */}
        <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-wide flex items-center gap-2">
          <span className="inline-block w-5 h-5 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 shadow-[0_0_10px_#f97316] animate-bounce"></span>
          <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_#f97316]">
            RD 
          </span>
        </h1>

        {/* 🧭 Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-gray-100 hover:text-orange-400 transition-colors duration-300 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden focus:outline-none text-orange-400 hover:text-orange-300 transition"
          aria-label="Toggle menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </nav>

      {/* 📱 Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700 bg-[length:200%_200%] animate-gradient-x border-t border-orange-400/20 shadow-inner">
          <div className="container mx-auto px-4 py-4 space-y-4 text-center">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={toggleMenu}
                className="block text-white text-lg font-medium hover:text-orange-300 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 🎨 Animation Styles */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 10s ease infinite;
        }
      `}</style>
    </header>
  )
}
