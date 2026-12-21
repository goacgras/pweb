import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const serverEntry = path.join(root, 'dist-server', 'entry-server.js')
const htmlPath = path.join(root, 'dist', 'index.html')

const { render } = await import(pathToFileURL(serverEntry).href)
const html = await readFile(htmlPath, 'utf8')
await writeFile(htmlPath, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))
await rm(path.join(root, 'dist-server'), { recursive: true })
