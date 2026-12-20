import {
  GITHUB_URL,
  IMAGE_TOOLS_URL,
  SITE_NAME,
  USEFUL_TOOLS_URL,
} from '../data/seo.js'

export function Footer({ copy }) {
  const { footer } = copy
  const year = 2026

  return (
    <footer className="border-t border-[var(--border)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <a
              href={copy.locale === 'en' ? '/en' : '/'}
              className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[var(--text)]"
            >
              <img
                src="/favicon.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 rounded-[5px]"
              />
              <span>{SITE_NAME}</span>
            </a>
            <p className="mt-3 max-w-[32ch] text-sm text-[var(--text-muted)]">
              {footer.tagline}
            </p>
            <p className="mt-4 text-xs text-[var(--text-subtle)]">
              © {year} {footer.copyright}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
              {footer.ecosystemHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={IMAGE_TOOLS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  Image Tools
                </a>
              </li>
              <li>
                <a
                  href={USEFUL_TOOLS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  Useful Tools
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
              {footer.connectHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  GitHub (@swptsreal)
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  {footer.sitemapLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
