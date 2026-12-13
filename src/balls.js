// Small physics solver: gravity, walls and floor, circle collisions (6 iterations), fixed 60 Hz steps.
export function balls(pit, skills) {
  const list = Object.entries(skills).flatMap(([k, a]) => a.map(t => ({ k, t })));
  for (let i = list.length - 1, s = 7; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
  let W, H, on = false, acc = 0, last = 0, dropped = false, grab = null;
  const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
  list.forEach(b => {
    b.el = document.createElement('div'); b.el.className = 'ball ' + b.k;
    b.el.innerHTML = '<span></span>'; b.el.firstChild.textContent = b.t.replace(/- /g, '­'); b.el.style.transform = 'translate(0,-400px)'; pit.append(b.el);
    b.el.addEventListener('pointerdown', e => { grab = b; mouse.gx = e.clientX; at(e); mouse.vx = mouse.vy = 0; b.el.setPointerCapture(e.pointerId); });
    const up = () => { if (grab === b) { grab = null; mouse.x = -999; } };
    b.el.addEventListener('pointerup', up); b.el.addEventListener('pointercancel', up);
  });
  const at = e => { const r = pit.getBoundingClientRect(), k = r.width / W || 1, x = (e.clientX - r.left) / k, y = (e.clientY - r.top) / k; mouse.vx = x - mouse.x; mouse.vy = y - mouse.y; if (Math.abs(mouse.vx) > 300) mouse.vx = mouse.vy = 0; mouse.x = x; mouse.y = y; mouse.t = performance.now(); };
  pit.addEventListener('pointermove', e => { if (grab || e.pointerType === 'mouse') at(e); });
  pit.addEventListener('pointerleave', () => { if (!grab) mouse.x = -999; });
  const size = () => {
    W = pit.clientWidth; H = pit.clientHeight; if (!W) return;
    const base = Math.sqrt(W * H * .5 / (list.length * Math.PI));
    list.forEach(b => { const n = Math.max(...b.t.split(/ /).map(x => x.length)); b.r = base * (n > 8 ? 1.13 : n > 5 ? 1.02 : .86); b.el.style.width = b.el.style.height = b.r * 2 + 'px'; b.el.style.fontSize = Math.min(19, b.r * 1.66 / Math.max(4.6, n * .56)) + 'px'; });
  };
  const drop = () => { list.forEach((b, i) => { b.x = b.r + ((i * 0.618) % 1) * (W - 2 * b.r); b.y = -b.r - (i / list.length) * H * 1.5; b.vx = ((i * 7) % 5 - 2) * .6; b.vy = 0; }); dropped = true; };
  const step = () => {
    if (performance.now() - (mouse.t || 0) > 60) { mouse.vx *= .5; mouse.vy *= .5; }
    for (const b of list) {
      if (b === grab) { b.vx = mouse.x - b.x; b.vy = mouse.y - b.y; const s = Math.hypot(b.vx, b.vy), m = 45; if (s > m) { b.vx *= m / s; b.vy *= m / s; } b.x += b.vx; b.y += b.vy; continue; }
      b.vy += .55; b.vx *= .994; b.x += b.vx; b.y += b.vy;
      if (!grab && mouse.x > -900) { const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy) || 1, R = b.r + 26; if (d < R) { const p = (R - d) * .22; b.vx += dx / d * p + mouse.vx * .12; b.vy += dy / d * p + mouse.vy * .12; } }
    }
    for (let k = 0; k < 6; k++) {
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j], dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r; if (Math.abs(dx) > m || Math.abs(dy) > m) continue;
        const d = Math.hypot(dx, dy) || .01; if (d >= m) continue;
        const nx = dx / d, ny = dy / d, o = m - d, wa = a === grab ? 0 : b === grab ? 1 : .5, wb = 1 - wa;
        a.x -= nx * o * wa; a.y -= ny * o * wa; b.x += nx * o * wb; b.y += ny * o * wb;
        const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (v < 0) { const q = v * (v < -2 ? 1.3 : 1); a.vx += nx * q * wa; a.vy += ny * q * wa; b.vx -= nx * q * wb; b.vy -= ny * q * wb; }
      }
      for (const b of list) {
        if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -.4; } if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx *= -.4; }
        if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy = b.vy > 2 ? b.vy * -.35 : 0; b.vx *= .985; }
      }
    }
  };
  const draw = () => list.forEach(b => { b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0)`; });
  const tick = t => { if (!on) return; requestAnimationFrame(tick); acc += Math.min(100, t - last); last = t; while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; } draw(); };
  size(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth === rw && W) return; rw = innerWidth; size(); if (dropped) drop(); });
  return v => { if (v === on) return; on = v; if (on) { size(); if (!dropped) drop(); acc = 0; last = performance.now(); requestAnimationFrame(tick); } };
}
