import './globals.css'

export const metadata = {
  title: 'Alex Nguyen — Software Developer',
  description:
    'Computer Science student and software developer building full-stack applications, backend systems, web experiences and more',
  keywords: [
    'Alex Nguyen',
    'Software Developer',
    'Computer Science',
    'Next.js',
    'React',
    'Node.js',
    'Java',
    'Python',
  ],
  openGraph: {
    title: 'Alex Nguyen — Software Developer',
    description: 'Portfolio for Alex Nguyen, a Computer Science student and software developer.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  const themeScript = `
    (function () {
      try {
        var stored = localStorage.getItem('theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (stored === 'light' || (!stored && !prefersDark)) {
          document.documentElement.classList.remove('dark');
        } else {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}
    })();
  `

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
