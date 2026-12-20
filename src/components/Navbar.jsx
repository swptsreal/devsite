import { useState } from 'react'
import {
  GithubLogo,
  Globe,
  List,
  Moon,
  Sun,
  X,
} from '@phosphor-icons/react'
import { GITHUB_URL, SITE_NAME } from '../data/seo.js'

export function Navbar({ copy, theme, onToggleTheme, onToggleLocale }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { href: '#tools', label: copy.nav.tools },
    { href: '#principles', label: copy.nav.principles },
    { href: '#about', label: copy.nav.about },
  ]

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href={copy.locale === 'en' ? '/en' : '/'}
          className="inline-flex items-center gap-2.5 text-[var(--text)] transition-opacity hover:opacity-80"
        >
          <img
            src="/favicon.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 shrink-0 rounded-[6px]"
          />
          <span className="font-mono text-sm font-medium tracking-tight">
            {SITE_NAME}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.langSwitchAria}
            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
          >
            <Globe size={15} weight="regular" aria-hidden="true" />
            <span>{copy.nextLocaleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={copy.themeToggleAria}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
          >
            {theme === 'dark' ? (
              <Sun size={16} weight="regular" aria-hidden="true" />
            ) : (
              <Moon size={16} weight="regular" aria-hidden="true" />
            )}
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] active:scale-[0.98] sm:inline-flex"
          >
            <GithubLogo size={16} weight="regular" aria-hidden="true" />
            <span>{copy.nav.github}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={copy.menuToggleAria}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-subtle)] md:hidden"
          >
            {menuOpen ? (
              <X size={18} weight="regular" aria-hidden="true" />
            ) : (
              <List size={18} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-[var(--border)] bg-[var(--bg)] px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-[10px] px-2 py-1.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-[10px] px-2 py-1.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)] sm:hidden"
            >
              <GithubLogo size={16} weight="regular" aria-hidden="true" />
              <span>{copy.nav.github}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
