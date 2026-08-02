import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

export default function CTA() {
  return (
    <section className="bg-crimson-600 py-16 sm:py-20">
      <div className="container-page flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
            Something Sound Off? Let&apos;s Take a Look.
          </h2>
          <p className="mt-2 max-w-xl text-crimson-50">
            Call the shop or send a message below — Hall-N-Sons will get
            back to you and get your vehicle scheduled.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={business.phoneHref} className="btn-secondary border-white text-white hover:bg-white hover:text-crimson-600">
            <Icon name="phone" className="h-4 w-4" />
            {business.phone}
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-sm bg-ink-950 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-ink-900">
            Request an Appointment <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
