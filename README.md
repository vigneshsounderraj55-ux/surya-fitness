# Surya.Fit – Fitness Coaching Website (React + Vite)

## Structure
```
surya.fit/
├─ index.html            SEO metadata, root div
├─ package.json, vite.config.js
├─ public/               put images/videos here (e.g. /images/hero.jpg)
├─ src/
│  ├─ main.jsx, App.jsx  page sections in order
│  ├─ data.js            ALL content + CONFIG (WhatsApp and form endpoint)
│  ├─ styles.css         theme (ivory / white / sage) and responsive CSS
│  ├─ hooks/useAnimations.js   GSAP ScrollTrigger reveals, parallax, counters
│  └─ components/        Nav, Compare (before/after), FlipCard, Carousel, Testimonials, Contact, Placeholder, Icon
└─ static-version/index.html   single-file fallback (open directly in a browser)
```

## Run locally (Node 18+)
```
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```

## Edit before going live
- `src/data.js` → `CONFIG`: WA_NUMBER and FORM_ENDPOINT (backend needed; until set, the form validates and directs visitors to WhatsApp)
- Replace `Placeholder` components with real `<img>`/`<video>` (use `loading="lazy"`, compressed files in `public/`)
- Replace sample testimonials, stats, trainer bio, map placeholder

## Deploy
- Netlify: build command `npm run build`, publish directory `dist` (or drag `dist` to app.netlify.com/drop)
- Vercel: `npx vercel` (auto-detects Vite)
- GitHub Pages: build, then publish `dist`
