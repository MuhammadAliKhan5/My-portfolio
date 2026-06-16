'use client'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home',       id: 'home'       },
  { label: 'About',      id: 'about'      },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills',     id: 'skills'     },
  { label: 'Projects',   id: 'projects'   },
  { label: 'Contact',    id: 'contact'    },
]

const socials = [
  {
    label: 'GitHub',
    href:  'https://github.com/MuhammadAliKhan5',
    icon:  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>,
  },
  {
    label: 'LinkedIn',
    href:  'https://linkedin.com/in/muhammad-ali-khan-245b442bb',
    icon:  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  },
  {
    label: 'Instagram',
    href:  'https://www.instagram.com/alikhan23678/?hl=en',
    icon:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  },
  {
    label: 'Email',
    href:  'mailto:aikhan236778@gmail.com',
    icon:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>,
  },
]

const stack = ['Next.js', 'React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Cloudinary', 'Vercel']

export default function Footer() {
  const [year]    = useState(new Date().getFullYear())
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo  = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden" style={{ background: '#060607', color: 'var(--text-muted)' }}>

      {/* Top gold rule */}
      <div
        className="h-px opacity-50"
        style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
      />

      {/* Watermark */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center overflow-hidden pointer-events-none select-none h-48 opacity-[0.015]">
        <span
          className="text-[200px] leading-none"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)' }}
        >
          MAK
        </span>
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{ backgroundImage: 'radial-gradient(circle,#d4a84b 1px,transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Main grid */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div
              className="text-[38px] mb-4"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontWeight: 600 }}
            >
              MAK<span style={{ color: 'var(--accent)' }}>.</span>
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-[220px] font-medium" style={{ color: 'var(--text-muted)' }}>
              Full Stack Developer building end-to-end web experiences with the MERN stack &amp; Next.js.
            </p>
            <div
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg mb-6"
              style={{ border: '1px solid var(--border-light)', background: 'var(--bg-secondary)' }}
            >
              <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse flex-shrink-0" />
              <span
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ fontFamily: 'var(--font-mono)', color: '#22c55e' }}
              >
                Open to work
              </span>
            </div>
            <div className="flex items-center gap-3">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-250"
                  style={{ border: '1px solid var(--border-light)', color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'rgba(212,168,75,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.transform = '' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase mb-6 font-semibold"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-sm flex items-center gap-2 group transition-colors duration-200 font-medium"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase mb-6 font-semibold"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {stack.map(t => (
                <span
                  key={t}
                  className="text-[0.64rem] px-2 py-1 rounded-md cursor-default transition-all duration-200 font-medium"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    border:     '1px solid var(--border-light)',
                    background: 'var(--bg-secondary)',
                    color:      'var(--text-muted)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'rgba(212,168,75,0.35)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border-light)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase mb-6 font-semibold"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Email',    value: 'aikhan236778@gmail.com', href: 'mailto:aikhan236778@gmail.com' },
                { label: 'Phone',    value: '+92 335 3155526',        href: 'tel:+923353155526' },
                { label: 'Location', value: 'Hyderabad, Pakistan',    href: '#' },
              ].map(c => (
                <li key={c.label}>
                  <div
                    className="text-[0.63rem] tracking-widest uppercase mb-0.5 font-semibold"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}
                  >
                    {c.label}
                  </div>
                  <a
                    href={c.href}
                    className="text-sm font-medium transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="mailto:aikhan236778@gmail.com"
              className="mt-6 inline-flex items-center gap-2 btn-outline text-xs py-2.5 px-5 w-full justify-center"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              Hire Me
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px" style={{ background: 'var(--border-light)' }} />

        {/* Bottom bar */}
        <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs font-medium"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}
          >
            © {year} Muhammad Ali Khan — All rights reserved
          </p>
          <div className="flex items-center gap-6">
            <p
              className="text-xs font-medium"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--border)' }}
            >
              Built with Next.js &amp; Tailwind CSS
            </p>
            <button
              onClick={scrollTop}
              className="w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-300"
              style={{
                border:       '1px solid var(--border-light)',
                color:        'var(--text-faint)',
                background:   'var(--bg-secondary)',
                opacity:      showTop ? 1 : 0,
                transform:    showTop ? 'translateY(0)' : 'translateY(8px)',
                pointerEvents: showTop ? 'auto' : 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'rgba(212,168,75,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-faint)'; e.currentTarget.style.borderColor = 'var(--border-light)' }}
              aria-label="Back to top"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5M5 12l7-7 7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
