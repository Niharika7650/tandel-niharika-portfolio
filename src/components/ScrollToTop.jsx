import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed right-6 bottom-6 z-50 h-11 w-11 rounded-2xl bg-navy-800 border border-white/10 text-cyan-300 shadow-lg backdrop-blur-md transition-all hover:border-cyan-400/40 hover:shadow-glow hover:-translate-y-1"
    >
      <ArrowUp className="h-5 w-5 mx-auto" />
    </button>
  )
}

