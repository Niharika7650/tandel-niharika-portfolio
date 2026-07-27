import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Briefcase } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 px-6">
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
              <p className="section-label">Experience</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                Building While Learning
              </h2>
              <p className="max-w-3xl text-slate-400 leading-relaxed">
                My experience comes from academic projects, hands-on development, and continuous
                learning across modern technologies.
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            {/* Development Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 md:p-8 transition-all duration-300 hover:border-cyan-400/30 hover:shadow-glow"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 mb-4">
                <Briefcase className="h-6 w-6" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300 font-medium mb-1">
                Development
              </p>
              <h3 className="text-xl font-semibold text-white mt-3">Personal Projects &amp; Development</h3>
              <p className="text-sm text-slate-500 mt-1">2023 - Present</p>
              <p className="text-sm text-slate-400 leading-relaxed mt-4">
                Developing modern web applications and continuously learning Full Stack Development
                while working on practical academic and personal projects.
              </p>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-6 md:p-8 transition-all duration-300 hover:border-cyan-400/30 hover:shadow-glow"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 mb-4">
                <GraduationCap className="h-6 w-6" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300 font-medium mb-1">
                Education
              </p>

              <div className="mt-4 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Master of Computer Applications (MCA)
                  </h3>
                  <p className="text-sm text-slate-400">Uka Tarsadia University</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">2025 - Present</span>
                    <span className="text-xs rounded-full bg-cyan-400/10 px-2 py-0.5 text-cyan-300">
                      Pursuing
                    </span>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <h3 className="text-lg font-semibold text-white">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-sm text-slate-400">Veer Narmad South Gujarat University</p>
                  <p className="text-xs text-slate-500 mt-1">2022 - 2025</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

