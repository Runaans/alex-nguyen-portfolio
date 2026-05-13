'use client'

import { useEffect, useRef } from 'react'

const highlights = [
  {
    title: 'Backend systems',
    detail: 'APIs, automation, MongoDB, SQL, and server-side logic that stays reliable under real usage.',
  },
  {
    title: 'Application Development',
    detail: 'Custom tools, dashboards, and web platforms designed to simplify workflows and deliver reliable user experiences.',
  },
  {
    title: 'Scalable Interfaces',
    detail: 'Clean, maintainable UI systems built with React, Tailwind CSS, and component-driven design principles.',
  },  
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )

    const nodes = sectionRef.current?.querySelectorAll('.reveal')
    nodes?.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="reveal">
            <p className="eyebrow">01 / About</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Being the best version of myself.
            </h2>
          </div>

          <div className="reveal glass-card card-3d rounded-[2rem] p-6 sm:p-8">
            <p className="text-base leading-8 text-muted">
              I'm Alex Nguyen, a Computer Science student at Western University focused on full-stack development, backend systems, and tools that make communities easier to run. I like building projects that combine clean interfaces with practical automation — from Discord bots and analytics dashboards to Next.js landing pages and Java systems.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-panel/50 p-4">
                <p className="font-display text-2xl font-bold text-ink">2027</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-soft">Expected Grad</p>
              </div>
              <div className="rounded-2xl border border-border bg-panel/50 p-4">
                <p className="font-display text-2xl font-bold text-ink">400+</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-soft">Users Supported</p>
              </div>
              <div className="rounded-2xl border border-border bg-panel/50 p-4">
                <p className="font-display text-2xl font-bold text-ink">Full-stack</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-soft">Main Focus</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="reveal card-3d rounded-[1.75rem] border border-border bg-raised/70 p-6 shadow-sm backdrop-blur">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
