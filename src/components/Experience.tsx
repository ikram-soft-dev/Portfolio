"use client"
import { motion } from "framer-motion"
import { BriefcaseIcon, CalendarIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline"

const experiences = [
  {
    id: 1,
    role: "AI Intern | Backend Developer",
    company: "Freelance / Remote",
    period: "2023 - Present",
    description: [
      "Architected and deployed scalable backend APIs using Python & Flask.",
      "Developed NLP pipelines for automated text analysis and sentiment detection.",
      "Integrated machine learning models into production environments.",
      "Optimized database queries and API response times by 40%."
    ],
    technologies: ["Python", "Flask", "NLP", "Machine Learning", "PostgreSQL", "Docker"]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-12 relative overflow-hidden">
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
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-x">Experience</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            My professional journey and contributions to the tech world.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-full"></div>
          
          <div className="space-y-8 md:space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node/Dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-slate-900 border-4 border-blue-600 rounded-full z-10 flex items-center justify-center shadow-lg shadow-blue-500/20 mt-1.5 md:mt-0 group-hover:scale-110 transition-transform duration-300">
                  <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping" />
                </div>

                {/* Content Spacer for Desktop */}
                <div className="hidden md:block w-1/2" />

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                  index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'
                }`}>
                  <div className="glass-card group relative p-5 md:p-6 rounded-2xl overflow-hidden hover:-translate-y-1">
                    
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-slate-200 group-hover:text-blue-400 transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-400 mt-1 font-medium">
                          <BuildingOfficeIcon className="w-5 h-5 text-blue-500" />
                          {exp.company}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-semibold whitespace-nowrap self-start sm:self-center group-hover:bg-blue-500/20 transition-colors border border-blue-500/20">
                        <CalendarIcon className="w-4 h-4" />
                        {exp.period}
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-3 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-400">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                          <span className="leading-relaxed group-hover:text-slate-200 transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {exp.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-slate-950 text-slate-400 text-xs font-medium rounded-md hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
