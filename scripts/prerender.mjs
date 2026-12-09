import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { toAbsoluteSiteUrl } from '../src/utils/seoStructuredData.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8')
const serverEntry = await import(pathToFileURL(path.join(dist, 'server', 'entry-server.js')).href)
const siteUrl = 'https://drjhaphysio.in'

const sitemapRoutes = [...new Set(
  [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(([, loc]) => {
    const url = new URL(loc, siteUrl)
    if (url.origin !== siteUrl) {
      throw new Error(`Sitemap URL is outside the site origin: ${loc}`)
    }
    return decodeURIComponent(url.pathname)
  })
)]

if (sitemapRoutes.length === 0) {
  throw new Error('No routes found in public/sitemap.xml')
}

const appRoutesSource = fs.readFileSync(path.join(root, 'src', 'routes', 'AppRoutes.jsx'), 'utf8')
const staticAppRoutes = [...appRoutesSource.matchAll(/<Route path="(\/[^":*]*)"/g)]
  .map(([, route]) => route)
const [
  { conditions },
  { treatments },
  { resources },
  { caseStudies }
] = await Promise.all([
  'conditions',
  'treatments',
  'resources',
  'caseStudies'
].map((name) => import(pathToFileURL(path.join(root, 'src', 'data', `${name}.js`)).href))
)
const contentRoutes = [
  ...conditions.map(({ slug }) => `/conditions/${slug}`),
  ...treatments.map(({ slug }) => `/treatments/${slug}`),
  ...resources.flatMap(({ slug }) => [`/blogs/${slug}`, `/resources/${slug}`]),
  ...caseStudies.map(({ slug }) => `/case-studies/${slug}`)
]
const routes = [...new Set([...sitemapRoutes, ...staticAppRoutes, ...contentRoutes])]

const escapeAttribute = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

const renderHead = (route, seo, { includeCanonical = true, includeFallbackSchema = true } = {}) => {
  const title = seo?.title || 'Dr. Jha Physiotherapy & Acupuncture Centre | Mira Road • Vasai • Surat'
  const description = seo?.description || 'Evidence-based physiotherapy, rehabilitation, and medical acupuncture care across Mira Road, Vasai, and Surat.'
  const keywords = seo?.keywords || ''
  const geoRegion = seo?.geoRegion || 'IN-MH;IN-GJ'
  const geoPlacename = seo?.geoPlacename || 'Mira Road, Thane, Vasai, Surat'
  const canonicalUrl = seo?.canonicalUrl || `${siteUrl}${route}`
  const ogType = seo?.ogType || 'website'
  const ogImage = toAbsoluteSiteUrl(seo?.ogImage || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop&q=85')
  const structuredData = seo?.structuredData || (includeFallbackSchema ? {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: canonicalUrl,
    name: title,
    description
  } : null)
  const jsonLd = structuredData && JSON.stringify(structuredData)
    .replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029')
  const meta = (attribute, name, content) =>
    `<meta ${attribute}="${escapeAttribute(name)}" content="${escapeAttribute(content)}" />`

  return [
    `<title>${escapeAttribute(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(description)}" />`,
    keywords ? meta('name', 'keywords', keywords) : '',
    meta('name', 'geo.region', geoRegion),
    meta('name', 'geo.placename', geoPlacename),
    includeCanonical ? `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />` : '',
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:type', ogType),
    meta('property', 'og:image', ogImage),
    meta('property', 'og:site_name', 'Dr Jha Physiotherapy & Acupuncture Centre'),
    meta('property', 'og:locale', 'en_IN'),
    includeCanonical ? meta('property', 'og:url', canonicalUrl) : '',
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', ogImage),
    jsonLd ? `<script id="seo-structured-data" type="application/ld+json">${jsonLd}</script>` : ''
  ].filter(Boolean).join('\n    ')
}

const renderDocument = (route, page, options = {}) => {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="keywords" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="geo\.region" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="geo\.placename" content="[^"]*"\s*\/?>/, '')
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`)

  if (options.noindex) {
    html = html.replace(
      /<meta name="robots" content="[^"]*" \/>/,
      '<meta name="robots" content="noindex, nofollow" />'
    )
  }

  return html.replace('</head>', `    ${renderHead(route, page.seo, options)}\n  </head>`)
}

for (const route of routes) {
  const html = renderDocument(route, serverEntry.render(route))
  const outputDirectory = route === '/' ? dist : path.join(dist, route.slice(1))
  fs.mkdirSync(outputDirectory, { recursive: true })
  fs.writeFileSync(path.join(outputDirectory, 'index.html'), html)
}

fs.rmSync(path.join(dist, 'server'), { recursive: true, force: true })
const notFoundPage = serverEntry.render('/__not-found__')
const notFoundHtml = renderDocument('/404', notFoundPage, {
  includeCanonical: false,
  includeFallbackSchema: false,
  noindex: true
})
fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml)
