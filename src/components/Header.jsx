import { useEffect, useState } from 'react'
import { Icon } from './icons.jsx'
import { business } from '../data/business.js'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'The Shop' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 w-full transition-colors ${
        scrolled ? 'bg-ink-950/95 shadow-lg backdrop-blur' : 'bg-ink-950'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/images/hns-logo-cropped.png"
            alt="Hall-N-Sons Automotive Repair"
            className="h-12 w-auto sm:h-14"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm font-medium uppercase tracking-wide text-steel-200 transition hover:text-brass-400"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 font-mono text-sm font-semibold text-steel-100"
          >
            <Icon name="phone" className="h-4 w-4 text-brass-400" />
            {business.phone}
          </a>
          <a href="#contact" className="btn-primary">
            Get a Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-steel-100 lg:hidden"
          aria-label="Toggle menu"
        >
          <Icon name={open ? 'x' : 'menu'} className="h-7 w-7" />
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-800 bg-ink-950 lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 font-display text-sm font-medium uppercase tracking-wide text-steel-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href={business.phoneHref}
              className="mt-2 flex items-center gap-2 py-2 font-mono text-sm font-semibold text-steel-100"
            >
              <Icon name="phone" className="h-4 w-4 text-brass-400" />
              {business.phone}
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
