'use client'

import { useEffect, useRef } from 'react'

const experiences = [
  {
    role: 'Software Developer',
    company: 'CavePvP',
    location: 'Remote',
    dates: 'Apr. 2025 – Dec. 2025',
    tag: 'Java Systems',
    bullets: [
      'Redesigned and optimized Minecraft gameplay architecture in Java, improving CPU usage by 20% and memory usage by 30%.',
      'Built a Java-based machine learning service that analyzed player feedback and automated support ticket routing.',
      'Reduced moderator intervention time by 40% during peak periods by building a live moderation dashboard for 500+ active players.',
      'Improved reliability by debugging production incidents with structured logging and JVM profiling tools.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Vietnamese Student Association',
    location: 'London, ON',
    dates: 'Nov. 2025 – Feb. 2026',
    tag: 'React + APIs',
    bullets: [
      'Shipped an optimized React and Tailwind landing page on Vercel, increasing club visibility with 20+ new users in the first month.',
      'Built PostgreSQL serverless endpoints secured with JWT to support real-time event updates.',
      'Reduced admin event update time by 70% through a streamlined event management interface.',
    ],
  },
]

function ExperienceCard({ experience, index }) {
  return (
    <article className="reveal relative grid gap-5 md:grid-cols-[190px_1fr]">
      <div className="md:text-right">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-soft">{experience.dates}</p>
        <p className="mt-2 inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-bold text-accent">
          {experience.tag}
        </p>
      </div>

      <div className="relative pl-8 md:pl-10">
        <div className="absolute left-0 top-1 h-full w-px bg-border" />
        <div className="absolute left-[-7px] top-1 h-4 w-4 rounded-full border-4 border-canvas bg-accent shadow-[0_0_0_6px_rgb(var(--color-accent)/0.12)]" />

        <div className="glass-card card-3d rounded-[1.75rem] p-6 sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">{experience.role}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{experience.company}</p>
            </div>
            <p className="font-mono text-xs text-soft">{experience.location}</p>
          </div>

          <ul className="mt-6 space-y-3">
            {experience.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-sm leading-7 text-muted">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent2" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    sectionRef.current?.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="section-shell">
        <div className="reveal mb-14 max-w-2xl">
          <p className="eyebrow">02 / Experience</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            Projects I’ve worked on.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted">
            Experience across Java systems, React interfaces, backend APIs, and automation.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.company} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
