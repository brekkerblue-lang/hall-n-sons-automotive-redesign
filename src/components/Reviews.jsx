import { Icon } from './icons.jsx'
import { business } from '../data/business.js'
import { testimonials, reviewTags, summaryHighlights } from '../data/testimonials.js'

const [featured, ...rest] = testimonials

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ink-950 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-on-dark">In Their Own Words</p>
            <h2 className="section-title-on-dark mt-3">
              {business.rating} Stars, {business.reviewCount} Reviews
            </h2>
          </div>
          <div className="flex text-brass-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="star" className="h-6 w-6 fill-current" />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {summaryHighlights.map((h) => (
            <span key={h} className="tag-stamp border-brass-500/40 bg-transparent text-brass-200">
              &ldquo;{h}&rdquo;
            </span>
          ))}
        </div>

        {/* Large featured pull-quote */}
        <div className="mt-14 border-l-4 border-crimson-600 pl-6 sm:pl-10">
          <Icon name="quote" className="h-10 w-10 text-crimson-600" />
          <p className="mt-4 font-display text-2xl leading-snug text-white sm:text-3xl">
            &ldquo;{featured.quote}&rdquo;
          </p>
          <p className="mt-5 font-mono text-sm uppercase tracking-wide text-steel-400">
            {featured.name} &middot; {featured.meta} &middot; {featured.timeAgo}
          </p>
        </div>

        {/* Supporting quotes */}
        <div className="mt-14 grid gap-8 border-t border-ink-800 pt-12 sm:grid-cols-2">
          {rest.map((t) => (
            <div key={t.name}>
              <div className="flex text-brass-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Icon key={i} name="star" className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 leading-relaxed text-steel-200">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wide text-steel-500">
                {t.name} &middot; {t.meta} &middot; {t.timeAgo}
              </p>
            </div>
          ))}
        </div>

        {/* Review topic tags, straight from Google */}
        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-ink-800 pt-10">
          <span className="font-mono text-xs uppercase tracking-widest text-steel-500">
            What Reviewers Mention:
          </span>
          {reviewTags.map((t) => (
            <span
              key={t.label}
              className="tag-stamp border-steel-700 bg-ink-900 text-steel-200"
            >
              <Icon name="tag" className="h-3.5 w-3.5 text-brass-400" />
              {t.label} &middot; {t.count}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
