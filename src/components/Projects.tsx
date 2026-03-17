"use client"
import { motion } from "framer-motion"
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, CommandLineIcon, SparklesIcon } from "@heroicons/react/24/outline"
import { projects } from "../data/projects"

export default function Projects() {
  return (
    <section id="projects" className="py-16 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold tracking-wide uppercase border border-blue-500/20 shadow-sm shadow-blue-500/10">
            <SparklesIcon className="w-5 h-5" />
            <span>My Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-x">Projects</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Innovating with AI and building robust backend solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card group relative flex flex-col rounded-2xl overflow-hidden"
            >
              {/* Gradient Border Overlay on Hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/20 transition-colors duration-300 pointer-events-none z-20" />
              
              {/* Top Accent Line */}
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Project Image */}
              {project.image && (
                <div className="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
              )}

              <div className="p-8 flex-1 flex flex-col relative z-10">
                {/* Icon Placeholder - Only show if no image */}
                {!project.image && (
                  <div className="w-14 h-14 mb-6 rounded-xl bg-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-gradient-to-br group-hover:from-blue-500/10 group-hover:to-purple-500/10 border border-white/10">
                     <CommandLineIcon className="w-7 h-7 text-blue-400" />
                  </div>
                )}

                <div className="mb-auto">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-6 line-clamp-3 text-sm">
                    {project.description}
                  </p>
                
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-slate-800 text-slate-400 text-xs font-medium rounded-full border border-slate-700 group-hover:border-blue-500/30 group-hover:bg-blue-500/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-white/10 mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-500 transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/20"
                  >
                    <CodeBracketIcon className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-transparent text-slate-300 border border-white/10 rounded-xl font-medium text-sm hover:border-blue-400 hover:text-blue-400 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10"
                  >
                    <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
