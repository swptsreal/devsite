import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SEO_BY_LOCALE,
  SITE_NAME,
  SITE_URL,
  buildJsonLd,
} from '../src/data/seo.js'

const distDir = path.resolve('dist')
const ssrOutDir = path.resolve('.ssr-tmp')
const templatePath = path.join(distDir, 'index.html')

if (!fs.existsSync(templatePath)) {
  throw new Error(`Expected built HTML template at ${templatePath}`)
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function replaceMetaContent(html, attrName, attrValue, content) {
  const escaped = escapeHtml(content)
  const safeAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`<meta\\s+[^>]*${attrName}="${safeAttr}"[^>]*>`, 'i')
  const tag = `<meta ${attrName}="${attrValue}" content="${escaped}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceCanonical(html, href) {
  const escaped = escapeHtml(href)
  const pattern = /<link\s+[^>]*rel="canonical"[^>]*>/i
  const tag = `<link rel="canonical" href="${escaped}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceJsonLd(html, data) {
  const serialized = JSON.stringify(data).replace(/</g, '\\u003c')
  const pattern = /<script\s+type="application\/ld\+json"\s+id="page-jsonld">[\s\S]*?<\/script>/i
  const tag = `<script type="application/ld+json" id="page-jsonld">${serialized}</script>`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function applyLocaleHtml(template, locale, appHtml) {
  const meta = SEO_BY_LOCALE[locale]
  const jsonLd = buildJsonLd(locale)

  let html = template
    .replace(/<html\s+lang="[^"]*"/i, `<html lang="${meta.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
    .replace('<!--ssr-outlet-->', appHtml)

  html = replaceMetaContent(html, 'name', 'description', meta.description)
  html = replaceMetaContent(html, 'name', 'keywords', meta.keywords)
  html = replaceCanonical(html, meta.canonical)
  html = replaceMetaContent(html, 'property', 'og:site_name', SITE_NAME)
  html = replaceMetaContent(html, 'property', 'og:locale', meta.locale)
  html = replaceMetaContent(html, 'property', 'og:locale:alternate', meta.alternateLocale)
  html = replaceMetaContent(html, 'property', 'og:title', meta.title)
  html = replaceMetaContent(html, 'property', 'og:description', meta.description)
  html = replaceMetaContent(html, 'property', 'og:url', meta.canonical)
  html = replaceMetaContent(html, 'property', 'og:image', OG_IMAGE_URL)
  html = replaceMetaContent(html, 'property', 'og:image:width', OG_IMAGE_WIDTH)
  html = replaceMetaContent(html, 'property', 'og:image:height', OG_IMAGE_HEIGHT)
  html = replaceMetaContent(html, 'property', 'og:image:alt', meta.ogImageAlt)
  html = replaceMetaContent(html, 'name', 'twitter:title', meta.title)
  html = replaceMetaContent(html, 'name', 'twitter:description', meta.description)
  html = replaceMetaContent(html, 'name', 'twitter:image', OG_IMAGE_URL)
  html = replaceMetaContent(html, 'name', 'twitter:image:alt', meta.ogImageAlt)
  html = replaceJsonLd(html, jsonLd)

  return html
}

async function run() {
  const template = fs.readFileSync(templatePath, 'utf8')

  await build({
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm',
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  })

  try {
    const serverEntry = await import(
      pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href
    )

    const viAppHtml = serverEntry.render('vi')
    const viHtml = applyLocaleHtml(template, 'vi', viAppHtml)
    fs.writeFileSync(path.join(distDir, 'index.html'), viHtml, 'utf8')

    const enAppHtml = serverEntry.render('en')
    const enHtml = applyLocaleHtml(template, 'en', enAppHtml)
    fs.writeFileSync(path.join(distDir, 'en.html'), enHtml, 'utf8')
    const enDir = path.join(distDir, 'en')
    fs.mkdirSync(enDir, { recursive: true })
    fs.writeFileSync(path.join(enDir, 'index.html'), enHtml, 'utf8')

    const today = new Date().toISOString().slice(0, 10)
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="vi" href="${SITE_URL}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />
  </url>
  <url>
    <loc>${SITE_URL}/en</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="vi" href="${SITE_URL}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />
  </url>
</urlset>
`
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

    const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8')

    console.log('Pre-rendered static HTML for / (vi) and /en (en), plus sitemap.xml and robots.txt.')
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true })
  }
}

run()
