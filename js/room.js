// Virtual gallery: the five quilts on the walls of a white room. Loaded only when the page is opened.
import { retry, loaded } from './images.js';
import * as THREE from './vendor/three.module.min.js';

const CELL = 1, GAP = 0.09, EDGE = 0.24, PX = innerWidth > 800 ? 420 : 300;
const ROOM = { w: 19, d: 15, h: 7 }, EYE = 3;
// Where each quilt hangs: wall, and distance along it from the wall's center.
const PLACE = { 1: ['left', 2.9], 2: ['left', -5], 3: ['back', -4], 4: ['back', 4], 5: ['right', 0] };
const WALLS = { back: { yaw: 0, x: 0, z: -ROOM.d / 2 }, left: { yaw: Math.PI / 2, x: -ROOM.w / 2, z: 0 }, right: { yaw: -Math.PI / 2, x: ROOM.w / 2, z: 0 }, front: { yaw: Math.PI, x: 0, z: ROOM.d / 2 } };

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x;
}

export function start({ stage, bar, t, text, UI, quilts, small, label, open }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#EDECE9');
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 80);
  const rig = new THREE.Group(); rig.add(camera); scene.add(rig);

  const targets = [], spots = [], textures = [];
  let alive = true, tag = null;
  const plane = (w, h, mat) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const flat = (map, more = {}) => { textures.push(map); return new THREE.MeshBasicMaterial({ map, ...more }); };

  /* room: light falls from above, so walls and floor carry soft painted gradients */
  const wallMat = flat(canvasTexture(16, 512, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#E4E3E0'); k.addColorStop(0.3, '#F8F7F5'); k.addColorStop(0.75, '#F3F2EF'); k.addColorStop(1, '#DAD8D4');
    g.fillStyle = k; g.fillRect(0, 0, w, h);
  }));
  for (const [name, v] of Object.entries(WALLS)) {
    const len = name === 'back' || name === 'front' ? ROOM.w : ROOM.d;
    const wall = plane(len, ROOM.h, wallMat); wall.position.set(v.x, ROOM.h / 2, v.z); wall.rotation.y = v.yaw; scene.add(wall);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.1, 0.03), new THREE.MeshBasicMaterial({ color: '#A9A6A1' })); skirt.position.set(v.x, 0.05, v.z); skirt.rotation.y = v.yaw; scene.add(skirt);
  }
  const floor = plane(ROOM.w, ROOM.d, flat(canvasTexture(1024, 808, (g, w, h) => {
    g.fillStyle = '#B9B6B0'; g.fillRect(0, 0, w, h);
    const k = g.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w * 0.62); k.addColorStop(0, '#CFCCC6'); k.addColorStop(1, '#A19E98'); g.fillStyle = k; g.fillRect(0, 0, w, h);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.04)'; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
    g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 1; for (const x of [1 / 3, 2 / 3]) { g.beginPath(); g.moveTo(x * w, 0); g.lineTo(x * w, h); g.stroke(); } g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  }))); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const ceiling = plane(ROOM.w, ROOM.d, new THREE.MeshBasicMaterial({ color: '#DEDDDA' })); ceiling.rotation.x = Math.PI / 2; ceiling.position.y = ROOM.h; scene.add(ceiling);
  const soft = flat(canvasTexture(256, 256, (g, w) => { g.filter = 'blur(15px)'; g.fillStyle = '#000'; g.fillRect(34, 34, w - 68, w - 68); }), { transparent: true, opacity: 0.3, depthWrite: false });
  const glow = flat(canvasTexture(256, 256, (g, w) => { const k = g.createRadialGradient(w / 2, w / 2, 20, w / 2, w / 2, w / 2); k.addColorStop(0, 'rgba(255,255,255,.95)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, w, w); }), { transparent: true, depthWrite: false });
  // Bench and its shadow.
  const benchMat = [new THREE.MeshBasicMaterial({ color: '#5C4836' }), new THREE.MeshBasicMaterial({ color: '#7B624B' }), new THREE.MeshBasicMaterial({ color: '#4C3B2C' })];
  const seat = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 0.95), [benchMat[0], benchMat[0], benchMat[1], benchMat[2], benchMat[0], benchMat[0]]); seat.position.set(0, 0.82, -0.6); scene.add(seat);
  for (const x of [-1.5, 1.5]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.76, 0.85), benchMat[2]); leg.position.set(x, 0.38, -0.6); scene.add(leg); }
  const shade = plane(5, 2, soft); shade.rotation.x = -Math.PI / 2; shade.position.set(0, 0.01, -0.6); scene.add(shade);

  /* quilts */
  quilts.forEach((q, i) => {
    const rows = Math.ceil(q.cells.length / q.cols);
    const w = q.cols * CELL + (q.cols + 1) * GAP, h = rows * CELL + (rows + 1) * GAP;
    const W = w + 2 * EDGE, H = h + 2 * EDGE, k = PX;
    const cv = document.createElement('canvas'); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const g = cv.getContext('2d');
    const quad = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x * k, y * k)); g.fill(); };
    const [a, b, c, d] = q.border, e = EDGE;
    quad(a, [[0, 0], [W, 0], [W - e, e], [e, e]]); quad(b, [[W, 0], [W, H], [W - e, H - e], [W - e, e]]);
    quad(c, [[W, H], [0, H], [e, H - e], [W - e, H - e]]); quad(d, [[0, H], [0, 0], [e, e], [e, H - e]]);
    g.fillStyle = '#D0CDBC'; g.fillRect(e * k, e * k, w * k, h * k);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); textures.push(tex);

    const [side, along] = PLACE[q.id], v = WALLS[side], yaw = v.yaw;
    // "right" and "out" are the wall's own directions, seen from inside the room.
    const right = [Math.cos(yaw), -Math.sin(yaw)], out = [Math.sin(yaw), Math.cos(yaw)];
    const group = new THREE.Group(); group.position.set(v.x + right[0] * along, EYE, v.z + right[1] * along); group.rotation.y = yaw; scene.add(group);
    const light = plane(W * 1.75, H * 1.7, glow); light.position.set(0, 0.25, 0.01); group.add(light);
    const shadow = plane(W * 1.36, H * 1.36, soft); shadow.position.set(0, -0.13, 0.02); group.add(shadow);
    const edge = new THREE.MeshBasicMaterial({ color: '#8D8A80' }), face = new THREE.MeshBasicMaterial({ map: tex });
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.07), [edge, edge, edge, edge, face, edge]); cloth.position.z = 0.07; group.add(cloth);
    const card = plane(1.15, 0.5, flat(canvasTexture(690, 300, (x, cw, ch) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, cw, ch); x.fillStyle = '#000'; x.font = '800 44px Franklin, Arial, sans-serif'; x.fillText(t(q.name), 36, 90, cw - 72);
      x.fillStyle = '#555'; x.font = '400 36px Franklin, Arial, sans-serif'; x.fillText(`${q.cells.length} ${t(UI.count)}`, 36, 150);
    }))); card.position.set(W / 2 + 0.85, -H / 2 + 0.4, 0.03); group.add(card);

    q.cells.forEach((n, j) => {
      const x = EDGE + GAP + (j % q.cols) * (CELL + GAP), y = EDGE + GAP + Math.floor(j / q.cols) * (CELL + GAP);
      const im = new Image();
      im.onerror = () => { if (alive) retry(im); };
      im.onload = () => { loaded(im); if (!alive) return; g.drawImage(im, x * k, y * k, CELL * k, CELL * k); tex.needsUpdate = true; dirty = true; };
      im.src = small(n);
      const hit = plane(CELL, CELL, new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.set(x + CELL / 2 - W / 2, H / 2 - y - CELL / 2, 0.15); hit.userData = { n, i }; group.add(hit); targets.push(hit);
    });
    spots.push({ x: group.position.x, z: group.position.z, yaw, out, W, H });
  });

  /* camera state */
  const now = { x: 0, y: EYE, z: 4.8, yaw: 0, pitch: 0 }, goal = { ...now };
  let at = -1, dirty = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function overview() { at = -1; Object.assign(goal, { x: 0, y: EYE, z: 4.8, yaw: 0, pitch: -0.03 }); dirty = true; }
  function visit(i) {
    at = (i + spots.length) % spots.length; const s = spots[at];
    const half = Math.tan(camera.fov * Math.PI / 360), dist = Math.max(s.H / 2 / half, s.W / 2 / (half * camera.aspect)) * 1.16;
    const limit = (s.out[0] ? ROOM.w : ROOM.d) - 0.6, r = Math.min(dist, limit);
    Object.assign(goal, { x: s.x + s.out[0] * r, y: EYE, z: s.z + s.out[1] * r, yaw: s.yaw, pitch: 0 }); dirty = true;
  }
  const clampRoom = () => { const x = ROOM.w / 2 - 1, z = ROOM.d / 2 - 0.8; goal.x = Math.max(-x, Math.min(x, goal.x)); goal.z = Math.max(-z, Math.min(z, goal.z)); };
  function walk(f, s) { goal.x += -Math.sin(goal.yaw) * f + Math.cos(goal.yaw) * s; goal.z += -Math.cos(goal.yaw) * f - Math.sin(goal.yaw) * s; clampRoom(); dirty = true; }

  /* controls */
  const button = (words, fn) => { const b = document.createElement('button'); b.textContent = t(words); b.addEventListener('click', fn); bar.append(b); return b; };
  button(text.prevQ, () => visit(at < 0 ? spots.length - 1 : at - 1));
  button(text.nextQ, () => visit(at + 1));
  button(text.overview, overview);

  const el = renderer.domElement; el.tabIndex = 0; el.setAttribute('role', 'application'); el.setAttribute('aria-label', t(text.h) + '. ' + t(text.help));
  stage.replaceChildren(el);
  tag = document.createElement('span'); tag.className = 'roomtag'; tag.hidden = true; stage.append(tag);

  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  const pick = e => { const r = el.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, camera); return ray.intersectObjects(targets)[0]?.object.userData; };
  let drag = null;
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: goal.yaw, pitch: goal.pitch, moved: false }; el.setPointerCapture(e.pointerId); tag.hidden = true; });
  el.addEventListener('pointermove', e => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 6) drag.moved = true;
      if (drag.moved) { goal.yaw = drag.yaw + dx * 0.0035; goal.pitch = Math.max(-0.9, Math.min(0.9, drag.pitch + dy * 0.003)); dirty = true; }
    } else {
      const h = pick(e); tag.hidden = !h;
      if (h) { const r = el.getBoundingClientRect(); tag.textContent = label(h.n); tag.style.left = Math.min(r.width - 110, Math.max(110, e.clientX - r.left)) + 'px'; tag.style.top = Math.max(60, e.clientY - r.top) + 'px'; }
      el.style.cursor = h ? 'pointer' : '';
    }
  });
  const up = e => { if (drag && !drag.moved && e.type === 'pointerup') { const h = pick(e); if (h) open(quilts[h.i].cells, h.n); } drag = null; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('pointerleave', () => { tag.hidden = true; });
  el.addEventListener('wheel', e => { e.preventDefault(); walk(-Math.sign(e.deltaY) * 0.45, 0); }, { passive: false });
  el.addEventListener('keydown', e => {
    const k = e.key.toLowerCase(), m = { arrowup: () => walk(0.6, 0), w: () => walk(0.6, 0), arrowdown: () => walk(-0.6, 0), s: () => walk(-0.6, 0),
      arrowleft: () => { goal.yaw += 0.14; dirty = true; }, arrowright: () => { goal.yaw -= 0.14; dirty = true; }, a: () => walk(0, -0.5), d: () => walk(0, 0.5),
      enter: () => { if (at >= 0) open(quilts[at].cells, quilts[at].cells[0]); } }[k];
    if (m) { e.preventDefault(); m(); }
  });

  const size = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = w < h ? 74 : 58; camera.updateProjectionMatrix(); if (at >= 0) visit(at); dirty = true; };
  const watch = new ResizeObserver(size); watch.observe(stage); size(); if (camera.aspect < 1) visit(2); else overview(); Object.assign(now, goal);

  /* headset, where the browser offers one */
  renderer.xr.enabled = true;
  navigator.xr?.isSessionSupported?.('immersive-vr').then(ok => {
    if (!ok || !alive) return;
    button(text.vr, async () => {
      const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
      renderer.xr.setReferenceSpaceType('local-floor'); await renderer.xr.setSession(session);
      let stop = -1; rig.position.set(0, 0, 5);
      session.addEventListener('select', () => { stop = (stop + 1) % spots.length; const s = spots[stop], r = 4.5; rig.position.set(s.x + s.out[0] * r, EYE - 1.6, s.z + s.out[1] * r); rig.rotation.y = s.yaw; });
      session.addEventListener('end', () => { rig.position.set(0, 0, 0); rig.rotation.y = 0; dirty = true; });
    });
  }).catch(() => {});

  renderer.setAnimationLoop(() => {
    if (!renderer.xr.isPresenting) {
      let far = 0; const ease = still ? 1 : 0.09;
      for (const k in now) { const d = goal[k] - now[k]; far += Math.abs(d); now[k] += d * ease; }
      if (far < 0.0005 && !dirty) return;
      dirty = false; camera.position.set(now.x, now.y, now.z); camera.rotation.set(now.pitch, now.yaw, 0, 'YXZ');
    }
    renderer.render(scene, camera);
  });

  return () => {
    alive = false; watch.disconnect(); renderer.setAnimationLoop(null); textures.forEach(x => x.dispose());
    scene.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(m => m?.dispose()); }); renderer.dispose(); renderer.forceContextLoss();
  };
}
