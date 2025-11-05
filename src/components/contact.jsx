import { Mail, Github, Send } from "lucide-react";
import { Facebook, Instagram } from "lucide-react";

export default function Contact() {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Robeth20", color: "hover:bg-gray-900" },
    { icon: Facebook, label: "Facebook", href: "https://facebook.com/Robeth O. Dimas", color: "hover:bg-blue-700" },
    { icon: Instagram, label: "Instagram", href: "https://instagram.com/r.samid20", color: "hover:bg-pink-500" },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-orange-900 via-orange-800 to-black"
    >
      {/* Glow Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,165,0,0.15),_transparent_70%)]"></div>

      {/* Floating Light Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 8}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Glow Blobs */}
      <div className="absolute top-10 left-20 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center">
        {/* Header */}
        <div className="mb-12 sm:mb-16">
          <span className="inline-block px-4 py-2 bg-black/60 backdrop-blur-sm text-orange-400 rounded-full text-sm font-semibold mb-6 shadow-lg border border-orange-400/30">
            CONTACT ME
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mb-4 sm:mb-6 text-white drop-shadow-[0_2px_8px_rgba(255,140,0,0.6)]">
            Let’s Work Together
          </h2>
        </div>

        {/* Email Button */}
        <div className="mb-8">
          <a
            href="mailto:robethdimas20@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-700 rounded-xl font-semibold hover:from-orange-700 hover:to-amber-800 transition duration-300 shadow-md hover:shadow-lg"
          >
            <Mail className="w-5 h-5" /> Email Me
          </a>
        </div>

        {/* Social Links */}
        <div className="mb-12">
          <p className="text-sm sm:text-base text-gray-400 mb-6">
            Or connect with me on social media
          </p>
          <div className="flex justify-center gap-3 sm:gap-4 flex-wrap">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group w-12 h-12 sm:w-14 sm:h-14 bg-black/70 border border-orange-400/30 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 ${social.color} hover:text-white`}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400 group-hover:text-white transition-colors duration-300" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-orange-500"></div>
          <span className="text-xs sm:text-sm text-orange-300 font-medium tracking-widest">
            © 2025 Robeth O. Dimas. All rights reserved.
          </span>
          <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-orange-500"></div>
        </div>
      </div>
    </section>
  );
}
