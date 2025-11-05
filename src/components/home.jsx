import { ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

export default function Home() {
  const [textIndex, setTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)

  const words = ["Robeth O. Dimas", "a Web Developer", "a Computer Science Student "]

  useEffect(() => {
    const currentWord = words[textIndex]
    const typingSpeed = isDeleting ? 50 : 80
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentWord.slice(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setTextIndex((textIndex + 1) % words.length)
        }
      }
    }, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, textIndex])

  // Trigger fade-in effect once
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 sm:px-10 lg:px-20 overflow-hidden bg-gradient-to-br from-[#0d0d0d] via-[#1a1a1a] to-[#000000]"
    >
      {/* 🔶 Animated Basketball Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-800 opacity-25 animate-gradient-x"></div>

      {/* 🏀 Animated Basketballs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-orange-400 to-amber-600 shadow-[0_0_20px_#f97316] animate-bounce-ball"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-black opacity-60"></div>
          </div>
        ))}
      </div>

      {/* 🧑‍💻 LEFT SIDE TEXT */}
      <div
        className={`relative z-10 max-w-xl transform transition-all duration-1000 ${
          fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 text-white">
          Hi, I'm{" "}
          <span className="inline-block min-w-[260px] sm:min-w-[320px] text-left">
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </span>
        </h1>

        {/* 💬 Brief Introduction with Fade */}
        <p
          className={`text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-md mx-auto md:mx-0 transition-all duration-1000 ${
            fadeIn ? "opacity-100 delay-500" : "opacity-0"
          }`}
        >
          A <span className="text-orange-400 font-semibold">web developer</span> is someone who designs and creates websites.
          They make sure that the site looks good, works smoothly, and is easy for users to navigate.
        </p>
      </div>

      {/* 🏀 PROFILE PICTURE */}
      <div
        className={`relative z-10 mt-10 md:mt-0 md:ml-16 transition-all duration-1000 ${
          fadeIn ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full p-[3px] bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-500 shadow-[0_0_40px_#f97316] hover:scale-105 transition-transform duration-500">
          <img
            src="/images/pics.png"
            alt="Profile"
            className="rounded-full w-full h-full object-cover bg-white"
          />
        </div>
      </div>

      {/* ⬇️ Scroll Down */}
      <a
        href="#about"
        className="absolute bottom-6 text-white hover:text-orange-400 transition-all duration-300 group"
      >
        <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10 mx-auto animate-bounce group-hover:scale-110 transition-transform" />
      </a>

      {/* 🧡 Keyframes */}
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
          animation: gradient-x 12s ease infinite;
        }
        @keyframes bounce-ball {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(60px);
          }
        }
        .animate-bounce-ball {
          animation-name: bounce-ball;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>
    </section>
  )
}
