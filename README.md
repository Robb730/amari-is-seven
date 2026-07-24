# Amari's 7th Birthday — E-Invitation

A mobile-first, scroll-snapped digital invitation built with Vite + React
+ Tailwind CSS v4. PAW Patrol themed. Each section is a full-screen
portrait image (your Canva exports) with a small overlay for the
interactive bits (countdown, directions, RSVP).

## Getting started

```bash
npm install
npm run dev
```

Open the printed `localhost` URL — resize your browser or open dev tools'
device toolbar to preview on mobile widths (this is the primary target).

To build for hosting (Netlify, Vercel, GitHub Pages, etc.):

```bash
npm run build
```

This outputs static files to `dist/`, which you can upload anywhere that
serves static sites.

## Adding your images

Drop your 4 portrait Canva exports into `public/images/` with these
exact names — see `public/images/README.txt`:

- `intro.jpg`
- `venue.jpg`
- `countdown.jpg`
- `rsvp.jpg`

Recommended size: **1080 x 1920** (9:16 portrait). Until a file exists,
that section shows a labeled placeholder so you can preview the layout.

## Editing party details

Everything text-based (date, time, venue name/address, RSVP contact) is
in one file:

```
src/data/eventDetails.js
```

Edit that file and the countdown, venue card, and RSVP section update
automatically — no need to touch component code.

## Project structure

```
src/
  components/
    Section.jsx            full-bleed image wrapper + placeholder fallback
    IntroSection.jsx        "Amari's 7th Birthday" hero
    VenueSection.jsx        venue name/address + "Get Directions" button
    CountdownSection.jsx    live countdown to the party
    RSVPSection.jsx         RSVP button or contact fallback
    ScrollDots.jsx          right-edge nav dots, tracks active section
  hooks/
    useCountdown.js         ticking countdown timer hook
  data/
    eventDetails.js         <- edit party details here
  App.jsx                   composes all sections
  index.css                 Tailwind + theme tokens (colors, fonts)
public/
  images/                   drop your Canva exports here
```

## Notes

- Sections use CSS scroll-snap so each image fills the screen and guests
  swipe/scroll cleanly from one to the next, like a story.
- Colors and fonts are defined once as design tokens in `src/index.css`
  under `@theme` — change them there to re-theme the whole site.
- RSVP: `src/data/eventDetails.js` has an `rsvp.url` field. Leave it
  blank to show a "call/text" fallback, or paste a Google Form (or
  similar) link once you have one.
