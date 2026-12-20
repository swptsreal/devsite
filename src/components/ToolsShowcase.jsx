import { motion } from 'motion/react'
import { ArrowUpRight, Check, ImageSquare, TerminalWindow } from '@phosphor-icons/react'

export function ToolsShowcase({ copy }) {
  const { showcase } = copy
  const [imageTools, usefulTools] = showcase.projects

  return (
    <section
      id="tools"
      className="border-t border-[var(--border)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[58ch]">
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
            {showcase.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {showcase.lead}
          </p>
        </div>

        <div className="mt-12 space-y-10 lg:mt-14 lg:space-y-12">
          {/* Product 1: Full-width editorial horizontal showcase */}
          <motion.article
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 120, damping: 24 }}
            className="overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="studio-frame border-b border-[var(--border)] lg:col-span-7 lg:border-b-0 lg:border-r">
                <img
                  src={imageTools.image}
                  alt={imageTools.imageAlt}
                  width={1376}
                  height={768}
                  loading="eager"
                  className="studio-image block h-full min-h-[240px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-text)]">
                      <ImageSquare size={14} weight="regular" aria-hidden="true" />
                      {imageTools.badge}
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                      {imageTools.modeTag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-[1.75rem]">
                    {imageTools.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-subtle)]">
                    {imageTools.domain}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                    {imageTools.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {imageTools.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                      >
                        <Check
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={imageTools.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[10px] bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                  >
                    <span>{imageTools.cta}</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Product 2: Asymmetric Bento composition */}
          <motion.article
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 120, damping: 24 }}
            className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5"
          >
            <div className="flex flex-col justify-between rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-5 lg:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-text)]">
                    <TerminalWindow size={14} weight="regular" aria-hidden="true" />
                    {usefulTools.badge}
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                    {usefulTools.modeTag}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-[1.75rem]">
                  {usefulTools.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-subtle)]">
                  {usefulTools.domain}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                  {usefulTools.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {usefulTools.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                    >
                      <Check
                        size={16}
                        weight="regular"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={usefulTools.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[10px] bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <span>{usefulTools.cta}</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7 lg:gap-5">
              <div className="studio-frame overflow-hidden rounded-[16px] shadow-[var(--shadow-card)]">
                <img
                  src={usefulTools.image}
                  alt={usefulTools.imageAlt}
                  width={1376}
                  height={768}
                  loading="eager"
                  className="studio-image block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {usefulTools.groups.map((group, idx) => (
                  <div
                    key={group.title}
                    className={`rounded-[16px] border border-[var(--border)] p-5 ${
                      idx === 0 || idx === 3
                        ? 'bg-[var(--surface-subtle)]'
                        : 'bg-[var(--surface)]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[var(--text)]">
                        {group.title}
                      </h4>
                      <span className="font-mono text-xs text-[var(--accent-text)]">
                        {group.count}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {group.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
