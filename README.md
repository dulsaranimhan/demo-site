# Thambarawila

Landing page for the **Thambarawila** Sri Lankan music show, built with Next.js (App Router) and TypeScript.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Edit the show date in `components/Countdown.tsx` and the venue/contact details in `app/page.tsx`.

## Customising

- **Date / venue / contacts:** `components/Countdown.tsx`, `app/page.tsx`
- **Ticket tiers & prices:** `components/Tickets.tsx`
- **Run of show:** `components/Schedule.tsx`
- **Gallery photos:** put images in `public/gallery/` and replace the illustrated tiles in `components/Gallery.tsx` with `<Image>` (from `next/image`).
- **Story chapters:** `components/Story.tsx`
- **Fonts:** Raleway, Montserrat and Noto Serif Sinhala via `next/font/google` (`app/layout.tsx`).
