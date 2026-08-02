import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

const links = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-ink-950 py-14">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/images/hns-logo-cropped.png"
            alt="Hall-N-Sons Automotive Repair"
            className="h-12 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-steel-400">
            A real, family-owned garage at 512 Bay St in Port Orchard, WA
            &mdash; {business.rating} stars across {business.reviewCount} Google
            reviews.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-steel-500">Quick Links</p>
          <ul className="mt-4 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-steel-300 hover:text-brass-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-steel-500">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-steel-300">
            <li>{business.addressFull}</li>
            <li>
              <a href={business.phoneHref} className="hover:text-brass-400">
                {business.phone}
              </a>
            </li>
            <li>
              <a href={business.emailHref} className="inline-flex items-center gap-1.5 break-all hover:text-brass-400">
                <Icon name="mail" className="h-3.5 w-3.5 shrink-0" />
                {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-steel-500">Hours</p>
          <ul className="mt-4 space-y-1 text-sm text-steel-300">
            {business.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className={h.time === 'Closed' ? 'text-steel-600' : ''}>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-ink-800 pt-6 text-xs text-steel-600">
        <p>&copy; {new Date().getFullYear()} Hall-N-Sons Automotive Repair. All rights reserved.</p>
      </div>
    </footer>
  )
}
