import { ArrowDown, ArrowUpRight, Braces, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cv, type Heading } from '@/content/cv'

const linkedin = cv.links[0]
const [monoFirst, monoSecond] = cv.monogram
const pad = (n: number) => String(n).padStart(2, '0')

const nav = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
]

const expertiseMarks = [
  { className: 'mark-cyan', icon: <Braces /> },
  { className: 'mark-pink', icon: '↗' },
  { className: 'mark-lime', icon: '✳' },
]

const allSkills = cv.skills.flatMap((group) => group.items)

function Wordmark() {
  return (
    <a className="wordmark" href="#home" aria-label={`${cv.name} home`}>
      {monoFirst}<span>{monoSecond}</span><i>.</i>
    </a>
  )
}

function Kicker({ index, label }: { index: number; label: string }) {
  return (
    <div className="section-kicker">
      <span>{pad(index)} / {label}</span>
      <span className="kicker-line" />
    </div>
  )
}

function Title({ heading }: { heading: Heading }) {
  return (
    <h2>
      {heading.lead}<br /><span>{heading.accent}</span>{heading.tail}
    </h2>
  )
}

function ExternalLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio-shell">
      <div className="topline" aria-hidden="true">
        <span>{cv.monogram} / {cv.siteLabel}</span>
        <span>{cv.location} · {cv.timezone}</span>
      </div>

      <header className="site-header">
        <Wordmark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={closeMenu}>{n.label}</a>
          ))}
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {cv.eyebrow}</p>
          <h1>
            {cv.headline.lead}<br />
            {cv.headline.middle} <span className="outline-word">{cv.headline.outline}</span><span className="period">.</span>
          </h1>
          <p className="hero-intro">I&apos;m <strong>{cv.name}</strong>. {cv.tagline}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#experience">See my experience <ArrowDown size={16} /></a>
            <ExternalLink className="text-link" href={linkedin.href}>
              {linkedin.label} <ArrowUpRight size={15} />
            </ExternalLink>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Retro computer illustration">
          <div className="art-label art-label-top">{cv.heroArt.label} <span>{cv.heroArt.labelAccent}</span></div>
          <div className="sun-disc"><div className="sun-lines" /></div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="terminal-card">
            <div className="terminal-bar"><span /><span /><span /><b>{cv.heroArt.terminalTitle}</b></div>
            <div className="terminal-content">
              <Braces size={27} />
              <p>{cv.heroArt.terminalLine}<br /><em>{cv.heroArt.terminalAccent}</em></p>
              <span className="cursor">_</span>
            </div>
          </div>
          <span className="art-caption">{cv.heroArt.caption}</span>
          <span className="art-index">01—05</span>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL DOWN</span><ArrowDown size={14} /></a>
      </section>

      <section className="about section-block" id="about">
        <Kicker index={1} label="About" />
        <div className="about-content">
          <Title heading={cv.aboutHeading} />
          <div className="about-body">
            {cv.about.map((p) => <p key={p}>{p}</p>)}
            <dl className="facts">
              {cv.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="expertise section-block" id="expertise">
        <Kicker index={2} label="Expertise" />
        <div className="expertise-heading">
          <Title heading={cv.expertiseHeading} />
          <p>{cv.expertiseBlurb}</p>
        </div>
        <div className="expertise-grid">
          {cv.expertise.map((item, i) => {
            const mark = expertiseMarks[i % expertiseMarks.length]
            return (
              <article key={item.name} className="expertise-card">
                <span className="card-index">{String.fromCharCode(65 + i)} / {pad(i + 1)}</span>
                <div className={`card-mark ${mark.className}`} aria-hidden="true">{mark.icon}</div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="mini-tags">{item.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="experience section-block" id="experience">
        <Kicker index={3} label="Experience" />
        <div className="experience-layout">
          <Title heading={cv.experienceHeading} />
          <div className="timeline">
            {cv.experience.map((e, i) => (
              <article key={`${e.company}-${e.period}`} className="timeline-item">
                <span className={i === 0 ? 'timeline-dot' : 'timeline-dot muted-dot'} />
                <div className="timeline-meta">{e.period}{e.location && <span>{e.location}</span>}</div>
                <h3>{e.role}</h3>
                <p className="company">{e.company}</p>
                <ul className="highlights">
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </article>
            ))}
            {cv.education.map((ed) => (
              <article key={ed.school} className="timeline-item">
                <span className="timeline-dot muted-dot" />
                <div className="timeline-meta">Education <span>{ed.period}</span></div>
                <h3>{ed.degree}</h3>
                <p className="company">{ed.school}</p>
              </article>
            ))}
            <article className="timeline-item last-item">
              <span className="timeline-dot muted-dot" />
              <div className="timeline-meta">Certifications</div>
              <ul className="cert-list">
                {cv.certifications.map((c) => (
                  <li key={c.credentialUrl}>
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-meta">{c.issuer} · {c.date}</span>
                    <ExternalLink className="cert-link" href={c.credentialUrl}>
                      Show credential <ArrowUpRight size={13} />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="toolbox" aria-label={cv.skillsLabel}>
        <div className="toolbox-label">{cv.skillsLabel}</div>
        <div className="skill-list">{allSkills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>

      <section className="projects section-block" id="projects">
        <Kicker index={4} label="Projects" />
        <div className="expertise-heading">
          <Title heading={cv.projectsHeading} />
        </div>
        <div className="expertise-grid projects-grid">
          {cv.projects.map((p, i) => (
            <article key={p.name} className="expertise-card project-card">
              <span className="card-index">P / {pad(i + 1)} · {p.country}</span>
              <h3>{p.name}</h3>
              {p.summary && <p className="project-summary">{p.summary}</p>}
              <p className="project-role">{p.role}</p>
              <div className="mini-tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <footer className="contact section-block" id="contact">
        <Kicker index={5} label="Contact" />
        <div className="contact-main">
          <p className="eyebrow">{cv.contactEyebrow}</p>
          <Title heading={cv.contactHeading} />
          <div className="contact-actions">
            <ExternalLink className="contact-button" href={linkedin.href}>
              Message me on {linkedin.label} <ArrowUpRight size={17} />
            </ExternalLink>
            <a className="text-link" href={`mailto:${cv.email}`}>{cv.email}</a>
            <a className="text-link" href={cv.resume} download>
              Download CV (PDF) <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <Wordmark />
          <span>© 2026 {cv.name} · {cv.city}</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}
