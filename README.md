# HeyZup info site

Public website for HeyZup, a phone-number messaging app. It describes the product in plain language: one-to-one and group chats, photos, voice notes, voice and video calls, and a status that lasts 24 hours. The privacy notice explains how the phone number, messages, and profile are used.

This repo is the marketing site only. It does not contain the mobile app, accounts, or an API. Signup described on the page happens in the app (mobile number plus a one-time SMS code).

The site is also the public page used when registering HeyZup as an SMS sender.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: hero, feature grid, signup steps, calls and status |
| `/privacy` | Short privacy notice |

The header links to Features, Signup, Calls, and Privacy. Contact opens `mailto:` to the address in `lib/site.ts`.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- Tailwind CSS 4, wired through `@tailwindcss/turbopack`
- TypeScript, with the `@/*` path alias pointing at the project root
- Google fonts: Outfit (body) and Fraunces (headings)

There is no database, auth, or server actions. Pages are static React components.

## Run it

Node.js and npm are required.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (run `build` first) |
| `npm run lint` | ESLint (`eslint-config-next`) |

## Project layout

```
app/
  layout.tsx        Root layout: fonts, metadata, header, footer
  page.tsx          Homepage copy and sections
  privacy/page.tsx  Privacy notice
  globals.css       Tailwind, brand colors, motion
components/
  chrome.tsx        Logo mark, header, footer
  phone.tsx         Decorative chat mockup in the hero
lib/
  site.ts           Product name, contact email, meta description
public/
  icon.svg          Favicon mark
```

## Change the site

**Brand colors.** Edit the two variables at the top of `app/globals.css`:

- `--brand-primary` — buttons, headings, phone chrome (default `#0c6b58`)
- `--brand-secondary` — highlights and small marks (default `#e8a317`)

Background, ink, paper, and borders are mixed from those two, so the rest of the palette follows.

**Contact and meta description.** Edit `lib/site.ts`. `email` is used by the header Contact button, the footer, and the privacy page. `description` is the default page description in `app/layout.tsx`.

**Homepage copy.** Feature cards and signup steps are the `features` and `steps` arrays at the top of `app/page.tsx`. Section anchors are `#features`, `#start`, and `#calls`. Header links in `components/chrome.tsx` point at those ids.

**Privacy copy.** Edit `app/privacy/page.tsx`. It is written for people using the product, not as legal advice.

**Phone mockup.** Sample threads in the hero live in `components/phone.tsx`. They are illustration only.

Motion (reveal, floating phone, chat bubbles) is in `app/globals.css`. Animations are turned off when the visitor prefers reduced motion.
