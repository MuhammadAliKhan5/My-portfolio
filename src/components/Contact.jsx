'use client'
import { useEffect, useRef, useState } from 'react'

const socials = [
  {
    label: 'Email',
    value: 'aikhan236778@gmail.com',
    href:  'mailto:aikhan236778@gmail.com',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>,
  },
  {
    label: 'Phone',
    value: '+92 3353155526',
    href:  'tel:+923353155526',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.9v2.02z"/></svg>,
  },
  {
    label: 'LinkedIn',
    value: 'muhammad-ali-khan-245b442bb',
    href:  'https://linkedin.com/in/muhammad-ali-khan-245b442bb',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  },
  {
    label: 'Instagram',
    value: '@alikhan23678',
    href:  'https://www.instagram.com/alikhan23678/?hl=en',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  },
  {
    label: 'GitHub',
    value: 'MuhammadAliKhan5',
    href:  'https://github.com/MuhammadAliKhan5',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>,
  },
  {
    label: 'Location',
    value: 'Hyderabad, Sindh, Pakistan',
    href:  'https://maps.google.com/?q=Hyderabad,Sindh,Pakistan',
    icon:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  },
]

export default function Contact() {
  const ref    = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('aikhan236778@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" ref={ref} className="relative py-28 lg:py-36" style={{ background: 'var(--bg-secondary)' }}>
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)',
          backgroundSize:  '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        <div className="reveal mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="section-label">05 / Contact</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <h2
            className="text-[52px] md:text-[64px] leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            Get In Touch
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left */}
          <div>
            <div className="reveal mb-8">
              <p className="text-[1.05rem] leading-[1.85] max-w-md" style={{ color: 'var(--text-secondary)' }}>
                I'm currently{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>open to new opportunities</span>{' '}
                whether it's a full-time role, freelance project or just a conversation about tech.
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.1s' }}>
              <button
                onClick={copyEmail}
                className="group flex items-center gap-5 p-5 w-full text-left transition-all duration-300 rounded-lg"
                style={{
                  border:     '1px solid var(--border)',
                  background: 'var(--bg-card)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 4px 28px rgba(212,168,75,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)';  e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="text-xs mb-1 font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}>
                    Primary Email
                  </div>
                  <div className="text-[0.92rem] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    aikhan236778@gmail.com
                  </div>
                </div>
                <div>
                  {copied
                    ? <span className="text-xs font-semibold" style={{ fontFamily: 'var(--font-mono)', color: '#22c55e' }}>Copied!</span>
                    : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text-faint)' }}>
                        <rect x="9" y="9" width="13" height="13" rx="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                  }
                </div>
              </button>
            </div>
          </div>

          {/* Right: social links */}
          <div className="space-y-2.5">
            {socials.map((s, i) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="reveal flex items-center gap-5 p-5 transition-all duration-300 group rounded-lg"
                style={{
                  border:          '1px solid var(--border-light)',
                  background:      'var(--bg-card)',
                  transitionDelay: `${i * 0.06}s`,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,168,75,0.4)'; e.currentTarget.style.background = 'var(--bg-card-alt)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.transform = '' }}
              >
                <div className="flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-xs mb-0.5 tracking-wider uppercase font-semibold"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}
                  >
                    {s.label}
                  </div>
                  <div className="text-[0.9rem] font-medium truncate" style={{ color: 'var(--text-secondary)' }}>
                    {s.value}
                  </div>
                </div>
                <div className="flex-shrink-0" style={{ color: 'var(--border)' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
