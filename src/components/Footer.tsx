"use client"
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/m-ikram-1216843a7/", color: "hover:text-blue-400" },
    { name: "GitHub", icon: FaGithub, href: "https://github.com/ikram-soft-dev", color: "hover:text-white" },
    { name: "Facebook", icon: FaFacebook, href: "#", color: "hover:text-blue-400" },
    { name: "Instagram", icon: FaInstagram, href: "#", color: "hover:text-pink-400" },
  ]

  return (
    <footer className="bg-slate-900/60 backdrop-blur-lg py-12 border-t border-slate-700/60 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright */}
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-slate-400 text-sm">
              © {currentYear} <span className="font-semibold text-white">Muhammad Ikram</span>. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 order-1 md:order-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-slate-500 hover:scale-110 transition-all duration-300 ${social.color}`}
                aria-label={social.name}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
