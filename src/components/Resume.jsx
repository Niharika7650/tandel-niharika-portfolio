import React from 'react'
import { motion } from 'framer-motion'
import { Download, Eye } from 'lucide-react'
import contactData from '../data/contactData'

export default function Resume() {
  return (
    <section id="resume" className="py-16 md:py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <p className="section-label">Resume</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                Let's Build Something Great
              </h2>
              <p className="max-w-2xl text-slate-400 leading-relaxed">
                Interested in working together or learning more about my skills and projects?
                Download my resume or view it online.
              </p>
              {/* Note about resume file */}
              <p className="text-xs text-slate-600">
                Note: Place your resume PDF at{' '}
                <code className="text-slate-400 bg-white/5 px-1.5 py-0.5 rounded">
                  public/resume/Tandel-Niharika-Resume.pdf
                </code>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={contactData.resumePath}
                download="Tandel-Niharika-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href={contactData.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 hover:shadow-glow"
              >
                <Eye className="h-4 w-4" />
                View Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

