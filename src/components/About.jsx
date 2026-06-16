'use client'
import { useEffect, useRef } from 'react'

const technologies = [
  { category: 'Frontend',      items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML & CSS', 'JavaScript'] },
  { category: 'Backend',       items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'] },
  { category: 'Tools & Cloud', items: ['Cloudinary', 'Vercel', 'CPanel', 'Postman', 'Git'] },
]

function useReveal(ref) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-36" style={{ background: 'var(--bg-secondary)' }}>
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'radial-gradient(circle, #d4a84b 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section header */}
        <div className="reveal mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="section-label">01 / About</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <h2
            className="text-[52px] md:text-[64px] leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: copy */}
          <div className="space-y-7">
            <div className="reveal">
              <p className="text-[1.05rem] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                I'm a{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Results-driven Full Stack Developer</span>{' '}
                specializing in the MERN stack and Next.js, currently pursuing a{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>BS in Computer Science at SZABIST</span>{' '}
                with a 3.5 GPA.
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.1s' }}>
              <p className="leading-[1.85] text-[0.98rem]" style={{ color: 'var(--text-secondary)' }}>
                I specialize in building end-to-end web applications from crafting pixel-perfect responsive frontends
                to architecting secure, scalable backends with Node.js and MongoDB.
              </p>
            </div>

            <div className="reveal card p-7" style={{ transitionDelay: '0.2s' }}>
              <h4 className="section-label mb-5">Goals &amp; Direction</h4>
              <ul className="space-y-3.5">
                {[
                  'Build production-grade SaaS products that solve real problems',
                  'Deepen expertise in system design and scalable architectures',
                  'Contribute to open-source MERN/Next.js projects',
                  'Grow into a senior full-stack or software engineering role',
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <span
                      className="mt-0.5 flex-shrink-0 text-base font-semibold leading-none"
                      style={{ color: 'var(--accent)' }}
                    >
                      →
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal flex flex-wrap gap-3" style={{ transitionDelay: '0.3s' }}>
              {[
                { l: 'Frontend',   v: 'Advanced'      },
                { l: 'Backend',    v: 'Intermediate+'  },
                { l: 'Full Stack', v: '2+ Years'       },
                { l: 'UI/UX',      v: 'Proficient'     },
              ].map(b => (
                <div
                  key={b.l}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-md transition-all duration-300"
                  style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,168,75,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
                >
                  <span className="text-xs font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{b.l}</span>
                  <div className="w-px h-3" style={{ background: 'var(--border)' }} />
                  <span className="text-xs font-semibold" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{b.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: tech + education */}
          <div className="reveal space-y-4" style={{ transitionDelay: '0.15s' }}>
            <h3 className="section-label mb-3">Technologies I Use</h3>
            {technologies.map((tech, i) => (
              <div key={tech.category} className="card p-6" style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-4 rounded-full" style={{ background: 'var(--accent)' }} />
                  <h4 className="text-sm font-semibold tracking-wide" style={{ color: 'var(--text-primary)' }}>{tech.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map(item => <span key={item} className="skill-tag">{item}</span>)}
                </div>
              </div>
            ))}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-4 rounded-full" style={{ background: 'var(--accent)' }} />
                <h4 className="text-sm font-semibold tracking-wide" style={{ color: 'var(--text-primary)' }}>Education</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>BS Computer Science</div>
                  <div className="text-xs mt-1" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    SZABIST University · 2025 · GPA 3.5/4.0
                  </div>
                </div>
                <div className="h-px" style={{ background: 'var(--border-light)' }} />
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Intermediate — Pre-Engineering</div>
                  <div className="text-xs mt-1" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    Degree College · 2023 · 78.56%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
