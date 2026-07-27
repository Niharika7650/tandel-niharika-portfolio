import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import contactData from '../data/contactData'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="px-6 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="glass-card p-8 md:p-10">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="text-center md:text-left space-y-1">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 font-medium">
                {contactData.name}
              </p>
              <h3 className="text-xl font-semibold text-white">{contactData.role}</h3>
              <p className="text-sm text-slate-500">
                &copy; {currentYear} {contactData.name}. All Rights Reserved.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={contactData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${contactData.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

