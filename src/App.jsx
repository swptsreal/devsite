import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { CONTENT } from './data/content.js'
import { SEO_BY_LOCALE, buildJsonLd } from './data/seo.js'
import { Navbar } from './components/Navbar.jsx'
import { Hero } from './components/Hero.jsx'
import { ToolsShowcase } from './components/ToolsShowcase.jsx'
import { PrinciplesSection } from './components/PrinciplesSection.jsx'
import { AboutSection } from './components/AboutSection.jsx'
import { Footer } from './components/Footer.jsx'

function detectLocaleFromPath(pathname = '/') {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'vi'
}

function getInitialTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light'
}

function syncDocumentSeo(locale) {
  if (typeof document === 'undefined') return
  const meta = SEO_BY_LOCALE[locale] || SEO_BY_LOCALE.vi
  document.documentElement.lang = meta.lang
  document.title = meta.title

  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', meta.description)

  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', meta.canonical)

  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) ogTitle.setAttribute('content', meta.title)

  const ogDesc = document.querySelector('meta[property="og:description"]')
  if (ogDesc) ogDesc.setAttribute('content', meta.description)

  const ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl) ogUrl.setAttribute('content', meta.canonical)

  const ogLocale = document.querySelector('meta[property="og:locale"]')
  if (ogLocale) ogLocale.setAttribute('content', meta.locale)

  const jsonLdEl = document.getElementById('page-jsonld')
  if (jsonLdEl) {
    jsonLdEl.textContent = JSON.stringify(buildJsonLd(locale))
  }
}

export function App({ initialLocale } = {}) {
  const [locale, setLocale] = useState(() => {
    if (initialLocale === 'en' || initialLocale === 'vi') return initialLocale
    if (typeof window !== 'undefined') {
      return detectLocaleFromPath(window.location.pathname)
    }
    return 'vi'
  })

  const [theme, setTheme] = useState('light')

  useEffect(() => {
    setTheme(getInitialTheme())
  }, [])

  useEffect(() => {
    syncDocumentSeo(locale)
  }, [locale])

  useEffect(() => {
    const onPopState = () => {
      setLocale(detectLocaleFromPath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleToggleLocale = () => {
    const nextLocale = locale === 'vi' ? 'en' : 'vi'
    const nextPath = nextLocale === 'en' ? '/en' : '/'
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath + window.location.hash)
    }
    setLocale(nextLocale)
  }

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', nextTheme)
    }
    try {
      localStorage.setItem('sonpt-theme', nextTheme)
    } catch {
      // Ignore storage failures in private browsing
    }
  }

  const copy = CONTENT[locale] || CONTENT.vi

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {copy.skipToContent}
        </a>

        <Navbar
          copy={copy}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onToggleLocale={handleToggleLocale}
        />

        <main id="main-content">
          <Hero copy={copy} />
          <ToolsShowcase copy={copy} />
          <PrinciplesSection copy={copy} />
          <AboutSection copy={copy} />
        </main>

        <Footer copy={copy} />
      </div>
    </MotionConfig>
  )
}

export default App
