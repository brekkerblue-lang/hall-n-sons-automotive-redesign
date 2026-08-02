import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

const stats = [
  { icon: 'star', value: `${business.rating}★`, label: `${business.reviewCount} Google Reviews` },
  { icon: 'heart', value: 'Family', label: 'Owned & Operated' },
  { icon: 'shield', value: '9x', label: '"Trustworthy" in Reviews' },
  { icon: 'clock', value: 'Mon–Fri', label: '8 AM – 5 PM' },
]

export default function TrustBar() {
  return (
    <section className="nameplate-band">
      <div className="absolute inset-0 bg-diamond-plate" aria-hidden="true" />
      <div className="container-page relative grid grid-cols-2 gap-6 py-8 sm:grid-cols-4 sm:gap-4 sm:py-6">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brass-300 bg-crimson-700/40">
              <Icon name={s.icon} className="h-5 w-5 text-brass-200" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-lg font-bold text-white">{s.value}</p>
              <p className="font-mono text-[11px] uppercase tracking-wide text-crimson-100">
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
