'use client'

import { useEffect, useRef } from 'react'
import { Mail, FileText, ArrowUpRight } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

const contacts = [
  {
    label: 'Email',
    value: 'alexnguyen1225@gmail.com',
    href: 'mailto:alexnguyen1225@gmail.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/alex-nguyen29',
    href: 'https://www.linkedin.com/in/alex-nguyen29/',
    icon: FaLinkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/Runaans',
    href: 'https://github.com/Runaans',
    icon: FaGithub,
  },
  {
    label: 'Resume',
    value: 'View PDF',
    href: '/resume-alex-nguyen.pdf',
    icon: FileText
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7m0 0H9m8 0v8" />
    </svg>
  )
}

export default function Contact() {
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
    <section id="contact" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="section-shell">
        <div className="reveal glass-card overflow-hidden rounded-[2.5rem] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">05 / Contact</p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.05em] text-ink sm:text-6xl">
                Let's build something together.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                I'm open to software development internships, co-op roles, and project collaborations. Reach out through email, LinkedIn, or GitHub.
              </p>
              <a
                href="mailto:alexnguyen1225@gmail.com"
                className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-slate-950 shadow-lift transition-all hover:-translate-y-1 hover:bg-accent2"
              >
                Say Hello
                <ArrowUpRight />
              </a>
            </div>

          <div className="grid gap-3">
            {contacts.map((contact) => {
              const Icon = contact.icon || Mail

              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith('http') || contact.href.endsWith('.pdf') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') || contact.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-raised/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-panel/80"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-border bg-panel/70 text-accent transition-all group-hover:border-accent/60 group-hover:bg-accent/10">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-widest text-soft">
                        {contact.label}
                      </p>
                      <p className="mt-1 break-all font-semibold text-ink">
                        {contact.value}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-border text-muted transition-all group-hover:border-accent/60 group-hover:text-accent">
                    <ArrowUpRight />
                  </span>
                </a>
              )
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
