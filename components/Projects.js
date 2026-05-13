'use client'

import { useEffect, useRef } from 'react'

const projects = [
  {
    title: 'RunaansLocks',
    category: 'Discord Analytics Bot',
    description:
      'Automated data aggregation bot that ingests and normalizes betting lines, then generates real-time performance summaries across daily, monthly, and yearly timeframes.',
    tech: ['Python', 'MongoDB', 'Pycord', 'JWT'],
    github: 'https://github.com/Runaans/runaanslocks',
    demo: null,
    metric: 'Real-time summaries',
  },
  {
    title: 'RL Landing Page',
    category: 'SaaS Landing Page',
    description:
      'Optimized Next.js and Tailwind landing page with mobile-first layouts, clear call-to-action flows, and Stripe subscription payment integration.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Stripe'],
    github: 'https://github.com/Runaans/runaanslocks',
    demo: 'https://runaanslocks.com',
    metric: '200%+ traffic lift',
  },
  {
    title: 'Auto-Battler Game',
    category: 'Game Systems',
    description:
      'Rogue-like auto-battler with grid-based combat, A* pathfinding, autonomous unit behavior, ECS-style separation, and a data-driven content pipeline.',
    tech: ['C++', 'React', 'A*', 'JSON/CSV'],
    github: 'https://github.com/Runaans',
    demo: null,
    metric: 'ECS-style design',
  },
]

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7m0 0H9m8 0v8" />
    </svg>
  )
}

function ProjectCard({ project, index }) {
  return (
    <article className="reveal card-3d group relative overflow-hidden rounded-[2rem] border border-border bg-raised/72 p-6 shadow-sm backdrop-blur">
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/10 blur-2xl transition-opacity duration-300 group-hover:bg-accent2/16" />
      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent">{project.category}</p>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink">{project.title}</h3>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-panel/70 font-mono text-sm font-bold text-accent">
            0{index + 1}
          </span>
        </div>

        <p className="mt-5 min-h-[112px] text-sm leading-7 text-muted">{project.description}</p>

        <div className="mt-6 rounded-2xl border border-border bg-panel/55 p-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-soft">Highlight</p>
          <p className="mt-1 font-display text-lg font-bold text-ink">{project.metric}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="rounded-full border border-border bg-panel/60 px-3 py-1 font-mono text-xs font-semibold text-muted">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-panel/60 px-4 py-2 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <GitHubIcon />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-accent2"
            >
              Live Demo
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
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
    <section id="projects" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-[420px] max-w-4xl rounded-full bg-accent/10 blur-3xl" />
      <div className="section-shell">
        <div className="reveal mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">04 / Projects</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted">
            A few projects that showcase my work in web development, application building, and backend systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
