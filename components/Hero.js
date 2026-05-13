const stack = ['Java', 'Python','JavaScript', 'HTML', 'CSS', 'TypeScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'SQL', 'C#', 'C++', 'C']

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7m0 0H9m8 0v8" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  )
}

function CodePreview() {
  const code = [
    ['const', ' developer ', '= {'],
    ['  name:', ' "Alex Nguyen",'],
    ['  role:', ' "Software Developer",'],
    ['  focus:', ' ["Websites", "Applications"],'],
    ['  stack:', ' ["Java", "React", "Node",],'],
    ['  status:', ' "open to opportunities"'],
    ['};', ''],
  ]

  return (
    <div className="relative mx-auto w-full max-w-[430px] animate-float lg:mx-0">
      <div className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-accent/20 blur-3xl" />
      <div className="code-shadow overflow-hidden rounded-3xl border border-border/80 bg-raised/88 backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-border/80 bg-panel/50 px-5 py-4">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-soft">developer.js</span>
        </div>

        <pre className="overflow-x-auto p-6 text-left font-mono text-[13px] leading-7 text-muted sm:text-sm">
          {code.map(([left, right], index) => (
            <div key={index}>
              <span className="text-accent">{left}</span>
              <span className="text-ink">{right}</span>
            </div>
          ))}
        </pre>
      </div>

      <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-border bg-raised/90 px-4 py-3 shadow-soft backdrop-blur md:block dark:shadow-soft-dark">
        <p className="font-mono text-[11px] uppercase tracking-widest text-soft">Current</p>
        <p className="mt-1 font-display text-lg font-bold text-ink">CS @ Western University</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="absolute inset-0 -z-20 bg-hero-light dark:bg-hero-dark" />
      <div className="grid-glow absolute inset-0 -z-10 opacity-80" />
      <div className="absolute left-[8%] top-[22%] -z-10 h-28 w-28 animate-drift rounded-3xl border border-accent/20 bg-accent/10 blur-[1px]" />
      <div className="absolute bottom-[14%] right-[8%] -z-10 h-36 w-36 animate-drift rounded-full border border-accent2/20 bg-accent2/10 blur-[1px] [animation-delay:1.2s]" />

      <div className="section-shell grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-raised/80 px-4 py-2 text-xs font-bold text-ink shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-accent2 shadow-[0_0_16px_rgb(var(--color-accent-2))]" />
            Available for opportunities
          </div>

          <h1 className="font-display text-5xl font-bold tracking-[-0.06em] text-ink sm:text-6xl md:text-6xl">
            Hi, I'm <span className="gradient-text">Alex Nguyen</span>
          </h1>

          <p className="mt-5 max-w-2xl font-display text-2xl font-semibold tracking-tight text-muted sm:text-3xl">
            Computer Science Student & Software Developer
          </p>

          <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            I'm passionate about building modern web applications, backend systems, and automation tools. I focus on creating clean, responsive, and reliable software that is both practical and user-friendly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-slate-950 shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-accent2"
            >
              View My Work
              <ExternalIcon />
            </a>
            <a
              href="/resume-alex-nguyen.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-2xl border border-border bg-raised/80 px-6 py-3 text-sm font-bold text-ink shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
            >
              Download Resume
              <DownloadIcon />
            </a>
          </div>

          <div className="mt-10 flex max-w-2xl flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="rounded-full border border-border bg-raised/70 px-3 py-1.5 font-mono text-xs font-semibold text-muted shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent">
                {item}
              </span>
            ))}
          </div>
        </div>

        <CodePreview />
      </div>
    </section>
  )
}
