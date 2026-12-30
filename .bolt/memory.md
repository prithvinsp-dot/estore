# Project memory

## Product intent & audience

- **KINETIC** — minimal tech & desk-setup accessories eCommerce MVP. Audience: design-conscious desk-setup enthusiasts buying audio, lighting, and workspace accessories.
- Catalog lives in a local client-side data file (12 products), not a database.

## Brand personality & voice

- Modern, minimal, crisp; "kinetic" energy implied through subtle motion and hover animations.

## Visual design & UX direction

- Dark/light theme toggle, modern minimal aesthetic, crisp typography, mobile-first responsive design.
- Sticky glass-effect navbar: logo, Home/Shop/Categories links, expanding search with live product suggestions, Sign In, cart icon with live count badge.
- Landing page pattern: full-height photo hero + CTA, 5-tile Featured Categories grid, Best Sellers grid, value strip (Free Shipping, Secure Checkout, 2-Year Warranty), newsletter signup with validation, 4-column footer.
- Product cards: badges, star ratings, hover zoom, quick-add. Product detail: 4-image gallery w/ thumbnails, stock badge with "only X left" warnings, specs table, quantity selector, related products; out-of-stock items blocked from purchase.
- Cart UX: slide-over drawer with free-shipping progress bar + full /cart page; quantity steppers, remove, subtotal, checkout button.
- Auth: simple sign-in page exists but is non-functional stub (no real auth wired).

## Decisions, constraints & rationale

- Stack: Next.js App Router + TypeScript + Tailwind + lucide-react icons; `src/` modular structure (`src/app`, `src/components`, `src/context`, `src/data`, `src/lib`).
- Cart state via CartContext persisted to localStorage (survives reloads/browser restarts).
- Shipping: $12 flat fee, free over $150 subtotal.
- /products accepts query params (`?category=`, search terms) so header search and footer links land pre-filtered.
- Sort options: Featured, Price Low-High, Price High-Low, Top Rated.
- SWC minification disabled — sandbox WASM minifier corrupted a build chunk.

## Open questions & assumptions

- Checkout is a stub ("Proceed to Checkout" only) — no payment flow yet.
- No backend: products, orders, newsletter signups all client-side; a dashboard/admin would need a database.
- Auth button leads to placeholder sign-in screen; real authentication not yet required.