# CopierPro Systems — React + Vite Website

A premium, responsive business website for a photocopier machine sales & service
company, built with **React 18** and **Vite** (no UI framework — hand-rolled CSS
using CSS variables, Flexbox and Grid).

## Design concept

The visual identity is built around a **"service nameplate"** motif — cards for
services, products, stats and the contact form are styled like equipment tags /
spec plates (clipped corner, monospace micro-labels such as `SVC-01`, `PROD-04`,
`STATUS: OPERATIONAL`), grounding the UI in the subject matter (machines,
diagnostics, service tickets) instead of generic SaaS-card styling.

- **Colors:** Primary Blue `#0056D2`, Dark Navy `#111827`, Accent Orange `#FF6B00`,
  white / light-gray backgrounds.
- **Type:** Space Grotesk (display), Inter (body), IBM Plex Mono (data / labels / stats).
- **Icons:** Font Awesome 6 (loaded via CDN in `index.html`).

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
├── index.html                 # HTML shell, fonts, Font Awesome CDN
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Page composition, dark mode + preloader state
│   ├── App.css                 # Preloader + scroll-to-top styles
│   ├── index.css               # Design tokens (colors, type, spacing) & globals
│   ├── hooks/
│   │   └── useReveal.js        # IntersectionObserver "fade-in on scroll" hook
│   └── components/
│       ├── Navbar.jsx / .css       # Sticky nav, hamburger menu, dark mode toggle, scroll progress bar
│       ├── Hero.jsx / .css         # Full-screen hero, typing animation, parallax, floating icons
│       ├── About.jsx / .css        # Company story + highlights
│       ├── Services.jsx / .css     # 8 service nameplate cards
│       ├── WhyChooseUs.jsx / .css  # 10 animated feature cards
│       ├── Stats.jsx / .css        # Animated counters (requestAnimationFrame)
│       ├── Products.jsx / .css     # 14 product cards
│       ├── Industries.jsx / .css   # 10 industries served
│       ├── Testimonials.jsx / .css # Auto-playing review slider (5 reviews)
│       ├── FAQ.jsx / .css          # Accordion FAQ
│       ├── Contact.jsx / .css      # Contact form, map placeholder, hours, WhatsApp/Call/Email
│       ├── Footer.jsx / .css       # Quick links, services, contact details, socials
│       └── ScrollTop.jsx           # Scroll-to-top button with ripple effect
```

## Features implemented

- Sticky navigation with scroll-aware background + mobile hamburger menu
- Scroll progress bar
- Scroll-to-top button with ripple click effect
- Dark mode toggle (persisted to `localStorage`)
- Typing text animation in the hero
- Animated counters (stats section) triggered by IntersectionObserver
- Fade-in-on-scroll for every section (`useReveal` hook)
- Hover effects, gradient buttons, rounded "nameplate" cards with soft shadows
- Parallax hero orb driven by `requestAnimationFrame`
- Auto-playing testimonial slider with manual arrows + dots
- Accordion-style FAQ
- Contact form with client-side validation + WhatsApp / Call / Email quick actions
- Fully responsive: desktop, tablet and mobile breakpoints
- Respects `prefers-reduced-motion`
- Semantic HTML5 landmarks (`header`, `main`, `section`, `footer`) for SEO/accessibility

## Customizing content

- **Company details, phone/email/address/hours:** edit `Contact.jsx` and `Footer.jsx`.
- **Colors/fonts:** edit the CSS variables at the top of `src/index.css`.
- **Google Map:** replace the `.map-placeholder` block in `Contact.jsx` with an
  `<iframe>` embed of your business location.
- **Contact form backend:** `handleSubmit` in `Contact.jsx` is currently a
  client-side stub — connect it to your email service (e.g. Formspree, EmailJS,
  or your own API endpoint).

## Deploying

`npm run build` outputs a static `dist/` folder that can be deployed to any
static host (Netlify, Vercel, GitHub Pages, S3, etc.).
