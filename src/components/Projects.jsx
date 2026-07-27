import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import projectsData from '../data/projectsData'

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 px-6">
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
              <p className="section-label">Projects</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">Selected Work</h2>
              <p className="max-w-3xl text-slate-400 leading-relaxed">
                Here are some of the projects I have built while learning and applying modern
                software development technologies.
              </p>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {projectsData.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-glow group"
              >
                {/* Project Image */}
                {project.image && (
                  <div className="relative w-full h-[240px] overflow-hidden rounded-t-3xl">
                    <img
                      src={project.image}
                      alt={project.imageAlt || `${project.title} project preview`}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-80"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(2,6,23,0.8)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                )}

                {/* Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="text-sm text-slate-400 mt-1">{project.subtitle}</p>
                    </div>
                    {project.featured && (
                      <span className="shrink-0 inline-flex items-center rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300 border border-cyan-400/20">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="px-6">
                  <p className="text-sm text-slate-400 leading-relaxed">{project.description}</p>
                </div>

                {/* Features */}
                <div className="px-6 mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.features.slice(0, 4).map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {feat}
                      </span>
                    ))}
                    {project.features.length > 4 && (
                      <span className="inline-flex rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-500">
                        +{project.features.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Technologies */}
                <div className="px-6 mt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 pt-4 flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition-all hover:bg-white/10 hover:border-cyan-400/30"
                    >
                      <FaGithub className="h-4 w-4" /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full btn-gradient px-4 py-2 text-sm font-semibold"
                    >
                      <FaExternalLinkAlt className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

