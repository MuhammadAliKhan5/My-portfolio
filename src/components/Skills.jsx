'use client'
import { useEffect, useRef } from 'react'

const skillGroups = [
  { category: 'Frontend',  skills: [{ name:'React.js',level:90 },{ name:'Next.js',level:85 },{ name:'HTML & CSS',level:95 },{ name:'JavaScript',level:88 },{ name:'Tailwind CSS',level:92 }] },
  { category: 'Backend',   skills: [{ name:'Node.js',level:82 },{ name:'Express.js',level:80 },{ name:'MongoDB',level:78 },{ name:'REST APIs',level:85 }] },
  { category: 'Tools & Platforms', skills: [{ name:'Vercel',level:90 },{ name:'Cloudinary',level:80 },{ name:'CPanel',level:75 },{ name:'Postman',level:82 },{ name:'Git & GitHub',level:80 }] },
  { category: 'Specializations',   skills: [{ name:'Full Stack Dev',level:85 },{ name:'Responsive Design',level:92 },{ name:'UI/UX Design',level:78 },{ name:'API Integration',level:87 },{ name:'MERN Stack',level:83 }] },
]

function SkillBar({ name, level, delay }) {
  const rowRef  = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && fillRef.current) {
          setTimeout(() => { fillRef.current.style.width = `${level}%` }, delay)
        }
      })
    }, { threshold: 0.4 })
    if (rowRef.current) obs.observe(rowRef.current)
    return () => obs.disconnect()
  }, [level, delay])

  return (
    <div ref={rowRef} className="group">
      <div className="flex justify-between items-center mb-2.5">
        <span
          className="text-[0.88rem] font-medium transition-colors duration-200 group-hover:text-[#f0ede8]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {name}
        </span>
        <span className="text-xs font-semibold" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
          {level}%
        </span>
      </div>
      <div className="skill-track">
        <div ref={fillRef} className="skill-fill" />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const allTags = [
    'React.js','Next.js','Node.js','MongoDB','Express.js','Tailwind CSS',
    'HTML','CSS','JavaScript','REST APIs','Cloudinary','Vercel',
    'CPanel','Postman','Git','MERN Stack','Full Stack','Responsive Design','UI/UX','API Integration',
  ]

  return (
    <section id="skills" ref={ref} className="relative py-28 lg:py-36" style={{ background: 'var(--bg-secondary)' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        <div className="reveal mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="section-label">03 / Skills</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <h2
            className="text-[52px] md:text-[64px] leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            Technical Arsenal
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillGroups.map((group, gi) => (
            <div key={group.category} className="reveal card p-8" style={{ transitionDelay: `${gi * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-1 h-4 rounded-full" style={{ background: 'var(--accent)' }} />
                <h3
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}
                >
                  {group.category}
                </h3>
                <div className="flex-1 h-px" style={{ background: 'var(--border-light)' }} />
              </div>
              <div className="space-y-5">
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 100 + si * 80}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-5 p-8 card" style={{ transitionDelay: '0.4s' }}>
          <div className="section-label mb-5">All Technologies</div>
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => <span key={tag} className="skill-tag">{tag}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
