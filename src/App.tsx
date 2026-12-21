import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cv } from '@/content/cv'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 py-10">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <header className="py-16">
        <h1 className="text-4xl font-bold tracking-tight">{cv.name}</h1>
        <p className="mt-2 text-xl text-muted-foreground">{cv.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{cv.location}</p>
        <p className="mt-6 max-w-prose">{cv.summary}</p>
        <div className="mt-6 flex gap-3">
          {cv.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'outline' })}>
              {l.label}
            </a>
          ))}
        </div>
      </header>

      <main>
        <Section id="experience" title="Experience">
          <div className="space-y-4">
            {cv.experience.map((e) => (
              <Card key={`${e.company}-${e.period}`}>
                <CardHeader>
                  <CardTitle>{e.role} · {e.company}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {e.period}{e.location ? ` · ${e.location}` : ''}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-1 pl-5 text-sm">
                    {e.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          {cv.education.map((e) => (
            <p key={e.school}>
              <strong>{e.school}</strong> — {e.degree} <span className="text-muted-foreground">({e.period})</span>
            </p>
          ))}
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="space-y-2">
            {cv.certifications.map((c) => (
              <li key={c.name} className="flex flex-wrap items-center gap-2">
                <span>{c.name}</span>
                <Badge variant="secondary">{c.issuer} · {c.date}</Badge>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="py-10 text-sm text-muted-foreground">
        {cv.name}
      </footer>
    </div>
  )
}
