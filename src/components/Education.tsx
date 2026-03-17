"use client"
import { motion } from "framer-motion"
import { AcademicCapIcon, BookOpenIcon, CalendarIcon } from "@heroicons/react/24/outline"

const education = [
  {
    id: 1,
    degree: "Bachelor in Computer Science",
    institution: "Khwaja Fareed University, Rahim Yar Khan",
    period: "2021 – 2025",
    description: "Specialized in Software Engineering and Artificial Intelligence. Graduated with honors.",
    icon: AcademicCapIcon,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    degree: "Generative AI Program",
    institution: "Akhuwat University, Faisalabad",
    period: "6 Months",
    description: "Intensive training in LLMs, Prompt Engineering, and building AI-driven applications.",
    icon: BookOpenIcon,
    color: "from-purple-500 to-pink-500"
  }
]

export default function Education() {
  return (
    <section id="education" className="py-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-x">Education</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Academic background and qualifications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => {
            const Icon = edu.icon
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-card relative p-6 rounded-3xl overflow-hidden group"
              >
                {/* Top Gradient Bar */}
                <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${edu.color}`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">
                    {edu.degree}
                  </h3>
                  
                  <div className="text-blue-400 font-semibold mb-4 text-lg">
                    {edu.institution}
                  </div>

                  <div className="flex items-center gap-2 text-slate-300 text-sm font-medium mb-4 bg-slate-800/50 w-fit px-3 py-1 rounded-full border border-slate-700 shadow-sm">
                    <CalendarIcon className="w-4 h-4" />
                    {edu.period}
                  </div>

                  <p className="text-slate-400 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
