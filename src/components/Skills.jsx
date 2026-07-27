import React from 'react'
import { motion } from 'framer-motion'
import skillsData from '../data/skillsData'

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          {/* Section Header */}
          <div className="glass-card p-8 md:p-10">
            <div className="space-y-4">
              <p className="section-label">Skills</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                Technologies I Work With
              </h2>
              <p className="max-w-3xl text-slate-400 leading-relaxed">
                I work with modern frontend, backend, database, and development technologies to
                build practical and scalable applications.
              </p>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-glow"
              >
                <h3 className="text-lg font-semibold text-white mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-all hover:border-cyan-400/30 hover:bg-cyan-400/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

