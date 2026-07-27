import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Brain, Heart, Zap } from 'lucide-react'
import contactData from '../data/contactData'

const features = [
  {
    icon: Rocket,
    title: 'Fast Learner',
    description: 'I adapt quickly to new technologies, frameworks, and project requirements.',
  },
  {
    icon: Brain,
    title: 'Problem Solver',
    description:
      'I enjoy solving real-world problems and converting ideas into practical technical solutions.',
  },
  {
    icon: Heart,
    title: 'Passionate Developer',
    description: 'I care about creating clean, responsive, and user-friendly applications.',
  },
  {
    icon: Zap,
    title: 'Clean Code',
    description: 'I focus on readable, maintainable, and scalable code.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="glass-card p-8 md:p-10">
            <div className="space-y-4">
              <p className="section-label">About</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">About My Journey</h2>
              <div className="max-w-3xl space-y-4 text-slate-300 leading-relaxed">
                <p>
                  My journey into software development started with curiosity about how websites and
                  applications work. I gradually explored frontend development, backend development,
                  databases, and full stack technologies while building practical projects.
                </p>
                <p>
                  I am currently pursuing my MCA and continuously improving my development skills by
                  working on real-world projects and learning modern technologies.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-glow group"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 mb-4 transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

