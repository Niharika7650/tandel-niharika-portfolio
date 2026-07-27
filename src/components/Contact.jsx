import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import contactData from '../data/contactData'

const initialState = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)
  const formRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      return 'Please fill in all fields.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return 'Please use a valid email address.'
    }
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const error = validate()
    if (error) {
      setStatus({ type: 'error', message: error })
      return
    }
    setLoading(true)
    setStatus({ type: '', message: '' })
    // Simulate sending - replace with EmailJS or your service
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setStatus({ type: 'success', message: 'Message sent successfully! I will reply soon.' })
      setForm(initialState)
      formRef.current?.reset()
    } catch {
      setStatus({ type: 'error', message: 'Unable to send message right now.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 px-6">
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
              <p className="section-label">Contact</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                Let's Build Something Great
              </h2>
              <p className="max-w-3xl text-slate-400 leading-relaxed">
                I'm available for internships, entry-level opportunities, and interesting software
                development projects.
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 md:p-8 space-y-5"
            >
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30">
                <Mail className="h-5 w-5 text-cyan-300 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <a href={`mailto:${contactData.email}`} className="text-sm text-white hover:text-cyan-300 transition-colors">
                    {contactData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30">
                <FaGithub className="h-5 w-5 text-cyan-300 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">GitHub</p>
                  <a
                    href={contactData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-cyan-300 transition-colors"
                  >
                    {contactData.github.replace('https://', '')}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30">
                <FaLinkedin className="h-5 w-5 text-cyan-300 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">LinkedIn</p>
                  <a
                    href={contactData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-cyan-300 transition-colors"
                  >
                    {contactData.linkedin.replace('https://', '')}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-cyan-400/30">
                <MapPin className="h-5 w-5 text-cyan-300 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm text-white">{contactData.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Right - Contact Form */}
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-6 md:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm text-slate-400">
                  <span>Your Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50 focus:bg-white/10"
                  />
                </label>
                <label className="space-y-1.5 text-sm text-slate-400">
                  <span>Your Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50 focus:bg-white/10"
                  />
                </label>
              </div>

              <label className="space-y-1.5 text-sm text-slate-400">
                <span>Subject</span>
                <input
                  name="subject"
                  type="text"
                  required
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50 focus:bg-white/10"
                />
              </label>

              <label className="space-y-1.5 text-sm text-slate-400">
                <span>Your Message</span>
                <textarea
                  name="message"
                  rows="5"
                  required
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50 focus:bg-white/10 resize-none"
                />
              </label>

              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status.type === 'success' ? 'text-cyan-300' : 'text-red-400'
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl btn-gradient px-6 py-3 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

