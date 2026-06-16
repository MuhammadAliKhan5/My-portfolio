'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const ROLES = ['Full Stack Developer', 'MERN Stack Engineer', 'Next.js Specialist', 'UI/UX Enthusiast']

export default function Hero() {
  const canvasRef = useRef(null)
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId, particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        o: Math.random() * 0.35 + 0.07,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x, dy = p.y - p2.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 140) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(212,168,75,${0.08 * (1 - d / 140)})`
            ctx.lineWidth = 0.7
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212,168,75,${p.o})`
        ctx.fill()
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  // Typewriter effect
  useEffect(() => {
    const role = ROLES[roleIdx]
    let timeout

    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 2200)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setRoleIdx(prev => (prev + 1) % ROLES.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080809]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,168,75,0.06) 0%, transparent 60%)' }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,168,75,0.03) 0%, transparent 70%)' }}
        />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle, #d4a84b 1px, transparent 1px)', backgroundSize: '52px 52px' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-28 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* ── Text ── */}
          <div className="flex-1 max-w-2xl">

            {/* Animated role badge */}
            <div className="inline-flex items-center gap-3 mb-8" style={{ animation: 'fadeUp 0.6s ease 0.1s both' }}>
              <div className="w-8 h-px" style={{ background: 'var(--accent)' }} />
              <span className="section-label">
                {displayed}
                <span className="cursor-blink ml-0.5" style={{ color: 'var(--accent)' }}>|</span>
              </span>
            </div>

            <h1
              className="text-[64px] md:text-[78px] lg:text-[92px] leading-[0.92] mb-8"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500, animation: 'fadeUp 0.7s ease 0.2s both' }}
            >
              <span className="block" style={{ color: 'var(--text-primary)' }}>Muhammad</span>
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #d4a84b 0%, #f0d890 45%, #d4a84b 100%)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'shimmer 4s linear infinite',
                }}
              >
                Ali Khan
              </span>
            </h1>

            <p
              className="text-[1.05rem] leading-relaxed mb-10 max-w-[460px]"
              style={{ color: 'var(--text-secondary)', fontWeight: 400, animation: 'fadeUp 0.7s ease 0.35s both', lineHeight: '1.8' }}
            >
              Building end-to-end web experiences with{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>React</span>,{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Next.js</span>, and{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Node.js</span>{' '}
              — from database to deployment.
            </p>

            <div className="flex flex-wrap gap-4" style={{ animation: 'fadeUp 0.7s ease 0.5s both' }}>
              <a href="/Muhammad_Ali_Khan_CV.pdf" download className="btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download CV
              </a>
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-outline"
              >
                View Projects
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div
              className="mt-14 pt-10 flex items-center gap-12 flex-wrap"
              style={{ borderTop: '1px solid var(--border)', animation: 'fadeUp 0.7s ease 0.65s both' }}
            >
              {[
                { val: '2+', label: 'Years Exp.' },
                { val: '10+', label: 'Projects' },
                { val: '3.5', label: 'GPA' },
              ].map(s => (
                <div key={s.label}>
                  <div
                    className="text-[34px] leading-tight"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)', fontWeight: 600 }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="text-[0.62rem] tracking-widest uppercase mt-1"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Photo ── */}
          <div className="flex-shrink-0 relative" style={{ animation: 'fadeUp 0.9s ease 0.4s both' }}>
            {/* Outer rings */}
            <div className="spin-slow absolute -inset-8 rounded-full" style={{ border: '1px solid rgba(212,168,75,0.15)' }} />
            <div className="spin-slow-r absolute -inset-16 rounded-full" style={{ border: '1px solid rgba(212,168,75,0.07)' }} />

            {/* Gold arc accent */}
            <div
              className="absolute -inset-8 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, transparent 68%, rgba(212,168,75,0.5) 84%, rgba(212,168,75,0.2) 92%, transparent 100%)',
                animation: 'spinSlow 9s linear infinite',
              }}
            />

            {/* Photo circle */}
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden"
              style={{
                border: '1px solid rgba(212,168,75,0.3)',
                boxShadow: '0 0 0 1px rgba(212,168,75,0.08), 0 28px 80px rgba(0,0,0,0.7), inset 0 0 40px rgba(0,0,0,0.4), 0 0 60px rgba(212,168,75,0.06)',
              }}
            >
              <div
                className="absolute inset-0 rounded-full z-10 pointer-events-none"
                style={{ background: 'linear-gradient(160deg, rgba(212,168,75,0.08) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)' }}
              />
              <Image src="/profile.jpg" alt="Muhammad Ali Khan" fill className="object-cover object-top" priority />
            </div>

            {/* Available badge */}
            <div
              className="animate-float absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2.5 flex items-center gap-2.5 rounded-full"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
            >
              <div className="relative w-2 h-2 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-[#22c55e] animate-pulse" />
                <div
                  className="absolute inset-0 rounded-full bg-[#22c55e]"
                  style={{ animation: 'pulse-ring 1.8s cubic-bezier(0.215, 0.61, 0.355, 1) infinite' }}
                />
              </div>
              <span
                className="text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}
              >
                Available for work
              </span>
            </div>

            {/* Stack badge */}
            <div
              className="absolute -top-4 -right-4 px-4 py-2.5 rounded-lg"
              style={{ background: 'var(--bg-card)', border: '1px solid rgba(212,168,75,0.25)', boxShadow: '0 4px 24px rgba(0,0,0,0.5)' }}
            >
              <div
                className="text-[0.6rem] tracking-widest uppercase mb-1"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}
              >
                Stack
              </div>
              <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                MERN + Next.js
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="section-label text-[0.58rem]">Scroll</span>
        <div className="w-px h-9" style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)', animation: 'glow 2s ease-in-out infinite' }} />
      </div>
    </section>
  )
}
