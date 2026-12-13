# Vaishnavi V · Portfolio

**Live:** https://vaishnavi-velraj.vercel.app

Vite, GSAP ScrollTrigger, Lenis and Three.js (hero ring only). Needs Node 18 or newer.

    npm install
    npm run dev       # local preview
    npm run build     # output in dist/, host it anywhere

- Text, projects, skills and milestones: `src/data.js`. Hero, about and contact text: `index.html`.
- Videos: `public/media/` (`name.mp4`, `name-sm.mp4` for phones and the ring, `name.webp` poster).
- Portrait: replace `public/portrait.webp` and `public/portrait-sm.webp` (transparent background).
- `public/Vaishnavi_V_Resume.pdf` is the résumé linked from the site. Replace it to update the download.
- The public address is set in `.env` (`VITE_SITE_URL`). Change it if the domain changes.
