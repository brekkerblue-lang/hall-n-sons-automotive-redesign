# Hall-N-Sons Automotive Repair — Website Redesign

A brand-new website for Hall-N-Sons Automotive Repair, built with React +
Vite + Tailwind CSS, pulling the business's own real logo, a real shop
photo, real colors, and real customer quotes from its Google Business
Profile, NAPA AutoCare directory listing, and Facebook page.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Why this business

Hall-N-Sons Automotive Repair (512 Bay St, Port Orchard, WA) was found
following the standing rule for new redesigns in this series: find a
business with a listed email and no website. This business has **no
website at all**, a real, working email address (found via NAPA's
AutoCare Center directory, the same technique that worked for an earlier
entry in this series), a strong 4.6-star rating across 76 Google reviews,
and a real family-owned identity that comes through clearly in its own
customer reviews.

This is the eleventh entry in this portfolio. Every business already
built or fully contacted in this series was checked and ruled out first
(Bremerton Auto Repair, Brothers Auto Repair, DME Auto Service, Frontier
Auto Center, L & R Automotive, North Shore Auto Works, NW Mobile Auto
Repair, Orca Auto Repair, Triangle Import Repair, and Rolling Bay
Automotive, which has no local folder but was confirmed already
contacted via Gmail Sent-folder history).

## Sourcing — what's real vs. what was designed

- **Business facts** (name, address, phone, rating, review count) —
  Google Maps business listing, confirmed 2026-08-02.
- **Email** — the shop's own listing in NAPA's AutoCare Center directory
  (napaonline.com), the only place a public email address was found.
- **Hours** — confirmed from two independent real sources that agree
  exactly: the NAPA AutoCare directory listing, and the shop's own real
  Facebook cover photo banner, which spells out "Hours: Monday-Friday 8
  AM - 5 PM" directly. This is stronger sourcing than several earlier
  entries in this series, where only Monday's opening time was
  independently confirmed.
- **No owner name is used anywhere on this site.** No owner's name was
  ever confirmed for this business. Reviewers describe "the owner" as "a
  great man" without naming him, so the site instead refers to "the Hall
  family" — which reflects the business's own real name and branding,
  not an invented individual.
- **Services** — drawn directly from Google's own review topic tags for
  this listing (Trustworthy &times;9, Diagnostic Evaluation &times;6,
  Gasket &times;2, Quality Work &times;2), cross-referenced with a
  specific real repair mentioned in a review: a steering-wheel vibration
  diagnosis after a customer's own DIY brake job (John Clauson).
- **Review content** — real, verbatim excerpts from Google Maps (Robert
  W, calvin stinson, John Clauson) plus Google's own "Review summary"
  AI-generated highlight quotes. Two reviews (John Clauson's and calvin
  stinson's) are long-form, and Google's own "More" expansion did not
  reliably load their full text during this project's research session
  even after repeated attempts — both are used here as honest, verbatim
  partial quotes, ending exactly where the visible text ended, rather
  than paraphrased or invented further.
- **Photos — used with the user's explicit permission** (filenames,
  source, and sizes stated before use):
  - `public/images/hns-logo-cropped.png` (and the uncropped source,
    `hns-logo.png`) — the business's own real logo, a wrench icon with
    an "HNS" wordmark in red/silver/gold on black. Sourced from the
    shop's own Facebook page, where it was posted by the business itself
    on November 22, 2023 and received real comments from real people
    ("Nice Logo!", "Love it!"), confirming it as their own genuine brand
    mark. The Google Maps listing itself has **zero** uploaded photos,
    and Facebook's photo tab otherwise contains only text-based flyers
    (holiday closures, a lost-pet notice, a warranty policy notice) —
    no other real photographic assets exist for this business.
  - `public/images/hns-shop-exterior.png` — the shop's real garage bay
    and parking lot, showing customer vehicles including a white
    Chevrolet Silverado. Sourced from a real photo attached directly to
    a verified 5-star Google review by Local Guide calvin stinson, whose
    review text specifically describes bringing his "2015 Chevrolet
    Silverado 1500 to Hall and Son's Automotive" — the photo's content
    directly corroborates the review it's attached to, which is stronger
    verification than a photo drawn from a business's general photo
    pool (where mistagging has occurred twice before in this
    portfolio).
  Both images were captured via verified, zoomed browser screenshots of
  the real source pages (direct file download of the original assets was
  not possible in this project's sandboxed environment — see the
  Verification note below), then presented to the user with filename,
  source, and size for each before use.
- **Colors** — every value in `tailwind.config.js`'s `crimson`, `brass`,
  and `steel` palettes was sampled with a Python/Pillow pixel color
  picker directly from the real Facebook logo file: the red center band
  (`#6E1A16` to `#5E0F0B`), the brass pinstripe borders (`#BF9E7B`), and
  the silver wordmark/wrench (`#9F9F9F` to `#BEBFC4`). `ink` is the
  logo's own true-black background.

No AI-generated imagery is used anywhere in this project.

## Design system — "The Nameplate"

Hall-N-Sons' own real logo — a wrench icon and "HNS" wordmark stamped
onto a red band with brass pinstripe borders, on black — reads like a
stamped metal nameplate or license plate. This system takes that
literal object as its throughline:

- A **crimson-and-brass "nameplate band"** (`.nameplate-band` in
  `index.css`) echoes the logo's own red band with gold pinstripe
  borders, used for the trust-stats strip and small badges.
- **Stamped-metal tag chips** (`.tag-stamp`) present review topic tags
  and trust badges like small embossed labels.
- **Oswald**, a tall condensed face, stands in for the logo's own bold
  industrial lettering; Inter is the clean body face; JetBrains Mono
  renders stamped details like hours and review metadata.
- A subtle diagonal diamond-plate texture (`bg-diamond-plate` in the
  Tailwind config) echoes automotive tread/plate metal.
- The header and footer use the real logo image directly rather than a
  text wordmark, since — unlike several earlier entries in this
  portfolio — this business does have its own genuine graphic logo.

### Structure — intentionally varied from earlier entries

Per direct feedback that this portfolio's page structure was starting to
look formulaic, this site does **not** follow the
Header/Hero/Services/WhyChooseUs/About/Reviews/Gallery/CTA/Contact/Footer
pattern used by most earlier entries:

- A full-bleed photo **Hero** (using the real shop photo as a background
  image, not a side panel) leads straight into a compact stats
  **TrustBar** — a new section type not used in earlier entries.
- **About** comes next and folds in the real shop photo directly (framed
  and fully visible, not blurred), rather than a separate, later
  Gallery section — this business only has one genuinely distinct real
  photo, so a separate Gallery grid would have meant showing the same
  image twice with no new content.
- **Services** is a numbered list of stacked rows with left-aligned
  icons, not a card grid.
- **Reviews** leads with one large pull-quote treatment for the
  strongest, most complete testimonial, with supporting quotes and real
  topic-tag chips below — not a uniform three-card grid.

## Verification note

This project's dependencies were **not installed and the dev server was
not run** in the sandbox that produced this code — outbound network
access to the npm registry (`registry.npmjs.org`) returned 403 Forbidden
for this session, consistent with every prior redesign in this
portfolio. Direct file download of the sourced images
(`googleusercontent.com`, Facebook's CDN) was also blocked by the same
sandbox network restrictions, so both real images were instead captured
via verified, zoomed full-resolution browser screenshots of the actual
source pages. Every `.jsx`/`.js` file was syntax- and import-checked with
the TypeScript compiler (`tsc --jsx react-jsx --noEmit --allowJs
--skipLibCheck`) as a stand-in — clean, zero errors. Every icon name
referenced from `src/components/icons.jsx` (including icons referenced
dynamically via `services.js` and `TrustBar.jsx`'s data-driven icon
props) was cross-checked against the registry. Every Tailwind
color/utility class used across the project was cross-checked against
the tokens defined in `tailwind.config.js`. Every field referenced from
`src/data/business.js` and `src/data/testimonials.js` was confirmed to
actually exist in those files.

## File structure

```
src/
  main.jsx           Entry point
  App.jsx             Page composition (varied section order — see above)
  index.css           Tailwind layers + shared component classes
  components/
    Header.jsx         Sticky nav with the real logo image
    Hero.jsx            Full-bleed hero using the real shop photo
    TrustBar.jsx         New: compact stats/trust strip
    About.jsx            Family story + the real shop photo, framed
    Services.jsx          Numbered row list, review-tag-derived services
    Reviews.jsx            Pull-quote layout + real topic tags
    CTA.jsx                 Conversion band
    Contact.jsx              Address/phone/email/hours/form/map
    Footer.jsx
    icons.jsx                react-icons/lu registry
  data/
    business.js         Core business facts
    services.js          Service list + mission line
    testimonials.js       Real review quotes + topic tag counts
public/
  images/                hns-logo.png, hns-logo-cropped.png,
                          hns-shop-exterior.png
  favicon.svg
```
