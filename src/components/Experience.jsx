'use client'
import { useEffect, useRef } from 'react'

const experiences = [
  {
    role:    'Full Stack Developer',
    company: 'Israin Solutions',
    period:  'May 2025 — January 2026',
    type:    'Full-time',
    current: false,
    highlights: [
      'Built and managed complete web applications using React.js for frontend and Node.js / Express for backend, including API development and database integration.',
      'Implemented authentication, handled server-side logic, and deployed applications on live servers, ensuring performance, security, and scalability.',
    ],
    stack: ['React.js', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'CPanel'],
  },
  {
    role:    'Frontend Developer',
    company: 'Grands Digital',
    period:  'June 2024 — April 2025',
    type:    'Full-time, Contract-based',
    current: false,
    highlights: [
      'Developed and maintained responsive user interfaces using HTML, CSS, JavaScript, and React.js, ensuring cross-browser compatibility and smooth user experience.',
      'Collaborated with designers and backend developers to integrate APIs, optimize UI performance, and deliver client-ready web applications on time.',
    ],
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript', 'API Integration'],
  },
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} className="relative py-28 lg:py-36" style={{ background: 'var(--bg-primary)' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        <div className="reveal mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="section-label">02 / Experience</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <h2
            className="text-[52px] md:text-[64px] leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            Work History
          </h2>
        </div>

        <div className="relative space-y-10">
          {/* Timeline line */}
          <div
            className="hidden lg:block absolute top-0 bottom-0 w-px"
            style={{
              left:       '228px',
              background: 'linear-gradient(to bottom, rgba(212,168,75,0.4), rgba(212,168,75,0.15), transparent)',
            }}
          />

          {experiences.map((exp, i) => (
            <div key={i} className="reveal lg:flex gap-10" style={{ transitionDelay: `${i * 0.15}s` }}>

              {/* Date column */}
              <div className="lg:w-[228px] flex-shrink-0 mb-5 lg:mb-0 lg:text-right">
                <div className="lg:pr-10">
                  <div
                    className="text-xs tracking-widest uppercase mb-1.5 font-medium"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
                  >
                    {exp.period}
                  </div>
                  <div className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{exp.type}</div>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="hidden lg:flex flex-shrink-0 items-start pt-[5px]">
                <div className="timeline-dot" />
              </div>

              {/* Card */}
              <div className="flex-1 lg:pl-10">
                <div
                  className="card p-7 transition-all duration-400 glow-card"
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 48px rgba(0,0,0,0.6)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <h3
                        className="text-[26px] leading-tight mb-2"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
                      >
                        {exp.role}
                      </h3>
                      <div className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{exp.company}</span>
                        <span style={{ color: 'var(--border)' }}>·</span>
                        <span>{exp.period.split('—')[0].trim()}</span>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 flex-shrink-0 rounded-md text-xs tracking-wider font-medium"
                      style={{
                        fontFamily:  'var(--font-mono)',
                        background:  exp.current ? 'rgba(212,168,75,0.12)'  : 'var(--bg-card-alt)',
                        color:       exp.current ? 'var(--accent)'           : 'var(--text-muted)',
                        border:      exp.current ? '1px solid rgba(212,168,75,0.35)' : '1px solid var(--border)',
                      }}
                    >
                      {exp.current ? 'Current' : 'Past'}
                    </div>
                  </div>

                  <ul className="space-y-3.5 mb-6">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-[0.9rem] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span className="mt-0.5 flex-shrink-0 font-bold" style={{ color: 'var(--accent)' }}>→</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-5" style={{ borderTop: '1px solid var(--border-light)' }}>
                    {exp.stack.map(s => (
                      <span key={s} className="skill-tag text-[0.68rem]">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
