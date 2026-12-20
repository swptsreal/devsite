import { motion } from 'motion/react'
import { ArrowDown, GithubLogo } from '@phosphor-icons/react'
import { GITHUB_URL } from '../data/seo.js'

export function Hero({ copy }) {
  const { hero } = copy

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          className="lg:col-span-7"
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-text)]">
            {hero.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {hero.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#tools"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[10px] bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDown size={16} weight="regular" aria-hidden="true" />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
            >
              <GithubLogo size={17} weight="regular" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 22, delay: 0.06 }}
        >
          <div className="studio-frame overflow-hidden rounded-[16px] shadow-[var(--shadow-card)]">
            <img
              src="/images/hero-studio.jpg"
              alt={hero.imageAlt}
              width={1152}
              height={864}
              loading="eager"
              fetchPriority="high"
              className="studio-image block aspect-[4/3] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
