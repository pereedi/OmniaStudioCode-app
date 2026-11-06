import { useState, useEffect } from 'react'

/**
 * Manages theme state with localStorage persistence and
 * system preference detection via prefers-color-scheme.
 */
export function useTheme() {
  const getInitialTheme = () => {
    // 1. Check localStorage first
    const saved = localStorage.getItem('omnia-theme')
    if (saved === 'light' || saved === 'dark') return saved
    // 2. Fall back to OS preference
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
    return 'dark'
  }

  const [theme, setTheme] = useState(getInitialTheme)

  // Apply data-theme attribute to <html> element
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    localStorage.setItem('omnia-theme', theme)
  }, [theme])

  // Listen for OS-level theme changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const handler = (e) => {
      if (!localStorage.getItem('omnia-theme')) {
        setTheme(e.matches ? 'light' : 'dark')
      }
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
