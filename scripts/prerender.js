// Writes one complete HTML file per route, plus sitemap.xml.
// Why: ChatGPT, Claude and Perplexity crawlers do not run JavaScript.
// Without this step they receive an empty page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROUTES, SITE, render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(r) {
  const url = SITE + r.path
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': r.schema }).replace(/</g, '\\u003c')
  return `<title>${esc(r.title)}</title>
    <meta name="description" content="${esc(r.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="Dardy" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(r.title)}" />
    <meta property="og:description" content="${esc(r.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Dardy: accessibility audits and fixes for Shopify stores" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${json}</script>`
}

for (const r of ROUTES) {
  const body = render(r)
  // Function replacers: page text contains "$390", which a string replacer would misread.
  const html = template
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head(r))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  if (!html.includes('<h1') || !html.includes('application/ld+json')) throw new Error(`Prerender failed for ${r.path}`)
  const dir = join('dist', r.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`prerendered ${r.path} (${Math.round(html.length / 1024)} KB)`)
}

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE}${r.path}</loc><lastmod>${r.updated}</lastmod></url>`).join('\n')}
</urlset>
`,
)
rmSync('dist-ssr', { recursive: true, force: true })
