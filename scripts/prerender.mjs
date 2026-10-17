import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const serverEntry = await import(pathToFileURL(path.join(dist, 'server', 'entry-server.js')).href)

const routes = [
  '/',
  '/mira-road',
  '/vasai',
  '/surat',
  '/neuro-rehab-mira-road',
  '/acupuncture-mira-road',
  '/stroke-recovery-mira-road',
  '/case-studies',
  '/blogs'
]

for (const route of routes) {
  const html = template.replace('<div id="root"></div>', `<div id="root">${serverEntry.render(route)}</div>`)
  const outputDirectory = route === '/' ? dist : path.join(dist, route.slice(1))
  fs.mkdirSync(outputDirectory, { recursive: true })
  fs.writeFileSync(path.join(outputDirectory, 'index.html'), html)
}

fs.rmSync(path.join(dist, 'server'), { recursive: true, force: true })
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
