import { Icon } from './icons.jsx'
import { missionLine } from '../data/services.js'

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">The Hall-N-Sons Story</p>
          <h2 className="section-title mt-3">A Real Family Garage on Bay Street</h2>
          <p className="mt-6 text-lg leading-relaxed text-steel-700">{missionLine}</p>
          <p className="mt-4 leading-relaxed text-steel-600">
            Hall-N-Sons is a small, independent auto repair shop in
            downtown Port Orchard — not a chain, not a franchise. Their
            own customers describe exactly what that means in practice:
            reasonable prices, a crew that goes out of its way to help,
            and an owner customers call &ldquo;a great man&rdquo; who has
            &ldquo;more than earned&rdquo; their trust.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-crimson-600" />
              <span className="text-steel-700">
                Family-owned and operated, right in the heart of Port Orchard.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-crimson-600" />
              <span className="text-steel-700">
                4.6 stars across 76 real Google reviews — and climbing.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-crimson-600" />
              <span className="text-steel-700">
                &ldquo;Trustworthy&rdquo; is the single most-used word customers
                choose to describe this shop.
              </span>
            </li>
          </ul>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative rounded-sm border-4 border-ink-950 p-2">
            <div className="nameplate-band absolute -top-3 left-6 z-10 px-4 py-1">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-white">
                Our Shop
              </span>
            </div>
            <img
              src="/images/hns-shop-exterior.png"
              alt="Hall-N-Sons Automotive Repair's real garage bay on Bay St, with customer vehicles including a Chevrolet Silverado parked out front"
              className="w-full object-cover"
            />
          </div>
          <p className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-steel-500">
            The real Hall-N-Sons garage, 512 Bay St, Port Orchard
          </p>
        </div>
      </div>
    </section>
  )
}
