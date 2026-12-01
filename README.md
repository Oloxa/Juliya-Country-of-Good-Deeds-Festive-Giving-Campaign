# Країна добрих справ — Country of Good Deeds (Festive Giving Campaign)

A bilingual (English / Ukrainian) single-page charity campaign website for the All-Ukrainian internet project **Country of Good Deeds** («Країна добрих справ»), coordinated by **Juliya Olishevskaya** in Kyiv, Ukraine.

## Highlights

- **Bilingual EN / UA Support**: Instant language toggle preserving scroll position, updating `<html lang>`, and remembering selection in `localStorage`.
- **Editorial Warmth & Shape Language**: Slanted capsule hero photo collage, heart-framed community photography with overlapping circular badge, rounded colour-block tiles for all seven beneficiary communities, a high-contrast festive poster statement band, and soft organic wave dividers.
- **Interactive Features**:
  - **Light a candle of kindness**: Local interactive candle animation with reduced-motion compliance.
  - **Three-step helper selector**: Tailors the CTA and pre-selects the contact form role/topic (`Individual`, `Company`, or `Volunteer`).
  - **LinkedIn Feed Carousel**: Responsive 1 / 2 / 3 slide carousel featuring Juliya's four embedded LinkedIn updates, keyboard/swipe/dot navigation, optional autoplay (off by default), and direct "View on LinkedIn" fallback links.
  - **Accessible Contact Form**: Inline validation, `aria-live` status announcements, and a `mailto:active@marketing.ua` fallback.
- **WCAG 2.2 AA Accessibility**: Skip link, semantic landmarks, `A−`/`A+` font scaling, High Contrast mode, Readable Font mode, Pause All Animations toggle, and `prefers-reduced-motion` support.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Lucide React** icons
- **Node `node:test`** unit tests (`src/utils/campaignLogic.test.ts`)

## Development & Verification

```bash
npm install
npm run dev      # Starts development server on port 3000
npm run lint     # TypeScript type-checking (tsc --noEmit)
npm run build    # Production bundle
npx tsx --test src/utils/campaignLogic.test.ts
```

## Assets Ready to Swap Before Launch

When final client assets are supplied, replace or link them in the components below:

1. **Juliya's Portrait & Banner Photos**: Replace `/src/assets/images/hero_coordinator_warmth_*.jpg` and companion hero/community photos in `src/components/Illustrations.tsx`.
2. **Campaign Story Video**: Pass the final MP4 or YouTube embed URL via the `videoSrc` prop on `<FestiveMomentSection />` in `src/App.tsx` (with `.vtt` caption tracks).
3. **Verified Giving Requisites**: Add approved donation instructions or link them from the "Request giving details" flow.
4. **Juliya's LinkedIn Profile URL**: Link her main profile alongside the embedded updates in `src/components/LinkedInCarousel.tsx`.
