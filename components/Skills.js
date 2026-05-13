'use client'

import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'C#', 'C++', 'C'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS', 'React Native', 'Figma'],
  },
  {
    title: 'Backend & Data',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'PostgreSQL', 'JWT', 'REST APIs'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'Docker', 'Vercel', 'VS Code', 'IntelliJ', 'Unity', 'JUnit', 'PyTorch'],
  },
]

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="section-shell">
        <div className="reveal mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">03 / Skills</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Technical Proficiency
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted">
            A versatile developer with expertise in building robust, scalable, and user-centric applications. My technical skills span across mobile, web, backend, and cloud technologies.


          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="reveal card-3d rounded-[1.75rem] border border-border bg-raised/72 p-6 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-ink">{group.title}</h3>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-bold text-accent">
                  {group.skills.length} skills
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-border bg-panel/55 px-3 py-1.5 font-mono text-xs font-semibold text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
