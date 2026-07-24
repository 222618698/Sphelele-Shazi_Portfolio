# Sphelele Shazi — Artist Website

A one-page site for Sphelele Shazi (recorded gospel artist, songwriter, worship leader), built as
a "worship programme" — the page reads like a printed order of service, from cover to
benediction.

**Stack:** React + Vite + TypeScript + Tailwind CSS

## Running it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Adding the rest of the photos

Only one photo made it in so far. Drop the remaining images into
`src/assets/images/` using these exact filenames and they'll automatically fill the
placeholder slots in the Gallery section:

- `photo-2.jpg`
- `photo-3.jpg`
- `photo-4.jpg`

If you'd rather use different filenames, update the `import` lines in
`src/components/Gallery.tsx` to match.

## Sections (Order of Service)

| # | isiZulu | Section | File |
|---|---------|---------|------|
| I | Ubuwena | About | `src/components/About.tsx` |
| II | Umculo | Music (Spotify embed) | `src/components/Music.tsx` |
| III | Umcimbi | Upcoming Worship Night | `src/components/UpcomingEvent.tsx` |
| IV | Izithombe | Gallery | `src/components/Gallery.tsx` |
| V | Xhumana | Contact / Booking | `src/components/Contact.tsx` |

## Things to update as they change

- **Next event** — date, venue, ticket price and links live in `UpcomingEvent.tsx`. Swap this out
  once the 28 Aug 2026 Worship Night has passed.
- **Contact number** — appears in `UpcomingEvent.tsx` and `Contact.tsx` as `+27614281286`.
- **Music embed** — the Spotify album ID (`4rjz0CKgjzrGITHiQaD2JV`, *Uhambo noNkulunkulu*) is in
  `Music.tsx`. Swap it for a newer album/single by replacing the ID in the iframe `src`.
- **Videos** — two verified YouTube videos are embedded under "Bukela — Watch" in `Music.tsx`
  (official video for "Uyalalela Aphendule" and a live session). Add more by dropping their video
  ID into the `videos` array at the top of that file.
- **Facebook link** — intentionally left out of the footer. Two Facebook pages turned up
  ("Bhuti Sphelele Shazi" and "SPHELELE SHAZI SA") but the exact URL wasn't confirmed, so add
  whichever is correct into `Contact.tsx`.

## Building for production

```bash
npm run build
```

Outputs static files to `dist/` — deployable as-is to Vercel, Netlify, GitHub Pages, or any static
host.

## Design notes

Palette (ink black, spotlight gold, vestment maroon, parchment) and the "Order of Service"
section numbering are both drawn from his own event poster branding and the literal structure of
a worship programme, rather than a generic music-artist template.
