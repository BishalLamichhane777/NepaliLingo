# NepaliLingo frontend rules

## Product
NepaliLingo helps Nepali Instagram and Facebook sellers handle DM orders.
An AI replies in Romanized Nepali, Devanagari or English, the seller can take
over any chat, and payment screenshots are read and flagged for review.
Buyers never install anything. Our users are sellers, mostly on phones.

## Stack
React, Vite, TypeScript, Tailwind CSS, React Router, TanStack Query,
Mock Service Worker for the API. Frontend only. Do not build a backend.

## Always
- Design at 360px width first, then scale up.
- Put all API calls in src/api with typed contracts, so Django + DRF can
  replace the mocks without changes to components. Scope calls by shop_id.
- Assume auth uses HttpOnly cookies. Never store tokens in localStorage.
- Keep UI strings in en and ne dictionaries, never hardcoded in components.
- Every data screen has loading, empty, error and success states.
- Visible keyboard focus, AA contrast, 44px touch targets,
  prefers-reduced-motion respected.
- Format money as Rs. 2,450.

## Never
- Invented testimonials, user counts, partner logos or statistics.
- Claims that we verify or guarantee payments. We flag suspicious screenshots;
  the seller confirms money in their own bank or wallet app.
- Meta, eSewa, Khalti or Fonepay logos. Use their names as plain text.
- Gradient blobs, glassmorphism, neon on black, emoji as icons, grids of
  identical rounded cards, fade-up animation on every section.