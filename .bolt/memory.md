# Project memory

## Product intent & audience

- CalmCandles: eco-friendly, dark-mode PWA for educational financial psychology, business learning, and safe paper trading.
- Strictly educational/wellness positioning: not investment advice, no real money; audience is students and adults practicing calm decision-making.
- Safety layer: first-visit Welcome & Safe Usage Guide modal (localStorage-acknowledged) plus footer "Usage & Disclaimer" re-access; four fixed disclaimer rules.
- Four tab modules: Psychology Stories feed, Business Breakdowns, Mistake-Correction & Learning Hub, Brain-Exercise paper-trading simulator.

## Brand personality & voice

- Calm, encouraging, beginner-friendly; emotional wellness over profit-seeking.
- Community tone: shared experiences, no tips or recommendations.
- Trust signals: disclaimers, "virtual only" framing, safety badges.

## Visual design & UX direction

- Deep forest-charcoal dark theme: bg #0F1715, cards #182420, emerald #34D399 accents, soft coral #F87171 negatives, off-white #F3F4F6 text.
- Eco-performance: pure CSS/SVG charts, system fonts, no heavy assets; "Eco-Mode Active" footer badge.
- Mobile 4-tab nav, spacious layout, Lucide icons, hand-built SVG candlestick/line charts (no chart libraries).
- Patterns: seeded sample content, vote/counter buttons, expandable reply drawers, tag-selector forms.

## Decisions, constraints & rationale

- Zero-backend: all user data (posts, comments, quiz progress, simulator balance) in localStorage with seeded sample content.
- No extra UI/icon packages beyond lucide-react (per `.bolt/prompt`); `@/` alias; Vite + React + TypeScript + Tailwind.
- Simulator: 100,000 virtual points, buy/short requires written reason, emotion check-in before trading, daily price simulation, 8-question quiz with saved progress.
- PWA: manifest, service worker, offline support, app icon.
- Owner branding: Gnanakeerthana in app title, footer (© 2026), meta description, PWA name — user wants name discoverability.
- SEO: robots.txt allows all crawlers, sitemap at `https://calmcandles-financia-1l7g.bolt.host/sitemap.xml`; canonical is same domain.
- Search Console: verification meta tag + `googlef7c64073be14e916.html` at site root; site verified. Next step advised: submit `sitemap.xml` in Sitemaps section; other post-verification options (surveys/categories) safe to skip.
- Fixed bug: footer no longer duplicates welcome guide modal; footer button re-opens it.

## Open questions & assumptions

- Indexing takes days–weeks; "CalmCandles Gnanakeerthana" is the likely search query. User watching token usage — keep replies concise.
- Candlestick guide has 4 patterns; more possible.
- Quiz is 8 questions; expanding/randomizing undecided.
- No cross-device sync (localStorage) accepted; export/import not requested.
- Tab 4 label ("Simulator" vs "Brain-Exercise Simulator") not canonicalized.
- Custom domain undecided; Bolt-hosted URL is current public site.