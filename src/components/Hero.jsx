import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <img
          src="/images/hns-shop-exterior.png"
          alt="The real Hall-N-Sons Automotive Repair garage on Bay St, Port Orchard, with customer vehicles parked out front"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      </div>

      <div className="container-page relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <p className="eyebrow-on-dark">512 Bay St &middot; Port Orchard, WA</p>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.05] tracking-wide text-white sm:text-5xl lg:text-6xl">
            The Garage That Treats You Like
            <span className="text-crimson-500"> Family</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-200">
            A small, family-owned auto repair shop on Bay Street — real
            diagnostics, honest gasket and brake work, and a reputation
            for trustworthy service that shows up review after review.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contact" className="btn-primary">
              Book Your Repair <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={business.phoneHref} className="btn-on-dark">
              <Icon name="phone" className="h-4 w-4" />
              {business.phone}
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex text-brass-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="font-mono text-sm text-steel-300">
              {business.rating} stars &middot; {business.reviewCount} Google reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
