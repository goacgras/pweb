/**
 * Builds the downloadable CV from src/content/cv.ts by printing an HTML page with Chrome.
 *
 *   pnpm cv:pdf              writes the published PDF in public/
 *   pnpm cv:pdf <out.pdf>    writes somewhere else, e.g. a draft to review
 *
 * Set CHROME_PATH if `google-chrome` is not on your PATH.
 */
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { cv, type Experience, type Project } from '../src/content/cv.ts'

const root = path.resolve(import.meta.dirname, '..')
const output = path.resolve(process.argv[2] ?? path.join(root, 'public', cv.cvPdf))

const dataUri = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(path.join(root, file))).toString('base64')}`

const fontFace = async (subset: string, range: string) => `@font-face {
  font-family: Geist; font-weight: 100 900; unicode-range: ${range};
  src: url(${await dataUri(`node_modules/@fontsource-variable/geist/files/geist-${subset}-wght-normal.woff2`, 'font/woff2')});
}`

const esc = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** "I lead …" → "Lead …", the usual CV voice. */
const impersonal = (text: string) => text.replace(/^I (\w)/, (_, first: string) => first.toUpperCase())

const link = (href: string, label: string) => `<a href="${esc(href)}">${esc(label)}</a>`

const section = (title: string, body: string) => `<section><h2>${esc(title)}</h2>${body}</section>`

const contacts = [
  esc(cv.location),
  link(`tel:${cv.phone.replace(/ /g, '')}`, cv.phone),
  link(`mailto:${cv.email}`, cv.email),
  ...cv.links.map((l) => link(l.href, l.href.replace(/^https:\/\/(www\.)?|\/$/g, ''))),
]

const job = (e: Experience) =>
  e.brief
    ? `<article class="entry brief">
        <div class="row"><p><strong>${esc(e.role)}</strong> · ${esc(e.company)}</p><span class="when">${esc(e.period)}</span></div>
      </article>`
    : `<article class="entry">
        <div class="row"><h3>${esc(e.role)}</h3><span class="when">${esc(e.period)}</span></div>
        <p class="where">${esc(e.company)}${e.location ? ` · ${esc(e.location)}` : ''}</p>
        <ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </article>`

const project = (p: Project) => `<article class="entry">
  <div class="row">
    <h3>${esc(p.name)}${p.summary ? ` <span class="summary">— ${esc(p.summary)}</span>` : ''}</h3>
    <span class="when"><span class="where">${esc(p.role)}</span> · ${esc(p.country)}</span>
  </div>
  <p class="stack">${esc(p.stack.join(', '))}</p>
</article>`

const labelled = (rows: [string, string][]) =>
  `<dl>${rows.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>`

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(cv.name)} – CV</title>
<style>
${await fontFace('latin', 'U+0000-00FF, U+0131, U+2000-206F, U+2190-21FF')}
${await fontFace('latin-ext', 'U+0100-024F, U+1E00-1EFF')}
@page { size: A4; margin: 12mm 15mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: 9.4pt/1.45 Geist, sans-serif; color: #2b2c34; -webkit-print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
header { display: flex; justify-content: space-between; align-items: center; gap: 8mm; padding-bottom: 4mm; border-bottom: 1.5pt solid #101116; }
h1 { font-size: 27pt; line-height: 1.1; letter-spacing: -.035em; color: #101116; }
.title { margin-top: 1mm; font-size: 12pt; font-weight: 500; color: #0b7a72; }
.contacts { display: flex; flex-wrap: wrap; margin-top: 3.5mm; column-gap: 5mm; font-size: 8.8pt; }
header img { width: 28mm; height: 36mm; object-fit: cover; border: .6pt solid #d6d6dc; border-radius: 2mm; }
section { margin-top: 4mm; }
h2 { display: flex; align-items: center; gap: 2mm; margin-bottom: 2.5mm; font-size: 9.5pt; letter-spacing: .12em; text-transform: uppercase; color: #101116; break-after: avoid; }
h2::before { content: ''; width: 1.2mm; height: 3.6mm; background: #0b7a72; }
h2::after { content: ''; flex: 1; border-bottom: .6pt solid #d6d6dc; }
h3 { font-size: 10.2pt; font-weight: 650; color: #101116; }
strong { font-weight: 650; color: #101116; }
.entry { margin-bottom: 2.4mm; break-inside: avoid; }
.entry:last-child { margin-bottom: 0; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.when { flex: none; font-size: 8.6pt; color: #63646e; }
.where { font-weight: 500; color: #0b7a72; }
.summary { font-weight: 400; color: #4b4c55; }
.stack { font-size: 8.8pt; color: #4b4c55; }
ul { margin-top: .8mm; padding-left: 4mm; }
li::marker { color: #0b7a72; }
dl { display: grid; grid-template-columns: 40mm 1fr; row-gap: 1.2mm; }
dt { font-weight: 650; color: #101116; }
.certs { list-style: none; padding: 0; }
.certs li { display: flex; justify-content: space-between; gap: 4mm; break-inside: avoid; }
.certs a { color: #0b7a72; text-decoration: underline; }
</style>
</head>
<body>
<header>
  <div>
    <h1>${esc(cv.name)}</h1>
    <p class="title">${esc(cv.title)}</p>
    <p class="contacts">${contacts.map((c) => `<span>${c}</span>`).join('')}</p>
  </div>
  <img src="${await dataUri(path.join('public', cv.photo), 'image/jpeg')}" alt="">
</header>
${section('Profile', `<p>${esc(cv.profile)}</p>`)}
${section('Expertise', labelled(cv.expertise.map((e) => [e.name, impersonal(e.description)])))}
${section(
  cv.skillsLabel,
  labelled([
    ...cv.skills.map((s): [string, string] => [s.category, s.items.join(', ')]),
    ['Spoken languages', cv.languages.join(', ')],
  ]),
)}
${section('Experience', cv.experience.map(job).join(''))}
${section('Projects', cv.projects.map(project).join(''))}
${section(
  cv.ui.education,
  cv.education
    .map(
      (ed) => `<article class="entry">
        <div class="row"><h3>${esc(ed.degree)}</h3><span class="when">${esc(ed.period)}</span></div>
        <p class="where">${esc(ed.school)}</p>
      </article>`,
    )
    .join(''),
)}
${section(
  cv.ui.certifications,
  `<ul class="certs">${cv.certifications
    .map(
      (c) =>
        `<li><span><strong>${esc(c.name)}</strong> · ${esc(c.issuer)} · ${link(c.verifyUrl, 'Verify')}</span><span class="when">${esc(c.date)}</span></li>`,
    )
    .join('')}</ul>`,
)}
</body>
</html>`

const workDir = await mkdtemp(path.join(tmpdir(), 'cv-pdf-'))
try {
  const page = path.join(workDir, 'cv.html')
  await writeFile(page, html)
  execFileSync(
    process.env.CHROME_PATH ?? 'google-chrome',
    ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${output}`, pathToFileURL(page).href],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
} finally {
  await rm(workDir, { recursive: true, force: true })
}
console.log(`Wrote ${path.relative(root, output)}`)
