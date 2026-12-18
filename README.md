# Shubham Chouhan – MERN Portfolio

React + Vite + Tailwind (client) and Express + MongoDB + Nodemailer (server).

## Run locally
```bash
# terminal 1
cd server && cp .env.example .env && npm install && npm run dev
# terminal 2
cd client && npm install && npm run dev
```
Open http://localhost:5173

## Things to update
- `client/src/data.js` → set `live` and `github` for each project, and `image` (e.g. `/spendofy.webp`, placed in `client/public`) for real screenshots.
- `server/.env` → add `SMTP_PASS` (Gmail App Password) and/or `MONGO_URI` so the contact form works.
- Replace `client/public/Shubham_Chouhan_Resume.pdf` when you update your resume.

## Deploy
Client: Vercel/Netlify (`npm run build`, set `VITE_API_URL` to your API URL). Server: Render/Railway (set env vars, `CLIENT_URL` = your site URL).

## 3D + animation layer (added)
- `three` and `gsap` are new dependencies: run `npm install` inside `client` once.
- `client/src/components/Scene3D.jsx` – fixed WebGL background (crystal + rings + star dust). Follows the cursor, and GSAP ScrollTrigger moves it between sections. Tweak colours at the top of the file, and the scroll path in the `tl.to(st, ...)` chain.
- `client/src/components/HoverEffects.jsx` – tilt, glare and magnetic hover. Add `data-tilt` to any card, or `data-magnetic` to any button or link. `.btn` is magnetic automatically.
- `client/src/components/Section.jsx` – GSAP scroll reveal for headings and cards.
- `client/src/lib/gsap.js` – registers ScrollTrigger once.
- Everything switches itself off for `prefers-reduced-motion`, hover effects also switch off on touch screens.
