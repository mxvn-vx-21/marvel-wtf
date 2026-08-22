# MARVEL.WTF — Coming Soon Page

> **BECOME THE CHARACTER.**  
> A superhero-themed personal identity platform. Coming soon.

---

## Stack

- **React + Vite** — fast, lightweight
- **Pure CSS animations** — no animation libraries needed
- **SVG character** — original, no copyrighted IP
- **Vanilla canvas** — particle system

---

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Build for production

```bash
npm run build
```

Output lands in `dist/`. Deploy to Vercel, Netlify, Cloudflare Pages, or your own server.

---

## Configuration

All key config is in one place per component:

### Launch date
**`src/components/Countdown.jsx`** — top of file:
```js
const LAUNCH_DATE = "2026-12-25T00:00:00";
```

### Waitlist endpoint
**`src/components/Waitlist.jsx`** — top of file:
```js
const WAITLIST_ENDPOINT = null; // e.g. "https://api.marvel.wtf/waitlist"
```
Set this to your backend endpoint (expects `POST` with `{ email: string }` JSON body).  
While `null`, the form simulates a success state — no emails are stored.

### Social links
**`src/components/Footer.jsx`** — top of file:
```js
const SOCIAL_LINKS = {
  discord:   "https://discord.gg/marvelwtf",
  x:         "https://x.com/marvelwtf",
  instagram: "https://instagram.com/marvelwtf",
};
```

### Brand text / meta
- SEO tags: **`index.html`**
- OG image: replace `/public/og-image.jpg`
- Favicon: replace `/public/favicon.svg`

---

## File structure

```
src/
├── components/
│   ├── ComicBackground.jsx / .css   # Animated bg — halftone, grid, particles, energy lines
│   ├── Cursor.jsx / .css            # Custom cursor glow (desktop only)
│   ├── Hero.jsx / .css              # Main hero section + SVG character
│   ├── Countdown.jsx / .css         # Live countdown timer
│   ├── Features.jsx / .css          # Teaser grid — coming features
│   ├── Waitlist.jsx / .css          # Email signup + success state
│   └── Footer.jsx / .css            # Minimal footer + socials
├── styles/
│   └── globals.css                  # Design tokens + reset
├── App.jsx / App.css
└── main.jsx
```

---

## Deploying to marvel.wtf

1. Run `npm run build`
2. Upload `dist/` to your host
3. Point the `marvel.wtf` domain to your server
4. Done

### Vercel (recommended)
```bash
npx vercel --prod
```

---

## Adding a real waitlist backend

The form POSTs `{ email }` to `WAITLIST_ENDPOINT`. Any of these work:

- **Resend** — `https://api.resend.com/audiences/{id}/contacts`
- **Mailchimp** — their subscribe API
- **Your own API** — any endpoint that accepts the JSON body

---

*© 2026 MARVEL.WTF*
