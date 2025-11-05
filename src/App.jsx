import { useEffect } from "react"
import Header from "./components/Header"
import Home from "./components/Home"
import About from "./components/About"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import AOS from "aos"
import "aos/dist/aos.css"




export default function App() { // State management with useState
   // Effect hook to initialize AOS animations
  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <div className="font-sans text-gray-900">
      <Header />
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}
