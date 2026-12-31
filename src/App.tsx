import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { cv, type Project, type RichText } from "@/content/cv";

const [linkedin, github] = cv.links;
const [firstName, lastName] = cv.name.split(" ");
const [monogramFirst, monogramSecond] = cv.monogram;
const countries = [...new Set(cv.projects.map((p) => p.country))];
const allSkills = cv.skills.flatMap((group) => group.items);
const pad = (n: number) => String(n).padStart(2, "0");
const vars = (v: Record<`--${string}`, string | number>) => v as React.CSSProperties;
const sectionLabel = (id: string) => cv.sections.find((s) => s.id === id)!.label;

const matchesTech = (item: string, tech: string) => item === tech || item === `${tech} plugin`;
const uses = (project: Project, tech: string) => project.stack.some((s) => matchesTech(s, tech));

const jakartaTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

function everyFiveSeconds(onTick: () => void) {
  const id = setInterval(onTick, 5000);
  return () => clearInterval(id);
}

function Clock() {
  // The server snapshot keeps the build-time clock out of the prerendered HTML, so hydration matches.
  const time = useSyncExternalStore(
    everyFiveSeconds,
    () => jakartaTime.format(),
    () => "--:--",
  );
  return <strong>{time}</strong>;
}

/** Fades in `[data-reveal]` descendants the first time they scroll into view. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only elements still below the fold are hidden, so nothing already on screen blinks.
    const below = [...ref.current!.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight * 0.92,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of below) {
      el.dataset.reveal = "pending";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of below) el.dataset.reveal = "";
    };
  }, []);
  return ref;
}

/** Moves the hover spotlight of whichever tile is under the pointer. */
function spotlight(e: React.PointerEvent) {
  const tile = (e.target as Element).closest<HTMLElement>(".tile");
  if (!tile) return;
  const box = tile.getBoundingClientRect();
  tile.style.setProperty("--mx", `${e.clientX - box.left}px`);
  tile.style.setProperty("--my", `${e.clientY - box.top}px`);
}

/** Renders **bold** spans in a RichText string. */
function Rich({ text }: { text: RichText }) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function SectionHead({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="section-head">
      <div>
        <p className="section-label">{sectionLabel(id)}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </header>
  );
}

function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function App() {
  const ref = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<string | null>(null);
  const [openJob, setOpenJob] = useState<number | null>(0);
  const matches = filter ? cv.projects.filter((p) => uses(p, filter)).length : cv.projects.length;

  const showTech = (tech: string) => {
    setFilter(tech);
    document.getElementById("projects")!.scrollIntoView();
  };

  return (
    <div className="portfolio-shell" ref={ref} onPointerMove={spotlight}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${cv.name} home`}>
          {monogramFirst}
          <span>{monogramSecond}</span>
          <i>.</i>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {cv.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="bento" id="home">
          <div className="tile tile-intro" style={vars({ "--i": 0 })}>
            <p className="section-label">
              <span className="status-dot" /> {cv.eyebrow}
            </p>
            <h1>
              {firstName}
              <br />
              <span>{lastName}</span>
              <i>.</i>
            </h1>
            <p className="intro">{cv.tagline}</p>
            <div className="actions">
              <a className="button-primary" href="#projects">
                {cv.ui.heroCta} <ArrowDown size={16} />
              </a>
              <ExternalLink className="button-ghost" href={linkedin.href}>
                {linkedin.label} <ArrowUpRight size={15} />
              </ExternalLink>
            </div>
          </div>

          <figure className="tile tile-photo" style={vars({ "--i": 1 })}>
            <img src={cv.photo} alt={cv.photoAlt} />
            <figcaption>{cv.photoCaption}</figcaption>
          </figure>

          <div className="tile tile-stat" style={vars({ "--i": 2 })}>
            <strong>{cv.yearsStat.value}</strong>
            <span>{cv.yearsStat.label}</span>
          </div>
          <div className="tile tile-stat tile-time" style={vars({ "--i": 3 })}>
            <Clock />
            <span>
              in {cv.city} · {cv.timezone}
            </span>
          </div>

          <div className="tile tile-about" id="about" style={vars({ "--i": 4 })}>
            <p className="section-label">{sectionLabel("about")}</p>
            {cv.about.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            <p className="meta">{cv.languages.join(" / ")}</p>
          </div>

          <div className="tile tile-terminal" style={vars({ "--i": 5 })}>
            <p className="meta">{cv.terminal.title}</p>
            <p className="terminal-code">
              <span>&gt; </span>
              {cv.terminal.line}
              <br />
              <span>&gt; </span>
              <em>{cv.terminal.accent}</em>
              <b aria-hidden="true">_</b>
            </p>
          </div>

          <div className="tile tile-countries" style={vars({ "--i": 6 })}>
            <strong>{countries.length}</strong>
            <span>{cv.countriesLabel}</span>
            <p className="meta">{countries.join(" · ")}</p>
          </div>
        </section>

        <section className="section-block" id="expertise">
          <SectionHead id="expertise" title={cv.expertiseHeading}>
            <p>{cv.expertiseBlurb}</p>
          </SectionHead>
          <div className="grid-4">
            {cv.expertise.map((item, i) => (
              <article key={item.name} data-reveal="" style={vars({ "--d": `${i * 50}ms` })}>
                <div className={`tile expertise-card mark-${item.mark}`}>
                  <p className="meta">
                    {cv.ui.module} {pad(i + 1)}
                  </p>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="expertise-tags">
                    {item.tags.map((t) =>
                      cv.projectFilters.includes(t) ? (
                        <button
                          key={t}
                          type="button"
                          title={`Show ${t} projects`}
                          onClick={() => showTech(t)}
                        >
                          {t} <ArrowDown size={11} />
                        </button>
                      ) : (
                        <span key={t}>{t}</span>
                      ),
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="skill-list" data-reveal="" role="group" aria-label={cv.skillsLabel}>
            {allSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section-block" id="projects">
          <SectionHead id="projects" title={cv.projectsHeading}>
            <p className="project-count" aria-live="polite">
              <strong>{matches}</strong> {cv.ui.of} {cv.projects.length} {cv.ui.projects}
            </p>
          </SectionHead>
          <div className="project-filters" role="group" aria-label={cv.projectsHeading}>
            {[null, ...cv.projectFilters].map((t) => (
              <button
                key={t ?? cv.ui.allProjects}
                type="button"
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
              >
                {t ?? cv.ui.allProjects}
              </button>
            ))}
          </div>
          <div className="grid-4">
            {cv.projects.map((p, i) => (
              <article key={p.name} data-reveal="" style={vars({ "--d": `${(i % 4) * 50}ms` })}>
                <div
                  className="tile project-card"
                  data-off={(filter && !uses(p, filter)) || undefined}
                >
                  <p className="meta">
                    {pad(i + 1)} · {p.country}
                  </p>
                  <h3>{p.name}</h3>
                  {p.summary && <p>{p.summary}</p>}
                  <p className="project-role">{p.role}</p>
                  <ul>
                    {p.stack.map((s) => (
                      <li key={s} data-hit={(filter && matchesTech(s, filter)) || undefined}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="experience">
          <SectionHead id="experience" title={cv.experienceHeading}>
            <p>{cv.experienceBlurb}</p>
          </SectionHead>
          <ul className="log" data-reveal="">
            {cv.experience.map((e, i) => {
              const open = openJob === i;
              return (
                <li key={`${e.company}-${e.period}`} data-open={open || undefined}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenJob(open ? null : i)}
                  >
                    <span className="meta">{e.period}</span>
                    <span className="log-job">
                      {e.role} <em>{e.company}</em>
                    </span>
                    <span className="log-where">{e.location}</span>
                    <Plus size={17} />
                  </button>
                  <div className="log-drawer" inert={!open}>
                    <div>
                      <ul>
                        {e.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="study" data-reveal="">
            <div className="tile">
              <p className="section-label">{cv.ui.education}</p>
              {cv.education.map((ed) => (
                <div key={ed.school}>
                  <h3>{ed.degree}</h3>
                  <p>
                    {ed.school} · {ed.period}
                  </p>
                </div>
              ))}
            </div>
            <div className="tile">
              <p className="section-label">{cv.ui.certifications}</p>
              <ul>
                {cv.certifications.map((c) => (
                  <li key={c.verifyUrl}>
                    <ExternalLink href={c.verifyUrl}>
                      <span>{c.name}</span>
                      <small>
                        {c.date} <ArrowUpRight size={12} />
                      </small>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-block" id="contact">
          <div className="tile contact-tile" data-reveal="">
            <p className="section-label">{cv.contactEyebrow}</p>
            <h2>
              {cv.contactHeading.lead} <span>{cv.contactHeading.accent}</span>
              {cv.contactHeading.tail}
            </h2>
            <div className="actions">
              <ExternalLink className="button-primary" href={linkedin.href}>
                {cv.ui.contactCta} <ArrowUpRight size={16} />
              </ExternalLink>
              <ExternalLink className="button-ghost" href={github.href}>
                {github.label} <ArrowUpRight size={15} />
              </ExternalLink>
              <a className="button-ghost" href={`mailto:${cv.email}`}>
                {cv.email}
              </a>
              <a className="button-ghost" href={cv.cvPdf} download>
                {cv.ui.downloadCv} <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-bottom">
        <span>
          © 2026 {cv.name} · {cv.city}
        </span>
        <a href="#home">{cv.ui.backToTop}</a>
      </footer>
    </div>
  );
}
