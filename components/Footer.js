import { Mail, FileText } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-10">
      <div className="section-shell flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-accent transition-transform group-hover:-translate-x-0.5">
            &lt;
          </span>
          <span className="font-display text-base font-bold tracking-tight text-ink">
            Alex
          </span>
          <span className="font-mono text-sm font-bold text-accent transition-transform group-hover:translate-x-0.5">
            /&gt;
          </span>
        </a>

        <div className="flex items-center justify-center gap-4 text-muted">
          <a
            href="mailto:alexnguyen1225@gmail.com"
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-raised/60 transition-all hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/alex-nguyen29/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-raised/60 transition-all hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
          >
            <FaLinkedin className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/Runaans"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-raised/60 transition-all hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
          >
            <FaGithub className="h-4 w-4" />
          </a>

          <a
            href="/resume-alex-nguyen.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-raised/60 transition-all hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
          >
            <FileText className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-xs text-soft">© {year} Alex Nguyen</p>
      </div>
    </footer>
  )
}