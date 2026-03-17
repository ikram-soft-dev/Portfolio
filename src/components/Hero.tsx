"use client"
import { motion } from "framer-motion"
import { ArrowDownIcon } from "@heroicons/react/24/outline"
import NextImage from "next/image"

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 md:pt-0 bg-transparent">
      {/* Background gradient - Subtle mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.1),rgba(147,51,234,0.05),rgba(2,6,23,0))]" />
      
      {/* Floating 3D Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-64 h-64 bg-blue-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-30"
        />
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 w-80 h-80 bg-purple-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-30"
        />
      </div>

      <div className="relative z-10 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left z-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-slate-950/50 backdrop-blur-sm border border-blue-500/20 rounded-full shadow-lg shadow-blue-500/5 cursor-default"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-blue-200 text-sm font-semibold tracking-wide uppercase">Available for work</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white leading-[1.1]">
                Hi, I'm <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 animate-gradient-x pb-2">
                  Muhammad Ikram
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-500 opacity-50 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-400 mb-8 font-medium max-w-xl mx-auto md:mx-0">
                <span className="text-slate-200">Gen AI & Backend Developer</span>
                <span className="block text-base text-slate-500 mt-2 font-normal leading-relaxed">
                  Crafting intelligent digital experiences with modern technologies.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
                >
                  View My Work
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="px-8 py-4 bg-slate-950/50 text-slate-200 font-semibold rounded-full border border-white/10 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-sm backdrop-blur-sm"
                >
                  Contact Me
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Profile Image Section - Orbital Design */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex justify-center md:justify-end relative"
          >
            <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] flex items-center justify-center">
              {/* Outer Orbit */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-full h-full border border-dashed border-slate-700 rounded-full"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full blur-[2px] shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              </motion.div>

              {/* Middle Orbit */}
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-[80%] h-[80%] border border-slate-600 rounded-full"
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full blur-[1px] shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
              </motion.div>

              {/* Inner Glow */}
              <div className="absolute w-[65%] h-[65%] bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-full blur-2xl animate-pulse"></div>

              {/* Image Container */}
              <div className="relative w-[60%] h-[60%] rounded-full p-2 bg-slate-950 shadow-2xl shadow-blue-500/10">
                <div className="w-full h-full rounded-full overflow-hidden relative border-4 border-slate-800/50">
                  <NextImage
                    src="/ikram.pic.jpeg"
                    alt="Muhammad Ikram"
                    fill
                    sizes="(min-width: 1024px) 500px, (min-width: 768px) 450px, 300px"
                    className="object-cover object-top hover:scale-110 transition-transform duration-700"
                    priority
                  />
                </div>
              </div>
              
              {/* Decorative Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-20 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-white/10 hidden md:block"
              >
                <span className="text-2xl">🚀</span>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-4 bottom-20 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-white/10 hidden md:block"
              >
                <span className="text-2xl">💻</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <a href="#about" className="flex flex-col items-center gap-3 group">
          <div className="w-[30px] h-[50px] rounded-full border-2 border-slate-600 flex justify-center p-2 group-hover:border-blue-500 transition-colors">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-slate-400 rounded-full group-hover:bg-blue-500 transition-colors"
            />
          </div>
        </a>
      </motion.div>
    </section>
  )
}
