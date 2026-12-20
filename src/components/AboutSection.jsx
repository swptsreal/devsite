import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'

export function AboutSection({ copy }) {
  const { about } = copy

  return (
    <section
      id="about"
      className="border-t border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-card)] sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--accent-soft)] font-mono text-sm font-semibold text-[var(--accent-text)]"
              >
                PS
              </div>

              <div className="max-w-[60ch]">
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)] sm:text-3xl">
                  {about.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {about.body}
                </p>
                <p className="mt-3 text-sm text-[var(--text-subtle)]">
                  {about.roadmapNote}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={about.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--surface-subtle)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--border)]/50 active:scale-[0.98]"
              >
                <GithubLogo size={17} weight="regular" aria-hidden="true" />
                <span>{about.githubCta}</span>
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
