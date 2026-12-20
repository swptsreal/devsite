import { ShieldCheck, SlidersHorizontal, Sparkle } from '@phosphor-icons/react'

const ICONS = {
  free: Sparkle,
  privacy: ShieldCheck,
  focused: SlidersHorizontal,
}

export function PrinciplesSection({ copy }) {
  const { principles } = copy

  return (
    <section
      id="principles"
      className="border-t border-[var(--border)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[58ch]">
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
            {principles.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {principles.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {principles.items.map((item) => {
            const Icon = ICONS[item.id] || Sparkle
            return (
              <div
                key={item.id}
                className="border-t border-[var(--border)] pt-6"
              >
                <Icon
                  size={22}
                  weight="regular"
                  aria-hidden="true"
                  className="text-[var(--accent)]"
                />
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-6 rounded-[16px] border border-[var(--border)] bg-[var(--surface-subtle)] p-6 sm:grid-cols-3 sm:p-8">
          {principles.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-xs font-medium text-[var(--text-muted)]">
                {metric.label}
              </dt>
              <dd className="mt-1.5 font-mono text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
