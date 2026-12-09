import { guidesEn } from '@/src/content/guidesEn'
import { artigosPt } from '@/src/content/artigosPt'
import { ptOf, enOf } from '@/src/content/pairs'

export const dynamic = 'force-dynamic'

const BASE = 'https://www.gilberto-souza.com'
const SITE_UPDATED = '2026-12-09'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildUrlNode({ loc, lastmod, changefreq, priority, alternates }) {
  const lines = ['  <url>', `    <loc>${escapeXml(loc)}</loc>`]
  if (alternates) {
    for (const [hreflang, href] of Object.entries(alternates)) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`
      )
    }
  }
  if (lastmod) lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`)
  if (changefreq) lines.push(`    <changefreq>${escapeXml(changefreq)}</changefreq>`)
  if (priority !== undefined) lines.push(`    <priority>${Number(priority).toFixed(1)}</priority>`)
  lines.push('  </url>')
  return lines.join('\n')
}

function buildSitemapXml() {
  const homeAlternates = {
    'pt-BR': `${BASE}/`,
    en: `${BASE}/en`,
    es: `${BASE}/es`,
    'x-default': `${BASE}/en`,
  }

  const guidesIndexAlternates = {
    en: `${BASE}/en/guides`,
    'pt-BR': `${BASE}/artigos`,
    'x-default': `${BASE}/en/guides`,
  }

  const entries = [
    { loc: `${BASE}/`, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: 1.0, alternates: homeAlternates },
    { loc: `${BASE}/en`, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: 1.0, alternates: homeAlternates },
    { loc: `${BASE}/es`, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: 0.9, alternates: homeAlternates },
    { loc: `${BASE}/en/guides`, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: 0.9, alternates: guidesIndexAlternates },
    { loc: `${BASE}/artigos`, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: 0.9, alternates: guidesIndexAlternates },
    ...guidesEn.map((g) => {
      const enUrl = `${BASE}/en/guides/${g.slug}`
      const alternates = { en: enUrl, 'x-default': enUrl }
      if (ptOf[g.slug]) alternates['pt-BR'] = `${BASE}/artigos/${ptOf[g.slug]}`
      return {
        loc: enUrl,
        lastmod: g.updated || SITE_UPDATED,
        changefreq: 'monthly',
        priority: 0.8,
        alternates,
      }
    }),
    ...artigosPt.map((a) => {
      const ptUrl = `${BASE}/artigos/${a.slug}`
      const alternates = { 'pt-BR': ptUrl }
      if (enOf[a.slug]) {
        const enUrl = `${BASE}/en/guides/${enOf[a.slug]}`
        alternates.en = enUrl
        alternates['x-default'] = enUrl
      }
      return {
        loc: ptUrl,
        lastmod: a.updated || SITE_UPDATED,
        changefreq: 'monthly',
        priority: 0.8,
        alternates,
      }
    }),
    { loc: `${BASE}/en/privacy`, lastmod: SITE_UPDATED, changefreq: 'yearly', priority: 0.4 },
    { loc: `${BASE}/en/terms`, lastmod: SITE_UPDATED, changefreq: 'yearly', priority: 0.4 },
    { loc: `${BASE}/en/contact`, lastmod: SITE_UPDATED, changefreq: 'yearly', priority: 0.5 },
    { loc: `${BASE}/o-livro`, lastmod: SITE_UPDATED, changefreq: 'monthly', priority: 0.8 },
    { loc: `${BASE}/sobre`, lastmod: SITE_UPDATED, changefreq: 'monthly', priority: 0.7 },
    { loc: `${BASE}/superacao`, lastmod: SITE_UPDATED, changefreq: 'monthly', priority: 0.7 },
    { loc: `${BASE}/links`, lastmod: SITE_UPDATED, changefreq: 'monthly', priority: 0.6 },
    { loc: `${BASE}/contato`, lastmod: SITE_UPDATED, changefreq: 'yearly', priority: 0.5 },
  ]

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries.map(buildUrlNode),
    '</urlset>',
    '',
  ].join('\n')
}

const SITEMAP_XML = buildSitemapXml()
const SITEMAP_BYTES = String(Buffer.byteLength(SITEMAP_XML, 'utf8'))

const HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=3600',
  'Content-Length': SITEMAP_BYTES,
  'X-Content-Type-Options': 'nosniff',
}

export function GET() {
  return new Response(SITEMAP_XML, { status: 200, headers: HEADERS })
}

export function HEAD() {
  return new Response(null, { status: 200, headers: HEADERS })
}
