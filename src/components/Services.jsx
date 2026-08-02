import { Icon } from './icons.jsx'
import { services } from '../data/services.js'

export default function Services() {
  return (
    <section id="services" className="bg-steel-50 py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">What We Fix</p>
          <h2 className="section-title mt-3">Real Repair Work, Grounded in Real Reviews</h2>
          <p className="mt-5 leading-relaxed text-steel-600">
            Every service below reflects what Hall-N-Sons&apos; own
            customers actually bring their vehicles in for — pulled
            straight from their real Google review topic tags.
          </p>
        </div>

        <div className="mt-12 divide-y divide-steel-200 border-y border-steel-200">
          {services.map((s, i) => (
            <div
              key={s.name}
              className="grid grid-cols-1 items-start gap-4 py-8 sm:grid-cols-[auto_auto_1fr] sm:items-center sm:gap-8"
            >
              <span className="font-mono text-sm text-steel-400">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-crimson-600">
                <Icon name={s.icon} className="h-6 w-6 text-white" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink-900">
                  {s.name}
                </h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-steel-600">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
