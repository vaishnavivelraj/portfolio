import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { films, projects, skills, journey, wins, papers } from './data.js';
import mocks from './mocks.js';
import { balls } from './balls.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
history.scrollRestoration = 'manual';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
const io = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, out = t => 1 - (1 - t) ** 3, two = n => String(n).padStart(2, '0');
const small = () => innerWidth <= 800;
let vh = innerHeight, vw = innerWidth;
const setVh = () => { vh = innerHeight; vw = innerWidth; root.style.setProperty('--vh', vh / 100 + 'px'); };
setVh(); if (still) root.classList.add('static');

/* ---------- content ---------- */
$('#reel').innerHTML = films.map(f => `<article class="film"><video muted loop playsinline preload="none" poster="./media/${f.f}.webp" aria-label="Screen recording: ${f.t}"></video><canvas width="320" height="200" aria-hidden="true"></canvas><div class="fc"><p class="mono">${f.kind}</p><h3>${f.t}</h3><p>${f.d}</p></div></article>`).join('');
$('#cores').innerHTML = projects.map((p, i) => `<article class="core"><div><p class="mono">${p.kind}</p><h3>${p.t}</h3><p class="hook">${p.hook}</p><ol class="beats">${['The problem', 'What I built', 'The result'].map((c, j) => `<li><p class="mono">${c}</p><p>${p.beats[j]}</p></li>`).join('')}</ol><div class="dots"><i></i><i></i><i></i></div><p class="mono st">${p.stack}</p><p class="priv">Built at HASH8, so the code is private.</p></div><div class="win"><header><i></i><i></i><i></i><span>${p.url}</span></header>${mocks[i]}</div></article>`).join('');
$('#tabs').innerHTML = projects.map((p, i) => `<button data-i="${i}"><span>0${i + 1}</span> ${p.tab}</button>`).join('');
$('#miles').innerHTML = journey.map(m => `<li><p class="mono">${m.per}</p><h3>${m.t}</h3><b>${m.pl}</b><p>${m.d}</p></li>`).join('');
$('#wins').innerHTML = wins.map(w => `<div class="wn"><strong>${w.n.toFixed(w.dp || 0)}${w.suf || ''}</strong><p>${w.c}</p><p class="mono">${w.s}</p></div>`).join('');
$('#papers').innerHTML = papers.map((p, i) => `<li><span class="mono">${two(i + 1)}</span><b>${p[0]}</b><small class="mono">${p[1]}</small></li>`).join('');
$$('.face').forEach(f => f.append($('#face').content.cloneNode(true)));

/* ---------- lightbox, email, clock, menu ---------- */
const box = $('#box'), bv = $('video', box); let film = 0, lenis;
const openFilm = i => { const f = films[i]; bv.src = `./media/${f.f}.mp4`; $('#bt').textContent = f.t; $('#bl').hidden = !f.url; if (f.url) $('#bl').href = f.url; box.showModal(); lenis?.stop(); bv.play().catch(() => {}); };
box.addEventListener('close', () => { bv.pause(); lenis?.start(); });
box.addEventListener('click', e => { if (e.target === box) box.close(); });
$('#bx').onclick = () => box.close(); $('#fw').onclick = () => openFilm(film);
let dragged = false; $$('.film').forEach((el, i) => el.addEventListener('click', () => { if (!dragged) openFilm(i); }));
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); };
$('#mail').onclick = async () => { const m = 'vaishnavivelraj01@gmail.com'; try { await navigator.clipboard.writeText(m); toast('Email copied'); } catch { toast(m); } };
const clk = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' }), tickClock = () => { $('#clock').textContent = clk.format(new Date()); };
tickClock(); setInterval(tickClock, 1000); $('#cy').textContent = new Date().getFullYear();
const menu = v => { document.body.classList.toggle('open', v); $('.burger').setAttribute('aria-expanded', v); $('.burger').textContent = v ? 'Close' : 'Menu'; };
$('.burger').onclick = () => menu(!document.body.classList.contains('open'));

if (still) staticSite(); else motionSite();

function staticSite() {
  const tone = () => { const hit = $$('#hero,#why .room,#work,#core,#skills,#journey,#recog,#contact').filter(s => s.getBoundingClientRect().top <= 40).pop(); document.body.dataset.tone = hit?.matches('.room,#skills,#journey') ? 'light' : 'dark'; };
  $$('.m').forEach(m => m.classList.add('b2'));
  $$('.film video').forEach((v, i) => { const im = new Image(); im.src = `./media/${films[i].f}.webp`; im.alt = films[i].t; im.loading = 'lazy'; v.replaceWith(im); });
  const pit = $('#pit'); Object.entries(skills).forEach(([k, a]) => a.forEach(t => { const d = document.createElement('div'); d.className = 'ball ' + k; d.innerHTML = '<span></span>'; d.firstChild.textContent = t.replace(/- /g, '­'); pit.append(d); }));
  $$('.scene').forEach(s => s.dataset.c && s.style.setProperty('--c', s.dataset.c));
  addEventListener('scroll', tone, { passive: true }); addEventListener('resize', setVh);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', () => menu(false)));
}

function motionSite() {
  lenis = new Lenis({ lerp: .11 });
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

  /* sections: dome, rise and sink */
  const secs = [...$$('.scene'), $('#contact')], S = {};
  secs.forEach((s, i) => {
    s.style.zIndex = i + 1; if (s.dataset.len) s.style.setProperty('--len', s.dataset.len);
    if (!s.dataset.c) return; s.style.setProperty('--c', s.dataset.c);
    const dark = s.dataset.c < '#2', ns = `<svg class="dome" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100Q50 -100 100 100Z" fill="${s.dataset.c}"/>${dark ? '<path d="M0 100Q50 -100 100 100" fill="none" stroke="#84afe5" stroke-opacity=".5" stroke-width="1.5" vector-effect="non-scaling-stroke"/>' : ''}</svg>`;
    s.insertAdjacentHTML('afterbegin', ns);
    const prev = $('.sink', secs[i - 1]);
    gsap.fromTo(prev, { scale: 1, '--dk': 0 }, { scale: .92, '--dk': .62, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top top', scrub: true, onToggle: t => prev.style.setProperty('--dkv', t.isActive ? 'visible' : 'hidden') } });
  });
  const scene = (id, draw, rise) => {
    const el = $('#' + id), len = +el.dataset.len, o = { p: 0, r: 0 }, go = () => draw(o.p, o.r);
    S[id] = { el, len, o, go };
    gsap.to(o, { p: 1, ease: 'none', onUpdate: go, scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + len * vh, scrub: .5 } });
    if (rise) gsap.to(o, { r: 1, ease: 'none', onUpdate: go, scrollTrigger: { trigger: el, start: 'top bottom', end: 'top top', scrub: .3 } });
    go();
  };
  const live = (id, cb, start = 'top 92%') => ScrollTrigger.create({ trigger: '#' + id, start, end: 'bottom top', onToggle: t => cb(t.isActive) });

  /* 1 hero */
  const tl = gsap.timeline({ delay: .25 });
  tl.from('.mask>span', { yPercent: 110, duration: 1.1, stagger: .13, ease: 'power3.out' }).from('.intro>.mono', { opacity: 0, duration: .8 }, .2)
    .from('.me', { opacity: 0, yPercent: 3, duration: 1.2, ease: 'power2.out' }, 0).from(['.intro .pill', '.quote'], { opacity: 0, y: 22, duration: .9, stagger: .15, ease: 'power2.out' }, .75);
  import('./ring.js').then(({ ring }) => {
    const play = ring($('#ring'), films.map(f => f.f), small()), sync = () => play(scrollY < 1.34 * vh && !document.hidden);
    gsap.from('#ring', { opacity: 0, duration: 1.6 }); sync(); lenis.on('scroll', sync); document.addEventListener('visibilitychange', sync);
  }).catch(() => {}); // no WebGL: the portrait and halo still stand on their own

  /* 2 the door */
  const W = $('#why'), room = $('.room'), panel = $('.panel'), doors = $('.doors'), [ll, lr] = $$('.leaf'), cnt = $$('.count'), lines = $$('.wires line'), back = $('.back'), hint = $('.hint');
  const arch = () => { const m = small(), h = vh * (m ? .52 : .7), w = Math.min(h * .64, vw * .8), t = (vh - h) / 2 + vh * (m ? .015 : .025); return { w, h, t }; };
  const wires = () => { const a = arch(), x0 = (vw - a.w) / 2, x1 = x0 + a.w; cnt.forEach((c, i) => { const x = c.offsetLeft, y = c.offsetTop, w = c.offsetWidth, h = c.offsetHeight, lft = i % 2 === 0, top = i < 2; const q = small()
    ? [lft ? x + 12 : x + w - 12, top ? y + h + 8 : y - 8, lft ? x0 + 26 : x1 - 26, top ? a.t + a.h * .16 : a.t + a.h]
    : [lft ? x + w + 12 : x - 12, y + h * .42, lft ? x0 : x1, top ? Math.max(y + h * .42, a.t + a.w * .5) : y + h * .42];
    ['x1', 'y1', 'x2', 'y2'].forEach((k, j) => lines[i].setAttribute(k, q[j])); }); };
  wires(); document.fonts?.ready.then(wires);
  scene('why', p => {
    const a = arch(), shrink = io(seg(p, .02, .13)), c = seg(p, .12, .25), open = io(seg(p, .32, .45)) * (1 - io(seg(p, .86, .93))), grow = io(seg(p, .43, .55)) * (1 - io(seg(p, .78, .87))), fade = seg(p, .94, .995);
    const inset = k => `inset(${lerp(0, a.t, k)}px ${lerp(0, (vw - a.w) / 2, k)}px ${lerp(0, vh - a.t - a.h, k)}px round ${lerp(0, a.w / 2, k)}px ${lerp(0, a.w / 2, k)}px 0 0)`;
    panel.style.visibility = shrink < 1 ? 'visible' : 'hidden'; panel.style.clipPath = inset(shrink); panel.lastElementChild.style.opacity = 1 - seg(shrink, .5, 1);
    const dv = p > .12 && grow < .98; doors.style.visibility = dv ? 'visible' : 'hidden';
    if (dv) {
      doors.style.cssText += `;left:${(vw - a.w) / 2}px;top:${a.t}px;--aw:${a.w}px;width:${a.w}px;height:${a.h}px;transform:scale(${lerp(1, vw / a.w, grow)},${lerp(1, vh / a.h, grow)});opacity:${(1 - seg(grow, .2, .8)) * (1 - fade)}`;
      ll.style.borderRadius = `${a.w / 2}px 0 0 0`; lr.style.borderRadius = `0 ${a.w / 2}px 0 0`;
      ll.style.transform = `rotateY(${-open * 108}deg)`; lr.style.transform = `rotateY(${open * 108}deg)`; doors.style.setProperty('--s', open * .6);
      $$('.face', doors).forEach(f => { f.style.opacity = seg(p, .12, .18) * (1 - seg(open, .55, .8)); });
    }
    const rv = open > .001; room.style.visibility = rv ? 'visible' : 'hidden';
    if (rv) { room.style.clipPath = inset(1 - grow); room.firstElementChild.style.transform = `scale(${lerp(small() ? .6 : .5, 1, grow)})`; }
    const cv = seg(p, .12, .18) * (1 - seg(p, .42, .48)); back.style.opacity = 1 - fade;
    cnt.forEach((e, i) => { const k = out(seg(c, i * .12, .6 + i * .12)), b = e.firstElementChild; e.style.opacity = cv; e.style.transform = `translateY(${(1 - seg(c, 0, .4)) * 18}px)`; b.textContent = Math.round(b.dataset.n * k) + (b.dataset.s || ''); lines[i].style.strokeDashoffset = 1 - k; lines[i].style.opacity = cv * .7; });
    hint.style.opacity = seg(p, .2, .25) * (1 - seg(p, .31, .34));
    W.dataset.tone = shrink * a.t < 26 || (1 - grow) * a.t < 26 ? 'light' : 'dark';
  });

  /* 3 the studio */
  const fs = $$('.film'); let shown = -1, workCur = 0;
  const label = i => { if (i === shown) return; shown = film = i; const f = films[i]; $('#fi').textContent = two(i + 1); gsap.killTweensOf('.cap>div'); gsap.fromTo('.cap>div', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5 }); $('#fk').textContent = f.kind; $('#ft').textContent = f.t; $('#fd').textContent = f.d; };
  let workOn = false, goal = -1, goalT; const pull = { v: 0 }, last = films.length - 1;
  scene('work', (p, r) => {
    const u = clamp(p / .97) * (films.length - .55) - .0, i = Math.min(films.length - 1, Math.floor(u)), base = Math.min(last, i + io(seg(u - i, .42, 1))), cur = clamp(base + pull.v, -.25, last + .25);
    workCur = base; $('#fp').disabled = Math.round(cur) <= 0; $('#fx').disabled = Math.round(cur) >= last;
    label(clamp(Math.round(cur), 0, last));
    fs.forEach((e, j) => {
      const d = j - cur, a = Math.abs(d), v = a < 1.25; e.style.visibility = v ? 'visible' : 'hidden'; e.style.pointerEvents = a < .3 ? 'auto' : 'none'; e.style.cursor = 'pointer';
      const vid = e.firstElementChild, play = v && a < .95 && workOn;
      if (v && workOn && !vid.src) vid.src = `./media/${films[j].f}${small() ? '-sm' : ''}.mp4`;
      if (play !== !!e._on) { e._on = play; play ? vid.play().catch(() => {}) : vid.pause(); }
      if (v) e.style.transform = `translate(-50%,-50%) translate3d(${d * 108}%,${(1 - out(r)) * 34 * (j === 0)}vh,${-a * 320}px) rotateY(${clamp(d, -1.2, 1.2) * 58}deg)`;
    });
  }, true);
  gsap.ticker.add(() => { if (!workOn || gsap.ticker.frame % 2) return; fs.forEach(e => { if (!e._on) return; const v = e.children[0]; if (v.readyState > 1) e.children[1].getContext('2d').drawImage(v, 0, 0, 320, 200); }); });
  fs.forEach((e, i) => { const im = new Image(); im.onload = () => e.children[1].getContext('2d').drawImage(im, 0, 0, 320, 200); live('work', v => { if (v && !im.src) im.src = `./media/${films[i].f}.webp`; }, 'top 180%'); });
  live('work', v => { workOn = v; S.work.go(); });

  // swipe, drag, sideways trackpad, arrow keys and buttons: right to left is the next film
  const step = n => {
    const t = clamp((goal < 0 ? Math.round(workCur) : goal) + n, 0, last); goal = t; clearTimeout(goalT); goalT = setTimeout(() => { goal = -1; }, 1100);
    gsap.to(pull, { v: 0, duration: .9, ease: 'power2.out', overwrite: true, onUpdate: S.work.go });
    lenis.scrollTo(Math.round(topOf(S.work.el) + (t + .2) / (films.length - .55) * .97 * S.work.len * vh), { duration: .9, force: true });
  };
  const deck = $('#work .sink'); let d0 = null;
  deck.addEventListener('pointerdown', e => { dragged = false; if (e.button || e.target.closest('button')) return; d0 = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; });
  deck.addEventListener('pointermove', e => {
    if (!d0 || e.pointerId !== d0.id) return; const dx = e.clientX - d0.x;
    if (!dragged) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d0.y)) return; dragged = true; deck.setPointerCapture(e.pointerId); deck.classList.add('drag'); gsap.killTweensOf(pull); }
    pull.v = clamp(-dx / (fs[0].offsetWidth * 1.08), -1, 1); S.work.go();
  });
  const drop = e => {
    if (!d0 || e.pointerId !== d0.id) return; const dx = e.clientX - d0.x, fast = Math.abs(dx) / (performance.now() - d0.t) > .45; d0 = null; deck.classList.remove('drag'); if (!dragged) return;
    const n = e.type === 'pointerup' && (Math.abs(dx) > fs[0].offsetWidth * .18 || (fast && Math.abs(dx) > 24)) ? (dx < 0 ? 1 : -1) : 0;
    setTimeout(step, e.pointerType === 'touch' ? 40 : 0, n); // Lenis stops any running scroll on touchend, so start after it
  };
  deck.addEventListener('pointerup', drop); deck.addEventListener('pointercancel', drop);
  let wx = 0, wt = 0, wl = 0;
  deck.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); e.stopPropagation();
    const n = performance.now(); if (n - wl > 160) wx = 0; wl = n; if (n < wt) return; wx += e.deltaX; if (Math.abs(wx) > 50) { step(Math.sign(wx)); wx = 0; wt = n + 750; }
  }, { passive: false });
  $('#fp').onclick = () => step(-1); $('#fx').onclick = () => step(1);
  addEventListener('keydown', e => { if (box.open || !/^Arrow(Left|Right)$/.test(e.key) || Math.abs(S.work.el.getBoundingClientRect().top + S.work.len * vh / 2) > S.work.len * vh / 2 + 40) return; e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); });

  /* 4 core projects */
  const cs = $$('.core').map(e => ({ e, beats: $$('.beats li', e), dots: $$('.dots i', e), at: $$('[data-at]', e).map(x => [x, +x.dataset.at, +(x.dataset.to || 99)]), m: $('.m', e), win: $('.win', e), txt: e.firstElementChild })), tabs = $$('#tabs button');
  scene('core', p => {
    const q = clamp(p / .96) * 3, on = Math.min(2, Math.floor(q + .02)); $('#ci').textContent = two(on + 1);
    cs.forEach((c, i) => {
      const t = q - i, enter = i ? out(seg(t, -.02, .16)) : 1, exit = i < 2 ? seg(t, .88, 1) : 0, o = enter * (1 - seg(exit, 0, .6));
      c.e.style.visibility = o > .01 ? 'visible' : 'hidden'; if (o <= .01) return;
      c.e.style.opacity = o; c.txt.style.transform = `translateY(${(1 - enter) * 70 - exit * 90}px)`; c.win.style.transform = `translateY(${(1 - enter) * 120 - exit * 120}px) rotateX(${(1 - enter) * 16}deg) rotateY(${(1 - enter) * -14}deg)`;
      const m = seg(t, i ? .06 : 0, .88) * 3, b = Math.min(2, Math.floor(m));
      c.beats.forEach((x, j) => x.classList.toggle('on', j === b)); c.dots.forEach((x, j) => x.classList.toggle('on', j <= b));
      c.m.classList.toggle('b1', b === 1); c.m.classList.toggle('b2', b === 2); c.at.forEach(([x, a, z]) => x.classList.toggle('on', m >= a && m < z));
    });
    tabs.forEach((x, i) => x.classList.toggle('on', i === on));
  });
  tabs.forEach((x, i) => { x.onclick = () => jump('core', (i + (i ? .2 : .02)) / 3 * .96); });

  /* 5 skills */
  const run = balls($('#pit'), skills); live('skills', run, 'top 45%');

  /* 6 journey */
  const A0 = 2018, A1 = 2027, ang = y => -150 + (y - A0) / (A1 - A0) * 300, pt = (a, r) => { const k = (a - 90) * Math.PI / 180; return [r * Math.cos(k), r * Math.sin(k)].map(n => n.toFixed(1)); };
  let svg = ''; const R = 212, [sx, sy] = pt(-150, R), [ex, ey] = pt(150, R), d = `M${sx} ${sy}A${R} ${R} 0 1 1 ${ex} ${ey}`;
  for (let y = A0; y <= A1; y += .25) { const a = ang(y), yr = y % 1 === 0, [x1, y1] = pt(a, yr ? 180 : 190), [x2, y2] = pt(a, 200); svg += `<line class="${yr ? 'ty' : 'tk'}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; if (yr && y < A1) { const [tx, ty] = pt(a, 240); svg += `<text x="${tx}" y="${ty}">${y}</text>`; } }
  $('#dial').innerHTML = `<path class="tr" d="${d}"/><path class="pr" d="${d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>${svg}<g id="hand"><line class="hd" x1="0" y1="-128" x2="0" y2="-206"/></g>`;
  const ms = $$('.miles li'), pr = $('.pr'), hand = $('#hand'); let mi = -1;
  scene('journey', (p, r) => {
    const u = clamp(p / .97) * (journey.length - .4), i = Math.min(journey.length - 1, Math.floor(u)), f = i < journey.length - 1 ? io(seg(u - i, .5, 1)) : 0;
    const y = lerp(lerp(A0, journey[0].at, out(r)), journey[0].at, seg(p, 0, .02)), at = i || f ? lerp(journey[i].at, journey[i + 1]?.at ?? 0, f) : y, a = ang(i === journey.length - 1 ? journey[i].at : at);
    hand.setAttribute('transform', `rotate(${a})`); pr.setAttribute('stroke-dashoffset', 1 - (a + 150) / 300);
    const n = i + (f > .5); if (n !== mi) { mi = n; ms.forEach((m, j) => m.classList.toggle('on', j === n)); const yr = $('#yr'); if (yr.textContent !== journey[n].y) { yr.textContent = journey[n].y; gsap.fromTo(yr, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4 }); } }
  }, true);

  /* 7 recognition */
  const wn = $$('.wn'), reg = $$('.reg li');
  scene('recog', (p, r) => {
    const q = clamp(p / .97) * wins.length, on = Math.min(wins.length - 1, Math.floor(q)); $('#wi').textContent = two(on + 1); $('.prog i').style.transform = `scaleX(${clamp(q / wins.length)})`;
    wn.forEach((e, i) => { const t = q - i, en = i ? out(seg(t, 0, .25)) : out(seg(r, .6, 1)), exi = i < wins.length - 1 ? seg(t, .88, 1) : 0, v = t >= (i ? 0 : -1) && exi < 1; e.style.visibility = v ? 'visible' : 'hidden'; if (!v) return; const w = wins[i], k = i ? out(seg(t, 0, .5)) : out(seg(r, .7, 1)); e.style.opacity = en * (1 - exi); e.style.transform = `translateY(${(1 - en) * 60 - exi * 40}%)`; e.firstElementChild.textContent = (w.n * k).toFixed(w.dp || 0) + (w.suf || ''); });
    const z = seg(p, .04, .86) * reg.length, n = Math.min(reg.length, Math.ceil(z - .02)); $('#pi').textContent = n;
    reg.forEach((e, i) => { const k = out(seg(z, i, i + .55)); e.style.visibility = k > 0 ? 'visible' : 'hidden'; e.style.setProperty('--l', k); e.style.opacity = k; e.classList.toggle('new', i === n - 1); });
  }, true);

  /* bar colour follows whatever is under it */
  const light = { skills: 1, journey: 1 }, tone = () => { const top = secs.filter(s => s.getBoundingClientRect().top <= 34 + (s.dataset.c ? .15 * vh : 0)).pop() || secs[0]; document.body.dataset.tone = top.id === 'why' ? W.dataset.tone : light[top.id] ? 'light' : 'dark'; };
  gsap.ticker.add(() => { if (gsap.ticker.frame % 6 === 0) tone(); });

  /* jumps land inside the pinned story */
  const topOf = el => secs.slice(0, secs.indexOf(el)).reduce((y, s) => y + s.offsetHeight - vh, 0);
  const jump = (id, p = 0) => { const t = id === 'about' ? topOf(W) + .66 * S.why.len * vh : topOf($('#' + id)) + p * (S[id]?.len || 0) * vh; lenis.scrollTo(Math.round(t) + 1, { duration: 1.8, force: true }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); menu(false); const id = a.hash.slice(1); id === 'hero' ? lenis.scrollTo(0, { duration: 2.2 }) : jump(id, { work: .01, core: .02, skills: .35, journey: .01, recog: .05 }[id] || 0); }));
  if (import.meta.env.DEV || location.hash === '#qa') window.__qa = { topOf: id => topOf($('#' + id)), vh: () => vh, S, lenis };

  addEventListener('resize', () => { if (innerWidth === vw && Math.abs(innerHeight - vh) < 130) return; setVh(); wires(); ScrollTrigger.refresh(); Object.values(S).forEach(s => s.go()); });
}
