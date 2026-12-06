# Waha Stays — sample hotel template

A bilingual (English / Arabic) boutique hotel and trip-desk site, rebuilt as a real
Next.js app. Sample content only: the hotel, its rates, guest notes and photographs
are for demonstration.

## Stack

- Next.js 16 (App Router, TypeScript), React 19
- Static-export compatible: `NEXT_OUTPUT=export npm run build` writes `out/`
- No runtime data store, no server actions, no runtime disk writes, so it deploys
  unchanged to Vercel, Render or any Node host.

## Routes

| Route | Page |
| --- | --- |
| `/[locale]` | Home: hero plate, booking strip, the house, rooms, trip desk, guest notes, good to know |
| `/[locale]/rooms` | Both room types, what is in every room, house facts |
| `/[locale]/rooms/twin-room` | Room detail: gallery, amenity list, stay ledger, sticky rate card |
| `/[locale]/rooms/canopy-suite` | Room detail |
| `/[locale]/packages` | Trip desk index, how it works |
| `/[locale]/packages/siwa-oasis` | Trip detail: what the price covers, day-by-day timeline, price card |
| `/[locale]/packages/luxor-temples` | Trip detail |
| `/[locale]/packages/red-sea-snorkel` | Trip detail |
| `/[locale]/packages/alexandria-weekend` | Trip detail |
| `/[locale]/about` | The story, numbers, in the house, gallery, house rules |
| `/[locale]/inquiry` | Inquiry form (client-side only, sends nothing) and FAQ |
| `/[locale]/credits` | Photograph and typeface credits |

`locale` is `en` or `ar`. Arabic runs right-to-left with its own display and body
typefaces. `?theme=dark` or `?theme=light` sets the theme, and the choice persists in
`localStorage` under `waha-theme`.

## Design system: "field guide"

The look is a printed travel guide rather than a booking widget: linen paper,
slate-teal ink, bronze accents, hairline rules and sharp two-pixel corners. No
gradients, no pills, no drop shadows.

- **Type**: Newsreader (serif display) with Public Sans (interface); El Messiri and
  Readex Pro for Arabic.
- **Palette (light)**: linen `#f4f0e8`, ink `#1a1f1e`, brand `#26474f`, bronze `#96693d`,
  border `#d9d0bc`. Dark mode inverts to near-black `#11181a` with a pale slate brand
  `#7fb0b8` and sand accents.
- **Signature elements**: the hero "plate" (a linen card anchored to the bottom corner
  of a full-bleed photograph), a four-cell booking strip, numbered section heads
  (`01 The house`), ledger rows with dotted leaders, alternating image/text room rows,
  a numbered trip list, a day-by-day timeline on a hairline spine, and micro caps
  everywhere instead of badges.
- **Form**: underline fields only, no boxes, with a bronze success line on submit.

## Content

All copy, rates and itineraries live in `lib/content.ts` as `{ en, ar }` pairs, so a
real hotel can swap text and prices in one file. Photographs are in `public/img` and
their licences are listed on the credits page and in `lib/content.ts`.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000/en
npm run build      # production build
npm run export     # static export to out/
```
