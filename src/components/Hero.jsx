import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin, ChevronDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import useTypewriter from '../hooks/useTypewriter'
import contactData from '../data/contactData'

export default function Hero() {
  const typedText = useTypewriter(
    ['Full Stack Developer', 'React.js Developer', 'Web Developer', 'Software Developer'],
    80,
    1600
  )

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="glass-card p-8 md:p-12 lg:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr] items-start">
            {/* Left Column */}
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/5 px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-cyan-300 font-medium">
                Open to Internships &amp; Entry-Level Roles
              </div>

              <div className="space-y-5">
                <div className="space-y-3">
                  <h1
                    id="hero-heading"
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-tight"
                  >
                    Hi, I'm{' '}
                    <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Tandel Niharika
                    </span>{' '}
                    👋
                  </h1>
                  <p className="text-xl font-medium text-cyan-300">
                    {typedText}
                    <span className="text-cyan-300 animate-pulse">|</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <p className="text-slate-300 leading-relaxed">
                    I am a passionate MCA student and aspiring Full Stack Developer who enjoys
                    building modern, responsive, and user-friendly web applications. I love learning
                    new technologies and turning ideas into practical software solutions.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full btn-gradient px-6 py-3 text-sm font-semibold"
                >
                  Hire Me
                </a>
                <a
                  href={contactData.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 hover:shadow-glow"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Resume
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full border border-cyan-400/20 px-6 py-3 text-sm font-medium text-cyan-300 transition-all hover:bg-cyan-400/10"
                >
                  View Projects <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={contactData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
                >
                  <FaGithub className="h-5 w-5" />
                </a>
                <a
                  href={contactData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
                >
                  <FaLinkedin className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${contactData.email}`}
                  aria-label="Send email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-glow"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Right Column - Contact Card */}
            <div className="space-y-5">
              <div className="glass-card p-6">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300 font-medium">
                      Location
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold text-white">{contactData.location}</p>
                  </div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={`mailto:${contactData.email}`}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30 hover:bg-white/10"
                  >
                    <Mail className="h-5 w-5 text-cyan-300 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                        Email
                      </p>
                      <p className="text-sm text-white mt-0.5">{contactData.email}</p>
                    </div>
                  </a>
                  <a
                    href={contactData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30 hover:bg-white/10"
                  >
                    <FaGithub className="h-5 w-5 text-cyan-300 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                        GitHub
                      </p>
                      <p className="text-sm text-white mt-0.5">github.com/Niharika7650</p>
                    </div>
                  </a>
                  <a
                    href={contactData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30 hover:bg-white/10"
                  >
                    <FaLinkedin className="h-5 w-5 text-cyan-300 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                        LinkedIn
                      </p>
                      <p className="text-sm text-white mt-0.5">linkedin.com/in/tandel-niharika-6393192aa</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30 hover:bg-white/10">
                    <MapPin className="h-5 w-5 text-cyan-300 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                        Location
                      </p>
                      <p className="text-sm text-white mt-0.5">{contactData.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll Indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="flex justify-center"
              >
                <a
                  href="#about"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 animate-bounce"
                >
                  <ChevronDown className="h-5 w-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

