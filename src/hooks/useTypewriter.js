import { useEffect, useState, useRef } from 'react'

export default function useTypewriter(phrases = [], typingSpeed = 80, pause = 1500) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = phrases[index % phrases.length] || ''

    if (!isDeleting) {
      timeoutRef.current = setTimeout(() => {
        setText(current.slice(0, text.length + 1))
      }, typingSpeed)
    } else {
      timeoutRef.current = setTimeout(() => {
        setText(current.slice(0, text.length - 1))
      }, typingSpeed / 2)
    }

    if (!isDeleting && text === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setIndex((i) => i + 1)
    }

    return () => clearTimeout(timeoutRef.current)
  }, [text, isDeleting, index, phrases, typingSpeed, pause])

  return text
}

