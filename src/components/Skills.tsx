"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { 
  CpuChipIcon, 
  CodeBracketIcon, 
  ServerIcon, 
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ArrowsRightLeftIcon,
  CircleStackIcon,
  CommandLineIcon,
  RocketLaunchIcon,
  CodeBracketSquareIcon,
  LinkIcon,
  FaceSmileIcon
} from "@heroicons/react/24/outline"

const skills = [
  { name: "Generative AI", icon: CpuChipIcon, category: "AI" },
  { name: "Python Programming", icon: CodeBracketIcon, category: "Programming" },
  { name: "Backend Development", icon: ServerIcon, category: "Development" },
  { name: "Machine Learning", icon: ChartBarIcon, category: "AI" },
  { name: "Natural Language Processing", icon: ChatBubbleLeftRightIcon, category: "AI" },
  { name: "API Development", icon: ArrowsRightLeftIcon, category: "Development" },
  { name: "Database Management", icon: CircleStackIcon, category: "Development" },
  { name: "Version Control", icon: CommandLineIcon, category: "Tools" },
  { name: "Model Deployment", icon: RocketLaunchIcon, category: "AI" },
  { name: "Git & GitHub", icon: CodeBracketSquareIcon, category: "Tools" },
  { name: "LangChain", icon: LinkIcon, category: "AI" },
  { name: "OpenAI API", icon: FaceSmileIcon, category: "AI" },
]

const categories = ["All", ...Array.from(new Set(skills.map(s => s.category)))]

export default function Skills() {
  const [filter, setFilter] = useState("All")

  const filteredSkills = skills.filter(skill => 
    filter === "All" ? true : skill.category === filter
  )

  return (
    <section id="skills" className="py-16 relative overflow-hidden">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-x">Expertise</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A showcase of my technical proficiency and tools I use to build solutions.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/25 scale-105"
                  : "bg-slate-900/50 text-slate-400 border-slate-700 hover:border-blue-500 hover:bg-slate-800 hover:text-blue-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className="glass-card group relative p-6 rounded-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 mb-4 rounded-xl bg-slate-950 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md group-hover:shadow-blue-500/20">
                      <Icon className="w-8 h-8 text-slate-400 group-hover:text-blue-400 transition-colors duration-300" />
                    </div>
                    
                    <h3 className="font-bold text-slate-200 mb-1 group-hover:text-blue-400 transition-colors duration-300">
                      {skill.name}
                    </h3>
                    
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {skill.category}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
