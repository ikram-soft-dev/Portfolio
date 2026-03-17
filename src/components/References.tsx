"use client"
import { motion } from "framer-motion"
import { UserCircleIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline"

const references = [
  {
    id: 1,
    name: "Muhammad Anas",
    role: "Software Developer",
    phone: "+92 344 0674144",
    email: "ans.soft.dev@gmail.com",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    name: "Muhammad Jabbar",
    role: "Software Developer",
    phone: "+92 300 4589084",
    email: "jabbar.fastnu@gmail.com",
    color: "from-purple-500 to-pink-500"
  }
]

export default function References() {
  return (
    <section id="references" className="py-12 relative overflow-hidden">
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
            References
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Professional endorsements and contact information.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {references.map((ref, index) => (
            <motion.div
              key={ref.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass-card relative p-6 rounded-3xl overflow-hidden group"
            >
               {/* Top Gradient Bar */}
               <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${ref.color}`} />

              <div className="flex items-center gap-6 mb-8">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${ref.color} p-1`}>
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                    <UserCircleIcon className={`w-10 h-10 text-transparent bg-clip-text bg-gradient-to-br ${ref.color}`} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {ref.name}
                  </h3>
                  <p className="text-blue-400 font-medium">
                    {ref.role}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={`tel:${ref.phone}`}
                  className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-blue-500/10 transition-colors group/link border border-slate-700"
                >
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center shadow-sm group-hover/link:scale-110 transition-transform">
                    <PhoneIcon className="w-5 h-5 text-slate-400 group-hover/link:text-blue-400" />
                  </div>
                  <span className="text-slate-300 font-medium group-hover/link:text-blue-400 transition-colors">
                    {ref.phone}
                  </span>
                </a>

                <a
                  href={`mailto:${ref.email}`}
                  className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-purple-500/10 transition-colors group/link border border-slate-700"
                >
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center shadow-sm group-hover/link:scale-110 transition-transform">
                    <EnvelopeIcon className="w-5 h-5 text-slate-400 group-hover/link:text-purple-400" />
                  </div>
                  <span className="text-slate-300 font-medium group-hover/link:text-purple-400 transition-colors">
                    {ref.email}
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
