'use client'

import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function ThemeToggle() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark')
    setTheme(isDark ? 'dark' : 'light')
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
    localStorage.setItem('theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-raised/70 text-ink shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle light and dark mode</span>
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5m0 15V21m9-9h-1.5M4.5 12H3m15.36-6.36-1.06 1.06M6.7 17.3l-1.06 1.06m12.72 0-1.06-1.06M6.7 6.7 5.64 5.64" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A8.5 8.5 0 1 1 11.21 3 6.6 6.6 0 0 0 21 12.79Z" />
        </svg>
      )}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const current = navLinks
        .map((link) => link.href.replace('#', ''))
        .find((id) => {
          const section = document.getElementById(id)
          if (!section) return false
          const rect = section.getBoundingClientRect()
          return rect.top <= 120 && rect.bottom >= 120
        })

      if (current) setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-border/70 bg-canvas/76 shadow-[0_1px_0_rgb(255_255_255/0.04)] backdrop-blur-2xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-[76px] items-center justify-between">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            handleNavClick('#home')
          }}
          className="group flex items-center gap-2.5"
        >
          <span className="font-mono text-sm font-bold text-accent transition-transform duration-300 group-hover:-translate-x-0.5">
            &lt;
          </span>
          <span className="font-display text-base font-bold tracking-tight text-ink">Alex</span>
          <span className="font-mono text-sm font-bold text-accent transition-transform duration-300 group-hover:translate-x-0.5">
            /&gt;
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ label, href }) => {
            const id = href.replace('#', '')
            const isActive = activeSection === id

            return (
              <a
                key={href}
                href={href}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(href)
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="relative z-10">{label}</span>
                {isActive && (
                  <span className="absolute inset-x-3 bottom-1 h-px rounded-full bg-accent" />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/resume-alex-nguyen.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-border/80 bg-raised/70 px-4 py-2 text-sm font-semibold text-ink shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent md:inline-flex"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-border/80 bg-raised/70 backdrop-blur transition-all hover:border-accent/60 lg:hidden"
            aria-label="Toggle menu"
          >
            <span className={`h-[1.5px] w-5 rounded-full bg-ink transition-all duration-300 ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`h-[1.5px] w-5 rounded-full bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-[1.5px] w-5 rounded-full bg-ink transition-all duration-300 ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-[430px] border-t border-border/70' : 'max-h-0'}`}>
        <div className="bg-canvas/94 px-5 py-4 backdrop-blur-2xl">
          <div className="grid gap-1 rounded-3xl border border-border/70 bg-raised/70 p-2 shadow-soft dark:shadow-soft-dark">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(href)
                }}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-panel hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
