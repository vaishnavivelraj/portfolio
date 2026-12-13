# Vaishnavi V · Portfolio

Vite, GSAP ScrollTrigger, Lenis and Three.js (hero ring only). Needs Node 18 or newer.

    npm install
    npm run dev       # local preview
    npm run build     # output in dist/, host it anywhere

- Text, projects, skills and milestones: `src/data.js`. Hero, about and contact text: `index.html`.
- Videos: `public/media/` (`name.mp4`, `name-sm.mp4` for phones and the ring, `name.webp` poster).
- Portrait: replace `public/portrait.webp` and `public/portrait-sm.webp` (transparent background).
- `public/Vaishnavi_V_Resume.pdf` is the web version of the résumé (email and links only).
- After deploying, put the site address in `.env` (`VITE_SITE_URL`) and rebuild, so link previews find the image.
