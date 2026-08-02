import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Get In Touch</p>
          <h2 className="section-title mt-3">Visit or Reach the Shop</h2>

          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson-50">
                <Icon name="map-pin" className="h-5 w-5 text-crimson-600" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">Address</p>
                <a
                  href={business.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-steel-600 hover:text-crimson-600"
                >
                  {business.addressFull}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson-50">
                <Icon name="phone" className="h-5 w-5 text-crimson-600" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">Phone</p>
                <a href={business.phoneHref} className="text-steel-600 hover:text-crimson-600">
                  {business.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson-50">
                <Icon name="mail" className="h-5 w-5 text-crimson-600" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">Email</p>
                <a href={business.emailHref} className="break-all text-steel-600 hover:text-crimson-600">
                  {business.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson-50">
                <Icon name="clock" className="h-5 w-5 text-crimson-600" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">Hours</p>
                <ul className="mt-1 space-y-0.5 text-steel-600">
                  {business.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-8 font-mono text-sm">
                      <span>{h.day}</span>
                      <span className={h.time === 'Closed' ? 'text-steel-400' : ''}>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-sm border-2 border-steel-200">
            <iframe
              title="Hall-N-Sons Automotive Repair location map"
              src="https://www.google.com/maps?q=Hall-N-Sons+Automotive+Repair,512+Bay+St,Port+Orchard,WA+98366&output=embed"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="rounded-sm border-2 border-ink-950 bg-steel-50 p-8">
          <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink-900">
            Request an Appointment
          </h3>
          <p className="mt-2 text-sm text-steel-600">
            Send a few details and Hall-N-Sons will follow up to confirm a time.
          </p>
          <form className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-ink-800" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="mt-1.5 w-full rounded-sm border border-steel-300 bg-white px-4 py-2.5 text-ink-900 focus:border-crimson-500 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-ink-800" htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="mt-1.5 w-full rounded-sm border border-steel-300 bg-white px-4 py-2.5 text-ink-900 focus:border-crimson-500 focus:outline-none"
                  placeholder="(360) 000-0000"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-ink-800" htmlFor="vehicle">
                  Vehicle
                </label>
                <input
                  id="vehicle"
                  type="text"
                  className="mt-1.5 w-full rounded-sm border border-steel-300 bg-white px-4 py-2.5 text-ink-900 focus:border-crimson-500 focus:outline-none"
                  placeholder="Year, make, model"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-ink-800" htmlFor="message">
                What&apos;s going on?
              </label>
              <textarea
                id="message"
                rows={4}
                className="mt-1.5 w-full rounded-sm border border-steel-300 bg-white px-4 py-2.5 text-ink-900 focus:border-crimson-500 focus:outline-none"
                placeholder="Tell us what you're noticing"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Request <Icon name="arrow" className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
