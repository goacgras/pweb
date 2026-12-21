import { buttonVariants } from '@/components/ui/button'
import { HeroGraphic } from '@/components/hero-graphic'
import { cn } from '@/lib/utils'
import { cv } from '@/content/cv'

const linkedin = cv.links[0]

const nav = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const cardPatterns = [
  'bg-[linear-gradient(rgb(34_229_240/25%)_1px,transparent_1px),linear-gradient(90deg,rgb(34_229_240/25%)_1px,transparent_1px)] bg-[size:24px_24px] bg-neon-pink/20',
  'bg-[radial-gradient(rgb(34_229_240/60%)_1.5px,transparent_1.5px)] bg-[size:20px_20px] bg-neon-amber/10',
  'bg-[repeating-linear-gradient(0deg,rgb(255_93_155/50%)_0_1px,transparent_1px_10px)] bg-neon-cyan/10',
]

const neonButton = cn(
  buttonVariants({ size: 'lg' }),
  'h-10 px-5 shadow-[0_0_20px] shadow-neon-cyan/40',
)
const ghostButton = cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-10 px-5')

function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-widest text-neon-pink">
      {index} / {label}
    </p>
  )
}

function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string
  index: string
  label: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-border py-20">
      <Eyebrow index={index} label={label} />
      <h2 className="mt-3 mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children}
    </section>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[0.7rem] uppercase tracking-widest text-neon-cyan">{children}</p>
}

export default function App() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background/80 py-5 backdrop-blur">
        <a href="#top" className="flex items-center gap-2 text-sm font-bold">
          <span className="size-2.5 rounded-full bg-neon-pink shadow-[0_0_10px_var(--color-neon-pink)]" />
          {cv.name}
        </a>
        <nav className="hidden gap-7 font-mono text-xs text-muted-foreground sm:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-neon-cyan">
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="grid items-center gap-12 py-16 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">
              {cv.title} / {cv.location.split(',')[0]}
            </p>
            <h1 className="mt-6 text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Fachreza <span className="block text-neon-cyan">Ghifary</span>
            </h1>
            <p className="mt-8 max-w-md text-lg text-muted-foreground">{cv.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className={neonButton}>Get in touch</a>
              <a href={linkedin.href} target="_blank" rel="noreferrer" className={ghostButton}>
                View {linkedin.label}
              </a>
            </div>
          </div>
          <HeroGraphic />
        </section>

        <Section id="about" index="01" label="About" title="Who I am and what I do">
          <div className="grid gap-10 md:grid-cols-2">
            <p className="max-w-prose text-lg leading-relaxed">{cv.about}</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              {cv.facts.map((f) => (
                <div key={f.label} className="border-t border-neon-cyan/30 pt-3">
                  <dt><Label>{f.label}</Label></dt>
                  <dd className="mt-1 text-sm font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="experience" index="02" label="Experience" title="Where I have worked">
          <ol>
            {cv.experience.map((e) => (
              <li
                key={`${e.company}-${e.period}`}
                className="grid gap-2 border-b border-border py-6 first:pt-0 md:grid-cols-[14rem_1fr] md:gap-8"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">{e.period}</p>
                  {e.location && <p className="mt-1 font-mono text-xs text-muted-foreground">{e.location}</p>}
                </div>
                <div>
                  <h3 className="text-lg">
                    <strong className="font-semibold">{e.role}</strong>{' '}
                    <span className="text-muted-foreground">at {e.company}</span>
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {e.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" index="03" label="Skills" title="What I bring">
          <div className="grid gap-10 md:grid-cols-3">
            {cv.skills.map((group) => (
              <div key={group.category}>
                <Label>{group.category}</Label>
                <ul className="mt-3">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-border py-2.5 text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <Label>Education</Label>
              <ul className="mt-3">
                {cv.education.map((e) => (
                  <li key={e.school} className="border-b border-border py-2.5 text-sm">
                    <strong className="font-semibold">{e.school}</strong>
                    <span className="block text-muted-foreground">{e.degree}, {e.period}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Certifications</Label>
              <ul className="mt-3">
                {cv.certifications.map((c) => (
                  <li key={c.name} className="border-b border-border py-2.5 text-sm">
                    {c.name}
                    <span className="block font-mono text-xs text-muted-foreground">{c.issuer}, {c.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="projects" index="04" label="Projects" title="Things I am proud of">
          <div className="grid gap-6 md:grid-cols-2">
            {cv.projects.map((p, i) => (
              <article key={p.name} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className={cn('h-28 border-b border-border', cardPatterns[i % cardPatterns.length])} />
                <div className="p-6">
                  <p className="font-mono text-[0.7rem] uppercase tracking-widest text-neon-cyan">
                    Project {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.summary}, {p.location}. {p.role}.
                  </p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                    {p.stack.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <section id="contact" className="scroll-mt-16 border-t border-border py-20">
          <Eyebrow index="05" label="Contact" />
          <h2 className="mt-3 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Let us build <span className="block text-neon-cyan">something together.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">Get in touch on LinkedIn or by email.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={linkedin.href} target="_blank" rel="noreferrer" className={neonButton}>
              Connect on {linkedin.label}
            </a>
            <a href={`mailto:${cv.email}`} className={cn(ghostButton, 'font-mono')}>{cv.email}</a>
          </div>
        </section>
      </main>

      <footer className="flex justify-between border-t border-border py-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <span>© 2026 {cv.name}</span>
        <span>{cv.location.split(',')[0]}</span>
      </footer>
    </div>
  )
}
