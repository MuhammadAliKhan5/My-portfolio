'use client'
import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [active,    setActive]    = useState('home')
  const [progress,  setProgress]  = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0)

      const ids = navItems.map(n => n.href.replace('#', ''))
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(ids[i]); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Scroll progress */}
      <div
        className="fixed top-0 left-0 z-[60] h-[2px] transition-all duration-100"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #d4a84b, #f0d890)',
          boxShadow: '0 0 14px rgba(212,168,75,0.65)',
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080809]/96 backdrop-blur-xl border-b border-[#1a1820]'
            : 'bg-transparent'
        }`}
        style={{ boxShadow: scrolled ? '0 2px 40px rgba(0,0,0,0.7)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-[68px]">

          {/* Logo */}
          <a
            href="#home"
            onClick={e => go(e, '#home')}
            className="group flex items-center gap-0"
            style={{ textDecoration: 'none' }}
          >
            <span
              className="transition-colors"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.6rem', color: 'var(--text-primary)', letterSpacing: '0.05em' }}
            >
              MAK
            </span>
            <span
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.6rem', color: 'var(--accent)' }}
            >
              .
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-9">
            {navItems.map(item => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={e => go(e, item.href)}
                  className={`nav-link ${active === item.href.replace('#', '') ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/Muhammad_Ali_Khan_CV.pdf"
            download
            className="hidden md:inline-flex btn-outline py-2 px-5 text-xs"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Resume
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-[1.5px] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} style={{ background: 'var(--text-primary)' }} />
            <span className={`block w-6 h-[1.5px] transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} style={{ background: 'var(--text-primary)' }} />
            <span className={`block w-6 h-[1.5px] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} style={{ background: 'var(--text-primary)' }} />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ${
            menuOpen ? 'max-h-96 border-b border-[#1a1820]' : 'max-h-0'
          } bg-[#080809]/99 backdrop-blur-xl`}
        >
          <ul className="flex flex-col px-6 py-6 gap-5">
            {navItems.map(item => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={e => go(e, item.href)}
                  className={`nav-link block py-1 ${active === item.href.replace('#', '') ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Muhammad_Ali_Khan_CV.pdf"
                download
                className="btn-outline text-xs py-2 px-5 w-full justify-center mt-1"
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}
