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
- Calm bluish style: soft cobalt blue blending into teal.
- Tokens: white #FFFFFF, page tint #F5F8FC, mist blue #EAF1FA,
  aqua tint #E4F6F5, blue #2F5FD0, teal #0F7C8C, navy #0E1F3D,
  light aqua #7FE0D4, text #101828, muted #4A5568, border #DCE5F0.
- Primary gradient: 135deg, #2F5FD0 to #0F7C8C, with white text.
- Use the gradient only on main buttons, the chat header and one or two
  highlights. Light aqua is for accents on navy.
- Dashboard status colors stay amber, red and green, with text labels.
- Fonts: as currently used, with Mukta for Devanagari.
- Spacing uses only 8, 16, 24, 32, 48, 64 and 96px.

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