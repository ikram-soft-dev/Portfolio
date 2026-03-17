"use client"
import { motion } from "framer-motion"
import { SparklesIcon, CodeBracketIcon, LightBulbIcon, HeartIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline"

export default function About() {
  return (
    <section id="about" className="py-16 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            About Me
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Passionate about building the future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold">Code & AI</span>.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="prose max-w-none text-slate-300 text-lg leading-relaxed space-y-6">
              <p>
                Hello! I'm a dedicated <span className="font-bold text-blue-400">AI & Backend Developer</span> with a knack for turning complex problems into elegant solutions. 
                My journey involves deep diving into Python, Flask, and the fascinating world of Natural Language Processing.
              </p>
              <p>
                I don't just write code; I design <span className="font-bold text-white">intelligent systems</span>. 
                Whether it's deploying scalable backend APIs or integrating state-of-the-art ML models, I focus on performance, reliability, and user impact.
              </p>
              <p>
                My mission is to bridge the gap between theoretical AI research and practical, production-ready applications that solve real-world challenges.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="/CV.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-slate-300 rounded-full font-semibold hover:border-blue-500 hover:text-blue-400 transition-all bg-slate-950/50 hover:bg-slate-900"
              >
                <ArrowDownTrayIcon className="w-5 h-5" />
                View My CV
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all shadow-md">
                <SparklesIcon className="w-5 h-5" />
                Let's Connect
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { number: "2+", label: "Years Experience", icon: LightBulbIcon, color: "from-blue-500 to-blue-700" },
              { number: "10+", label: "Projects Completed", icon: CodeBracketIcon, color: "from-purple-500 to-indigo-600" },
              { number: "5+", label: "Core Tech Stack", icon: SparklesIcon, color: "from-cyan-500 to-blue-600" },
              { number: "100%", label: "Commitment", icon: HeartIcon, color: "from-rose-500 to-pink-600" }
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 rounded-2xl relative overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`} />
                  
                  <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg shadow-blue-500/20`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm font-medium text-slate-400">
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
