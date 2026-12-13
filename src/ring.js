import { WebGLRenderer, Scene, PerspectiveCamera, CylinderGeometry, MeshBasicMaterial, Mesh, VideoTexture, Group, BackSide, SRGBColorSpace } from 'three';

// Eight video screens on a horizontal cylinder, seen from inside.
export function ring(canvas, files, small) {
  const r = new WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  const scene = new Scene(), cam = new PerspectiveCamera(46, 1, .1, 60), g = new Group();
  scene.add(g);
  const R = 10, arc = Math.PI * 2 / 8 * .9, H = R * arc / 1.6, vids = [];
  const pool = small ? files.slice(0, 4) : files; // phones decode four clips and show each twice
  const tex = pool.map(f => {
    const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src: `./media/${f}-sm.mp4` });
    v.defaultPlaybackRate = v.playbackRate = 1.35; vids.push(v);
    const t = new VideoTexture(v); t.colorSpace = SRGBColorSpace; t.repeat.x = -1; t.offset.x = 1; return t;
  });
  for (let i = 0; i < 8; i++) {
    const m = new Mesh(new CylinderGeometry(R, R, H, 28, 1, true, -arc / 2, arc), new MeshBasicMaterial({ map: tex[i % tex.length], side: BackSide, color: 0xf2f5fa }));
    m.rotation.y = i * Math.PI / 4; g.add(m);
  }
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 62 : 46; cam.position.set(0, w < h ? -.6 : -.9, w < h ? 2.5 : 4.2); cam.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);
  let on = false, last = 0;
  const tick = t => { if (!on) return; requestAnimationFrame(tick); const d = Math.min(50, t - last); last = t; g.rotation.y += d * .00007; r.render(scene, cam); };
  return on_ => {
    if (on_ === on) return; on = on_;
    vids.forEach(v => on ? v.play().catch(() => {}) : v.pause());
    if (on) { last = performance.now(); requestAnimationFrame(tick); }
  };
}
