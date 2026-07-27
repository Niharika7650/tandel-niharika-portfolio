import React, { useEffect, useState, useRef, useCallback } from 'react'
import { Menu, X, Moon, Sun, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import contactData from '../data/contactData'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const menuRef = useRef(null)
  const hamburgerRef = useRef(null)
  const linkRefs = useRef({})

  const closeMenu = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeMenu() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeMenu])

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target)
      ) {
        closeMenu()
      }
    }
    document.addEventListener('click', onDoc)
    return () => document.removeEventListener('click', onDoc)
  }, [open, closeMenu])

  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.slice(1))
    const onScroll = () => {
      let current = 'hero'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) current = id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const baseClass = 'fixed top-0 left-0 w-full z-50 transition-all duration-300'

  const getHeaderClass = () => {
    const classes = [baseClass]
    if (scrolled) {
      classes.push(
        'border-b dark:border-white/10 border-black/6',
        'dark:bg-navy-900/95 bg-white/95',
        'backdrop-blur-xl shadow-lg dark:shadow-cyan-500/5 shadow-black/5'
      )
    } else {
      classes.push('bg-transparent border-b border-transparent')
    }
    return classes.join(' ')
  }

  return (
    <header className={getHeaderClass()}>
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 no-underline group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-navy-900 group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-shadow duration-300">
            NT
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold dark:text-white text-gray-900 leading-tight">
              Tandel Niharika
            </div>
            <div className="text-[11px] dark:text-slate-400 text-slate-500 leading-tight">
              Full Stack Developer
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              ref={(el) => { linkRefs.current[link.href] = el }}
              className={`
                relative px-3.5 py-2 rounded-full text-sm font-medium no-underline
                transition-all duration-200
                ${active === link.href.slice(1)
                  ? 'dark:text-cyan-300 text-cyan-600 dark:bg-cyan-400/10 bg-cyan-400/10'
                  : 'dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                }
              `}
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById(link.href.slice(1))
                if (el) el.scrollIntoView({ behavior: 'smooth' })
                closeMenu()
              }}
            >
              {link.label}
              {active === link.href.slice(1) && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}

          {/* View Resume */}
          <a
            href={contactData.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="
              ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold
              no-underline transition-all duration-200
              dark:text-cyan-300 text-cyan-600
              dark:bg-cyan-400/10 bg-cyan-400/10
              dark:border dark:border-cyan-400/20 border border-cyan-400/30
              dark:hover:bg-cyan-400/20 hover:bg-cyan-400/20
              dark:hover:shadow-cyan-500/20 hover:shadow-cyan-500/20 hover:shadow-md
            "
          >
            View Resume
            <ExternalLink size={14} className="shrink-0" />
          </a>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="
              ml-1.5 w-9 h-9 rounded-xl flex items-center justify-center
              transition-all duration-200 cursor-pointer
              dark:text-slate-400 text-slate-500
              dark:border dark:border-white/10 border border-black/10
              dark:bg-white/5 bg-black/5
              dark:hover:text-white hover:text-gray-900
              dark:hover:border-cyan-400/40 hover:border-cyan-400/40
            "
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          ref={hamburgerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="
            md:hidden w-9 h-9 rounded-xl flex items-center justify-center
            transition-all duration-200 cursor-pointer
            dark:text-slate-400 text-slate-500
            dark:border dark:border-white/10 border border-black/10
            dark:bg-white/5 bg-black/5
            dark:hover:text-white hover:text-gray-900
            dark:hover:border-cyan-400/40 hover:border-cyan-400/40
          "
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden border-t dark:border-white/10 border-black/6 dark:bg-navy-900/98 bg-white/98 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.getElementById(link.href.slice(1))
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                    closeMenu()
                  }}
                  className={`
                    block px-4 py-3 rounded-xl text-sm font-medium no-underline
                    transition-all duration-200
                    ${active === link.href.slice(1)
                      ? 'dark:text-cyan-300 text-cyan-600 dark:bg-cyan-400/10 bg-cyan-400/10 dark:border-l-2 border-l-2 dark:border-l-cyan-400 border-l-cyan-500'
                      : 'dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                    }
                  `}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="px-6 py-4 border-t dark:border-white/10 border-black/6 flex items-center gap-3">
              <a
                href={contactData.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="
                  flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold
                  no-underline transition-all duration-200
                  dark:text-cyan-300 text-cyan-600
                  dark:bg-cyan-400/10 bg-cyan-400/10
                  dark:border dark:border-cyan-400/20 border border-cyan-400/30
                "
              >
                View Resume
                <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => { onToggleTheme(); closeMenu() }}
                className="
                  w-11 h-11 rounded-xl flex items-center justify-center
                  transition-all duration-200 cursor-pointer
                  dark:text-slate-400 text-slate-500
                  dark:border dark:border-white/10 border border-black/10
                  dark:bg-white/5 bg-black/5
                  dark:hover:text-white hover:text-gray-900
                "
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
