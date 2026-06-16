'use client'
import { useEffect, useRef } from 'react'

const projects = [
  {
    title: 'Full-Stack Blogging Platform',
    subtitle: 'Gexton',
    description: 'A dynamic blogging system with secure Admin and User authentication. Features an Admin dashboard for full content management, image uploads via Cloudinary, and a responsive frontend.',
    stack: ['Next.js', 'MongoDB', 'Cloudinary'],
    live: 'https://blog-posting-platform-coral.vercel.app/',
    featured: true,
    num: '01',
  },

  {
    title: 'Shoply E-Commerce',
    subtitle: 'Personal Project',
    description: 'High-performance e-commerce storefront featuring dynamic product filtering, search, and a robust client-side shopping cart with real-time add, remove, and quantity updates.',
    stack: ['React.js', 'Tailwind CSS', 'Lucide Icons'],
    live: 'https://shoply-ecommerce-five.vercel.app/',
    featured: true,
    num: '02',
  },

  {
    title: 'The Professor-net',
    subtitle: 'Add your project',
    description: 'A modern and responsive tutoring platform designed to showcase educational services, enhance user engagement, and provide a seamless browsing experience across all devices.',
    stack: ['React.js', 'Node.js', 'MongoDB'],
    live: 'https://the-professor-net.vercel.app/',
    featured: true,
    num: '03',
  },
  {
    title: 'SafeDecoy',
    subtitle: 'Israin Solutions',
    description: 'Professional frontend for SafeDecoy.com with integrated automated email subscription system. Managed end-to-end hosting and server configuration on CPanel.',
    stack: ['React.js', 'CPanel', 'Email Automation'],
    live: 'https://safe-decoy.vercel.app/',
    featured: true,
    num: '04',
  },
  {
    title: 'Project Five',
    subtitle: 'Add your project',
    description: 'Replace this with your actual project. Edit components/Projects.jsx to update title, description, stack, and live URL.',
    stack: ['Next.js', 'Tailwind CSS'],
    live: null,
    featured: true,
    num: '05',
  },
]

const thumbGradients = [
  'linear-gradient(135deg,#1a1510 0%,#2d2208 100%)',
  'linear-gradient(135deg,#0e1318 0%,#181e26 100%)',
  'linear-gradient(135deg,#14101a 0%,#20152a 100%)',
  'linear-gradient(135deg,#111111 0%,#1c1c1c 100%)',
  'linear-gradient(135deg,#0e1012 0%,#161a1c 100%)',
]

function ExtIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  )
}

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.04 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} className="relative py-28 lg:py-36" style={{ background: 'var(--bg-primary)' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        <div className="reveal mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="section-label">04 / Projects</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <h2
            className="text-[52px] md:text-[64px] leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            Selected Work
          </h2>
          <p className="mt-3 text-sm max-w-md font-medium" style={{ color: 'var(--text-muted)' }}>
            Projects deployed and live, click to visit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div
              key={i}
              className="reveal project-card group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="relative h-48 overflow-hidden" style={{ background: thumbGradients[i % thumbGradients.length] }}>
                <div className="absolute top-4 left-5">
                  <span
                    className="text-[56px] leading-none"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)', opacity: 0.16, fontWeight: 700 }}
                  >
                    {p.num}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.3 }}
                  />
                </div>

                <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 2).map(s => (
                    <span
                      key={s}
                      className="text-[0.6rem] px-2 py-0.5 rounded-sm font-medium"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        border: '1px solid rgba(212,168,75,0.2)',
                        background: 'rgba(8,8,9,0.8)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {p.featured && (
                  <div className="absolute top-4 right-4">
                    <span
                      className="text-[0.58rem] tracking-widest uppercase px-2 py-0.5 rounded-sm font-semibold"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--accent)',
                        background: 'rgba(212,168,75,0.12)',
                        border: '1px solid rgba(212,168,75,0.3)',
                      }}
                    >
                      Featured
                    </span>
                  </div>
                )}

                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(135deg, rgba(212,168,75,0.05) 0%, transparent 60%)' }}
                />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3
                      className="text-[1.2rem] font-semibold transition-colors duration-200 group-hover:text-[#d4a84b]"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: '1.3' }}
                    >
                      {p.title}
                    </h3>
                    <div className="text-xs mt-1 font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {p.subtitle} · {p.period}
                    </div>
                  </div>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md transition-all ml-3"
                      style={{
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-dim)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = '' }}
                    >
                      <ExtIcon />
                    </a>
                  )}
                </div>

                <p className="text-[0.88rem] leading-relaxed mb-4" style={{ color: 'var(--text-secondary)', lineHeight: '1.75' }}>
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-4" style={{ borderTop: '1px solid var(--border-light)' }}>
                  {p.stack.map(s => (
                    <span key={s} className="skill-tag text-[0.65rem] py-1 px-2">{s}</span>
                  ))}
                </div>

                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center gap-2 text-xs transition-colors font-medium"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    <span>{p.live.replace('https://', '')}</span>
                    <ExtIcon />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center" style={{ transitionDelay: '0.5s' }}>
          <a
            href="https://github.com/MuhammadAliKhan5"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
