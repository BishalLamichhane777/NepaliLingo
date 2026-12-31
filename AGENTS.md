# NepaliLingo frontend rules

## Product
NepaliLingo helps Nepali Instagram and Facebook sellers handle DM orders.
An AI replies in Romanized Nepali, Devanagari or English, the seller can take
over any chat, and payment screenshots are read and flagged for review.
Buyers never install anything. Our users are sellers, mostly on phones.

## Stack
React, Vite, TypeScript, Tailwind CSS, React Router, TanStack Query,
Mock Service Worker for the API. Frontend only. Do not build a backend.

## Design
- Clean, light, green SaaS style with generous white space.
- Colors as tokens: white #FFFFFF, mint #E3FBD3, bright green #86E45A,
  deep green #0B2B20, chat green #0B7A2E, sage #EAEFEC, text #111512.
- Dark text on bright green, never white.
- Status colors in the dashboard: amber for needs attention, red for
  warnings, green for confirmed. Always pair color with a text label.
- Fonts: DM Sans, with Mukta for Devanagari.
- White cards, small radius, thin border, very soft shadow. Rounded card
  grids are fine. Icons from lucide-react.
- The dashboard is calm and fast, with no decorative animation.

## Code and behavior
- Design at 360px width first, then scale up.
- Put all API calls in src/api with typed contracts, so Django + DRF can
  replace the mocks without changes to components. Scope calls by shop_id.
- Assume auth uses HttpOnly cookies. Never store tokens in localStorage.
- Keep UI strings in en and ne dictionaries, never hardcoded in components.
- Every data screen has loading, empty, error and success states.
- Visible keyboard focus, AA contrast, 44px touch targets,
  prefers-reduced-motion respected.
- Format money as Rs. 2,450.
- Lazy-load dashboard code so the landing page stays light on mobile data.

## Honesty
- No invented testimonials, user counts, partner logos or statistics.
  Demo numbers are labelled "Sample data".
- Never claim we are a Meta partner or an official platform.
- Never claim we verify or guarantee payments. We flag suspicious
  screenshots; the seller confirms money in their bank or wallet app.
- No Meta, eSewa, Khalti or Fonepay logos. Use their names as plain text.
- Do not copy another company's logo, wording or photos from a reference.

## Working style
- Show a plan before large changes and wait for approval.
- Change only what was asked.
- Check UI work in the browser at 360px and 1440px and show screenshots.