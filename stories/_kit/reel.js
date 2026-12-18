// reel.js : a kit for vertical (9:16) What-If Reels / Shorts, distilled from stories/iq10v3.
// A story describes its shots, voice lines, captions and overlays as data; the kit builds the three sets
// (A: the hero's room at night, B: the dark star card, C: a wall for talks and the blackboard) and plays them.
//
//   import { reel, H } from '/stories/_kit/reel.js';
//   const R = reel({ name, dur, lines, shots, tight, hud, caps, cues, board, screen });
//   export const { NAME, FPS, DUR, SIZE, LINES, CUES, setup, frame, overlay } = R;
//
// shots: [{ t, type, ...opts, ov(g, t, k) }] in time order. Types:
//   kafa    the hero's head in close-up, a halo behind it        { expr, halo: [t0, t1] }
//   oda     the hero at his desk, wide                           { expr, typing, phone, pile: [t0, t1], reach }
//   laptop  over his shoulder on the laptop screen (story's screen(g, w, h, t))
//   pencere standing alone at the window, the city lit below
//   card    the star card (title, numbers, the question); no hero
//   talk    the hero (left) and someone (right) at a wall        { right: 'pal' | 'prof', left: pose, rightPose: pose, slow }
//   tahta   the blackboard (story's board: { lines, note, tickFrom, shockAt })
// The hero always wears the mustard-yellow hoodie: the channel's signature, the same yellow as the key caption word.
import * as THREE from 'three';
import { card, lerp, clamp01, smoother, ramp, rng } from '/engine/src/layer.js';
import { Stick } from '/engine/src/stick.js';
import { CamPath } from '/engine/src/camera.js';
import { tightAt, barCues, tightColor } from '/engine/src/bars.js';
import * as P from '/stories/uykusuz/paint.js';
import * as Rm from '/stories/uykusuz/room.js';

export const FONT = "'Segoe UI Black', 'Inter Display Black', 'Inter', 'DejaVu Sans', sans-serif";
export const YELLOW = '#ffd23c', HOOD = '#e3a82b', HOOD_DARK = '#a8781a';
const NIGHT_IN = new THREE.Color('#5d6496');
const ME = { x: 1.55, z: -2.15 };
const tintGroup = (grp, col) => grp.traverse(o => { if (o.isMesh && !o.userData.keep && o.material.color) o.material.color.copy(col); });
export const pop = (t, t0) => smoother(ramp(t, t0, t0 + .14));
export const blinkAt = (t, seed) => { const p = 2.6 + (seed % 3) * .7, x = (t + seed * .37) % p; return x < .12 ? 1 - Math.abs(x - .06) / .06 : 0; };
export const fmt = n => typeof n === 'number' ? n.toLocaleString('en-US') : n;
export { smoother, ramp, clamp01, lerp, rng, tightColor };

// ------------------------------------------------------------------ overlay helpers (1080 x 1920 coordinates)
export const H = {
  // big title lines: [[text, t0, colour, size], ...]
  title(g, t, L, y0 = 640) {
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; let y = y0;
    L.forEach(([s, t0, col, size]) => { const k = pop(t, t0); y += size * .62; if (k > 0) {
      g.globalAlpha = k; let fs = size; do { g.font = `900 ${fs}px ${FONT}`; fs -= 4; } while (g.measureText(s).width > 980 && fs > 40); g.shadowColor = col === YELLOW ? 'rgba(255,200,60,.8)' : 'rgba(150,180,255,.7)'; g.shadowBlur = 40;
      g.fillStyle = col; g.fillText(s, 540, y + (1 - k) * 30); g.shadowBlur = 0; } y += size * .62 + 26; });
    g.restore();
  },
  // the real number: a heading and bars [[label, value text, width px, t0, hot], ...]
  bars(g, t, head, t0, rows) {
    g.save(); g.textBaseline = 'middle';
    g.globalAlpha = pop(t, t0); g.textAlign = 'center'; g.font = `900 64px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText(head, 540, 470);
    rows.forEach(([label, val, w, r0, hot], i) => { const y = 720 + i * 230, kk = smoother(ramp(t, r0, r0 + .5)); if (kk <= 0) return; g.globalAlpha = Math.min(1, kk * 3);
      const col = hot ? YELLOW : '#8fa3d8';
      g.textAlign = 'left'; g.font = `900 50px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(label, 110, y - 70);
      g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 30; g.beginPath(); g.roundRect(110, y - 34, Math.max(8, w * kk), 68, 18); g.fill(); g.shadowBlur = 0;
      g.font = `900 64px ${FONT}`; g.fillStyle = '#ffffff'; g.textAlign = 'right'; g.lineWidth = 12; g.strokeStyle = 'rgba(0,0,0,.6)';
      const x = Math.min(970, 110 + w * kk + 230); g.strokeText(val, x, y); g.fillText(val, x, y); });
    g.restore();
  },
  // the closing question with an A/B vote
  ending(g, t, { t0, top, big, ask, a, b, cta }) {
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    let k = pop(t, t0 + .3); g.globalAlpha = k; g.font = `900 64px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText(top, 540, 430);
    g.font = `900 ${big.length > 14 ? 96 : 124}px ${FONT}`; g.fillStyle = YELLOW; g.shadowColor = 'rgba(255,200,60,.7)'; g.shadowBlur = 40; g.fillText(big, 540, 560); g.shadowBlur = 0;
    k = pop(t, t0 + 1.0); g.globalAlpha = k; g.font = `900 78px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(ask, 540, 790);
    const btn = (y, letter, text, col, tb) => { const kk = pop(t, tb); if (kk <= 0) return; g.globalAlpha = kk; const x = 140, w = 800, h = 130, yy = y + (1 - kk) * 20;
      g.fillStyle = 'rgba(10,12,30,.85)'; g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.roundRect(x, yy - h / 2, w, h, 26); g.fill(); g.stroke();
      g.fillStyle = col; g.beginPath(); g.roundRect(x + 24, yy - 40, 80, 80, 16); g.fill(); g.fillStyle = '#0a0c1e'; g.font = `900 56px ${FONT}`; g.fillText(letter, x + 64, yy + 3);
      g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.font = `900 ${text.length > 16 ? 48 : 58}px ${FONT}`; g.fillText(text, x + 140, yy + 3); g.textAlign = 'center'; };
    btn(990, 'A', a, '#ff6f61', t0 + 1.6); btn(1150, 'B', b, YELLOW, t0 + 2.0);
    k = pop(t, t0 + 3.4); g.globalAlpha = k * (.75 + .25 * Math.sin(t * 6)); g.font = `900 56px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText(cta || 'COMMENT A OR B', 540, 1720);
    g.restore();
  },
  // a thought bubble (the little circles point down to dx, dy from the bubble)
  bubble(g, x, y, text, alpha = 1, { hot = false, size = 46, tail = [0, 90] } = {}) {
    if (alpha <= 0) return; g.save(); g.globalAlpha = alpha; g.font = `900 ${size}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = g.measureText(text).width + 70, h = size + 50;
    g.fillStyle = hot ? 'rgba(255,240,200,.95)' : 'rgba(235,240,255,.92)'; g.shadowColor = hot ? 'rgba(255,200,60,.6)' : 'rgba(150,180,255,.5)'; g.shadowBlur = 30;
    g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill();
    for (const [f, r] of [[.45, 14], [.8, 9]]) { g.beginPath(); g.arc(x + tail[0] * f, y + h / 2 + tail[1] * f * .6, r, 0, 7); g.fill(); }
    g.shadowBlur = 0; g.fillStyle = '#141626'; g.fillText(text, x, y + 2); g.restore();
  },
  // notification cards stacked at the top: [[small, big, t0, tag], ...]
  cards(g, t, list, tEnd, icon = '#3ddc84') {
    g.save(); g.textBaseline = 'middle';
    list.forEach(([small, big, t0, tag], i) => { const k = pop(t, t0); if (k <= 0) return; const y = 330 + i * 170 - (1 - k) * 40; g.globalAlpha = k * (1 - ramp(t, tEnd - .25, tEnd));
      g.fillStyle = 'rgba(14,16,30,.88)'; g.beginPath(); g.roundRect(90, y - 70, 900, 140, 34); g.fill();
      g.fillStyle = icon; g.beginPath(); g.arc(170, y, 44, 0, 7); g.fill();
      g.textAlign = 'left'; g.font = `700 32px ${FONT}`; g.fillStyle = 'rgba(220,225,255,.7)'; g.fillText(small, 240, y - 26);
      g.font = `900 ${big.length > 20 ? 40 : 52}px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(big, 240, y + 22);
      if (tag && t > tag[1]) { g.fillStyle = YELLOW; g.textAlign = 'right'; g.font = `900 46px ${FONT}`; g.fillText(tag[0], 950, y); } });
    g.restore();
  },
  // a big counter that rolls up: H.counter(g, t, t0, t1, to, { prefix, y, col })
  counter(g, t, t0, t1, to, { prefix = '', suffix = '', y = 1180, col = '#3ddc84', size = 120 } = {}) {
    const m = smoother(ramp(t, t0, t1)); if (m <= 0) return; g.save(); g.globalAlpha = Math.min(1, m * 4); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${size}px ${FONT}`; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 40; g.fillText(prefix + fmt(Math.round(to * m)) + suffix, 540, y); g.restore();
  },
  // text that types itself out, slowly (slow motion speech)
  typed(g, t, t0, dur, s, y = 1520) {
    if (t < t0) return; const n = Math.floor(s.length * clamp01((t - t0) / dur)), txt = s.slice(0, n);
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 70px ${FONT}`; g.lineWidth = 14; g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineJoin = 'round';
    g.strokeText(txt, 540, y); g.fillStyle = '#ffffff'; g.fillText(txt, 540, y); g.restore();
  },
  // a small tag at the top left under the HUD (e.g. '▶ 0.25x')
  tag(g, t, t0, t1, s, col = '#9fb4ff') { if (t < t0 || t >= t1) return; g.save(); g.globalAlpha = pop(t, t0) * (1 - ramp(t, t1 - .2, t1)); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `900 44px ${FONT}`; g.fillStyle = col; g.fillText(s, 70, 400); g.restore(); },
  panel(g, x, y, w, h) { g.fillStyle = 'rgba(8,12,30,.78)'; g.strokeStyle = 'rgba(150,170,255,.35)'; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, w, h, 30); g.fill(); g.stroke(); },
};


// beats -> timeline. A beat is a shot with what is said in it: { type, say: ['L01', ['L02', gap]], pre, post, len,
//   caps: [[u0, u1 | 'end', words, y]], cues: [[u, name]], tight, ...shot options }. u is seconds from the shot's start.
// The shot lasts until its last line ends plus `post` (0.3 s), or `len` if that is longer: silent beats only give len.
export function plan(beats, D) {
  let T = 0; const shots = [], lines = [], caps = [], cues = [], tight = [], steps = [];
  for (const b of beats) {
    let x = T + (b.pre ?? .2), end = T + (b.len ?? 0);
    for (const it of b.say || []) { const [id, gap] = Array.isArray(it) ? it : [it, 0]; x += gap;
      lines.push([id, +x.toFixed(2)]); x += D[id]; end = Math.max(end, x + (b.post ?? .3)); x += .25; }
    end = +end.toFixed(2);
    for (const c of b.caps || []) caps.push([T + c[0], c[1] === 'end' ? end - .05 : T + c[1], c[2], c[3]]);
    for (const [u, n] of b.cues || []) cues.push({ t: T + u, s: n });
    for (const [u, l, v] of b.steps || []) steps.push([T + u, l, v]);
    if (b.tight) { const l = tight[tight.length - 1]; if (l && Math.abs(l[1] - T) < .05) l[1] = end; else tight.push([T, end]); }
    shots.push({ ...b, t: +T.toFixed(2), end }); T = end;
  }
  return { shots, lines, caps, cues, tight, steps, dur: T };
}

// ------------------------------------------------------------------ the kit
export function reel(S) {
  if (S.beats) { const p = plan(S.beats, S.D); S = { ...S, shots: p.shots, lines: p.lines, caps: [...p.caps, ...(S.caps || [])], cues: [...p.cues, ...(S.cues || [])], tight: p.tight, dur: S.dur || p.dur, hud: S.hud && { ...S.hud, steps: S.hud.steps || p.steps } }; }
  const W = {}, FPS = 24, CUES = [], SH = S.shots;
  const TT = () => (SH.find(s => s.type === 'tahta') || { t: 0 }).t;  // board times are relative to the board shot
  const shotAt = t => { let i = 0; while (i + 1 < SH.length && SH[i + 1].t <= t) i++; return SH[i]; };

  async function setup(ctx) {
    const { scene } = ctx;
    for (const f of ["900 64px 'Segoe UI Black'", "900 64px 'Inter Display Black'", "900 64px Inter"]) { try { await document.fonts.load(f); } catch (e) { } }
    // ---------------------------------------------------------------- SET A: the room at night (origin)
    const A = new THREE.Group(); scene.add(A); W.A = A;
    W.sky = card(A, 60, 30, (g, w, h) => P.sky(g, w, h, 'night'), { pos: [3, 8, -40], px: 12, order: 0 }); W.sky.userData.keep = true;
    W.moon = card(A, 2.2, 2.2, (g, w, h) => P.disc(g, w, h, '#f4ecd8'), { pos: [3.6, 7.4, -39.5], px: 60, order: 2 }); W.moon.userData.keep = true;
    W.moonG = card(A, 12, 12, (g, w, h) => P.glow(g, w, h, '200,205,255', .08), { pos: [3.6, 7.4, -39.4], px: 10, add: true, order: 3, opacity: .5 }); W.moonG.userData.keep = true;
    W.city = card(A, 70, 14, (g, w, h) => P.skyline(g, w, h, { seed: 31, col: '#1c1838', lit: .14, minH: .3, maxH: 1, bw: [.04, .09] }), { pos: [3, 2.5, -30], px: 14, order: 2 });
    W.cityLit = card(A, 70, 14, (g, w, h) => P.skyline(g, w, h, { seed: 31, col: 'rgba(0,0,0,0)', lit: .5, minH: .3, maxH: 1, bw: [.04, .09], win: '#ffd08a' }), { pos: [3, 2.5, -29.9], px: 14, order: 3, add: true, opacity: 0 });
    W.cityLit.userData.keep = true;
    W.wall = card(A, Rm.ROOM.W, Rm.ROOM.H, Rm.wall, { pos: [0, Rm.ROOM.H / 2, -4], px: 150, order: 5 });
    W.floor = card(A, 12, 8, Rm.floor, { pos: [0, 0, 0], rot: [-Math.PI / 2, 0, 0], px: 90, order: 4 });
    W.chair = card(A, Rm.CHAIR.w, Rm.CHAIR.h, Rm.chair, { pos: [ME.x - Rm.CHAIR.hip + Rm.CHAIR.w / 2, Rm.CHAIR.h / 2, ME.z - .03], px: 420, order: 8 });
    W.desk = card(A, 2.6, 1.0, Rm.desk, { pos: [3.45, .5, -2.3], px: 300, order: 12 });
    W.deskTop = card(A, 2.6, .62, Rm.deskTop, { pos: [3.45, .8, -2.61], rot: [-Math.PI / 2, 0, 0], px: 300, order: 12 });
    W.lamp = card(A, .55, .75, Rm.lamp, { pos: [4.35, 1.172, -2.7], px: 500, order: 13 });
    W.lampGlow = card(A, 5, 5, (g, w, h) => P.glow(g, w, h, '255,200,130', .1), { pos: [4.22, 1.2, -2.66], px: 60, add: true, order: 14, opacity: .45 }); W.lampGlow.userData.keep = true;
    W.lampPool = card(A, 8, 5, (g, w, h) => P.glow(g, w, h, '255,176,100', .05), { pos: [4.0, 1.6, -3.95], px: 40, add: true, order: 6, opacity: .8 }); W.lampPool.userData.keep = true;
    W.books = card(A, .5, .45, (g, w, h) => { let y = h; [3, 1, 6, 2].forEach((c, i) => { const bh = h * .2, bw = w * (.7 + (i % 2) * .15); y -= bh; g.save(); g.translate((w - bw) / 2, y); Rm.book(g, bw, bh, Rm.BOOKC[c], i); g.restore(); }); }, { pos: [2.55, 1.03, -2.55], px: 500, order: 13 });
    { const yaw = .25, tilt = -.2, hx = 3.25, hz = -2.7;
      W.deck = card(A, .56, .36, Rm.laptopDeck, { pos: [hx, .806, hz + .18], px: 1000, order: 13 });
      W.deck.rotation.order = 'YXZ'; W.deck.rotation.set(-Math.PI / 2, yaw, 0);
      W.screen = card(A, .56, .37, null, { pos: [hx + .185 * Math.sin(tilt) * Math.sin(yaw), .806 + .185 * Math.cos(tilt), hz + .185 * Math.sin(tilt)], px: 1200, order: 14 });
      W.screen.rotation.order = 'YXZ'; W.screen.rotation.set(tilt, yaw, 0); W.screen.userData.keep = true;
      W.screenGlow = card(A, 1.6, 1.3, (g, w, h) => P.glow(g, w, h, '150,190,255', .1), { pos: [hx - .1, 1.0, hz + .2], px: 60, add: true, order: 15, opacity: .25 }); W.screenGlow.userData.keep = true; }
    W.halo = card(A, 2.4, 2.4, (g, w, h) => P.glow(g, w, h, S.haloRGB || '150,200,255', .12), { px: 120, add: true, order: 13, opacity: 0 }); W.halo.userData.keep = true;
    W.me = new Stick(A, { order: 14, height: 1.72, hood: HOOD, hoodDark: HOOD_DARK, rimDir: [-1, -.3], rim: '#a9c2ff', px: 420 });
    { const n = 90, pos = new Float32Array(n * 3), R5 = rng(9); for (let i = 0; i < n; i++) { pos[i * 3] = (R5() - .5) * 8 + 2; pos[i * 3 + 1] = R5() * 4.5; pos[i * 3 + 2] = -3.5 + R5() * 5; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      W.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#dfe6ff', size: .02, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending }));
      W.dust.userData.keep = true; A.add(W.dust); W.dust0 = pos.slice(); }
    // ---------------------------------------------------------------- SET B: the star card (x = 2000)
    const B = new THREE.Group(); B.position.set(2000, 0, 0); scene.add(B); W.B = B;
    W.bBg = card(B, 24, 40, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * .45, 0, w / 2, h * .45, h * .55); gr.addColorStop(0, S.cardTop || '#26306a'); gr.addColorStop(.5, '#121838'); gr.addColorStop(1, '#05070f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const R = rng(21); for (let i = 0; i < 600; i++) { g.globalAlpha = .2 + R() * .6; g.fillStyle = '#dfe6ff'; g.beginPath(); g.arc(R() * w, R() * h, .6 + R() * R() * 2.2, 0, 7); g.fill(); } g.globalAlpha = 1; }, { pos: [0, 0, -14], px: 60, order: 0 });
    W.bGlow = card(B, 16, 16, (g, w, h) => P.glow(g, w, h, '170,190,255', .1), { pos: [0, .6, -13], px: 30, add: true, order: 1, opacity: .5 }); W.bGlow.userData.keep = true;
    W.ring = card(B, 9, 9, (g, w, h) => { g.strokeStyle = 'rgba(190,210,255,.55)'; g.lineWidth = w * .006; for (const r of [.3, .38, .46]) { g.beginPath(); g.ellipse(w / 2, h / 2, w * r, w * r * .32, 0, 0, 7); g.stroke(); } }, { pos: [0, .6, -12], px: 120, add: true, order: 2, opacity: .8 }); W.ring.userData.keep = true;
    W.ground = card(B, 24, 3, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(20,24,52,0)'); gr.addColorStop(1, 'rgba(10,12,28,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { pos: [0, -5, -8], px: 40, order: 3 });
    // ---------------------------------------------------------------- SET C: a wall for talks, and the blackboard (x = 3000)
    const C = new THREE.Group(); C.position.set(3000, 0, 0); scene.add(C); W.C = C;
    W.cWall = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#3d3a55'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h * .9, w, h * .1); }, { pos: [0, 3, -4], px: 120, order: 1 });
    W.board = card(C, 4.4, 2.3, null, { pos: [0, 2.35, -3.95], px: 360, order: 2 });
    W.cFloor = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#2c2638'; g.fillRect(0, 0, w, h); }, { pos: [0, 0, -1], rot: [-Math.PI / 2, 0, 0], px: 40, order: 1 });
    W.cLamp = card(C, 7, 6, (g, w, h) => P.glow(g, w, h, '255,214,160', .06), { pos: [0, 3.3, -3.9], px: 40, add: true, order: 3, opacity: .55 }); W.cLamp.userData.keep = true;
    W.me2 = new Stick(C, { order: 10, height: 1.72, hood: HOOD, hoodDark: HOOD_DARK, rimDir: [1, -.3], rim: '#ffd6a0', px: 300 });
    W.prof = new Stick(C, { order: 11, height: 1.8, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });
    W.prof2 = new Stick(C, { order: 9, height: 1.74, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });
    W.pal = new Stick(C, { order: 12, height: 1.75, hood: '#4a6fd0', hoodDark: '#33509c', rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });

    // ---------------------------------------------------------------- camera: one key per shot, a cut on each
    const a = (x, y, z) => [x, y, z], b = (x, y, z) => [x + 2000, y, z], c = (x, y, z) => [x + 3000, y, z];
    const CAM = {
      kafa: { pos: a(2.05, 1.28, -1.15), look: a(1.5, 1.28, -2.15), fov: 34, push: 1.0 },
      oda: { pos: a(2.55, 1.5, 2.1), look: a(2.5, 1.25, -2.6), fov: 50, push: .3 },
      laptop: { pos: a(2.35, 1.35, .35), look: a(2.2, 1.2, -2.3), fov: 44, push: .5 },
      pencere: { pos: a(1.9, 1.6, 1.6), look: a(2.4, 2.4, -4), fov: 50, push: -.5 },
      card: { pos: b(0, .2, 12), look: b(0, .1, -8), fov: 56, push: .4 },
      talk: { pos: c(.4, 1.4, 3.4), look: c(.4, 1.3, -3), fov: 46, push: .3 },
      tahta: { pos: c(0, 1.8, 4.6), look: c(0, 2.05, -3), fov: 50, push: .4 },
    };
    W.path = new CamPath(SH.map((s, i) => ({ t: s.t, ...(i ? { move: 'cut' } : {}), ...CAM[s.type], ...(s.cam || {}) })), { fps: FPS });
    for (const s of SH.slice(1)) CUES.push({ t: s.t, s: s.hit ? 'hit' : 'whoosh' });
    CUES.push(...(S.cues || []), ...barCues(S.tight || []));
    ctx.W = W;
  }

  function drawBoard(t) {
    const B = S.board || { lines: [], note: '' }, P2 = W.board.userData.paint, g = P2.g, w = P2.w, h = P2.h; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.fillStyle = '#2b2a22'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a33'; g.fillRect(w * .03, h * .05, w * .94, h * .86);
    g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 30; i++) g.fillRect(w * (.05 + i * .031), h * .06, w * .012, h * .84);
    g.font = `700 ${h * .085}px 'DejaVu Sans Mono', monospace`; g.fillStyle = '#e8efe6';
    B.lines.forEach((e, i) => { const x = w * (i % 2 ? .53 : .08), y = h * (.24 + Math.floor(i / 2) * .22); g.globalAlpha = .9; g.fillText(e, x, y);
      const t0 = TT() + (B.tickFrom ?? 1e9), k = smoother(ramp(t, t0 + i * .33, t0 + .25 + i * .33)); if (k > 0) { g.strokeStyle = YELLOW; g.lineWidth = h * .018; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w * .035, y - h * .03); g.lineTo(x - w * .035 + w * .012 * Math.min(1, k * 2), y - h * .03 + h * .03 * Math.min(1, k * 2)); if (k > .5) g.lineTo(x - w * .035 + w * .012 + w * .03 * (k - .5) * 2, y - h * .03 + h * .03 - h * .08 * (k - .5) * 2); g.stroke(); } });
    g.globalAlpha = 1; g.font = `900 ${h * .07}px ${FONT}`; g.fillStyle = '#ff8a6a'; g.fillText(B.note || '', w * .08, h * .84);
    P2.tex.needsUpdate = true;
  }
  function drawScreen(t) {
    const P2 = W.screen.userData.paint, g = P2.g, w = P2.w, h = P2.h; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.fillStyle = '#15121d'; g.beginPath(); g.roundRect(0, 0, w, h, w * .03); g.fill();
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b3f7a'); gr.addColorStop(1, '#1a2450'); g.fillStyle = gr; g.fillRect(w * .04, h * .06, w * .92, h * .86);
    if (S.screen) { g.save(); g.translate(w * .04, h * .06); S.screen(g, w * .92, h * .86, t); g.restore(); }
    P2.tex.needsUpdate = true;
  }

  // poses for the talk shots
  const POSE = {
    idle: t => [{ arms: [[8, 6], [-8, -6]], legs: [[3, 0], [-3, 0]], head: 2 }, { expr: 'smile' }],
    smug: t => [{ arms: [[40, 30], [-8, -6]], legs: [[3, 0], [-3, 0]], head: 4 }, { expr: 'smug' }],
    down: t => [{ arms: [[8, 6], [-8, -6]], legs: [[3, 0], [-3, 0]], head: -6 }, { expr: 'tired' }],
    shock: t => [{ arms: [[150, 40], [-150, -40]], legs: [[5, 0], [-5, 0]], lean: -6 }, { expr: 'surprised', blink: 0 }],
    talk: t => [{ arms: [[40 + 30 * Math.sin(t * 6), 60], [-10, -6]], legs: [[4, 0], [-4, 0]], lean: -2 }, { expr: Math.sin(t * 9) > 0 ? 'o' : 'smile', blink: 0 }],
    laugh: t => [{ arms: [[70, 90 + 10 * Math.sin(t * 14)], [-30, -20]], legs: [[4, 0], [-4, 0]], lean: -4 + 3 * Math.sin(t * 14) }, { expr: 'happy' }],
    hug: t => [{ arms: [[95, 20], [85, 30]], legs: [[4, 0], [-4, 0]], lean: 6 }, { expr: 'happy' }],
    point: t => [{ arms: [[120 + 10 * Math.sin(t * 9), 20], [-6, -4]], legs: [[4, 0], [-4, 0]], lean: 4, head: 6 }, { expr: 'smug' }],
  };
  const pose = (name, t, slow) => (POSE[name] || POSE.idle)(slow ? t * .25 : t);

  function frame(t, ctx) {
    const { cam } = ctx, sh = shotAt(t), ty = sh.type;
    W.A.visible = ['kafa', 'oda', 'laptop', 'pencere'].includes(ty); W.B.visible = ty === 'card'; W.C.visible = ty === 'talk' || ty === 'tahta';
    const look = { bars: 0, barsTight: 150, tight: tightAt(t, S.tight || [], FPS), vignette: .7, vigSize: .95, grain: .024, bloom: .65, bloomAt: .78, sat: .9, contrast: 1.04, lift: [.03, .028, .05] };
    W.path.apply(cam, t);
    if (W.A.visible) {
      tintGroup(W.A, NIGHT_IN);
      W.me.mesh.material.color.copy(new THREE.Color('#ffffff').lerp(NIGHT_IN, .25));
      drawScreen(t);
      W.cityLit.material.opacity = ty === 'pencere' ? .55 + .2 * Math.sin(t * 3) : 0;
      const P0 = W.dust0, p = W.dust.geometry.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) { p[i] = P0[i] + Math.sin(t * .2 + i) * .25; p[i + 1] = P0[i + 1] + Math.sin(t * .17 + i * .5) * .2 + t * .01; }
      W.dust.geometry.attributes.position.needsUpdate = true;
      const pile = sh.pile ? 1 + 2.2 * smoother(ramp(t, sh.pile[0], sh.pile[1])) : 1;
      W.books.scale.y = pile; W.books.position.y = .805 + .225 * pile;
      if (ty === 'pencere') {
        W.me.at(2.0, 0, -3.35).set({ arms: [[6, 6], [-4, -6]], legs: [[3, 0], [-3, 0]], head: -6 }, { look: .1, expr: sh.expr || 'tired', blink: blinkAt(t, 5) });
        Object.assign(look, { focus: 4.9, coc: 10, range: 2.5, nearK: 2 });
      } else {
        const typing = sh.typing || ty === 'laptop' ? Math.sin(t * 22) * 4 : 0;
        const arms = sh.phone ? [[62, 38], [150, 120]] : sh.reach ? [[95, 10], [52, 50]] : [[62 + typing, 38], [52 - typing, 50]];
        W.me.at(ME.x, 0, ME.z).set({ sit: 1, lean: ty === 'kafa' ? 2 : sh.phone ? -4 : 8, legs: [[0, 0], [6, -4]], arms, head: ty === 'kafa' ? 10 : sh.phone ? 4 : -4 },
          { look: .7, expr: typeof sh.expr === 'function' ? sh.expr(t) : sh.expr || (ty === 'laptop' ? 'grin' : 'smile'), blink: ty === 'kafa' ? 0 : blinkAt(t, 2) });
        if (ty === 'oda') Object.assign(look, { focus: 4.6, coc: 10, range: 2.5 });
        if (ty === 'kafa') Object.assign(look, { focus: 1.2, coc: 18, range: .6, nearK: 3, bloom: .9 });
        if (ty === 'laptop') Object.assign(look, { focus: 2.75, coc: 14, range: 1.2, nearK: 3 });
      }
      W.halo.position.set(ME.x + .15, 1.35, ME.z - .12);
      const hk = sh.halo ? smoother(ramp(t, sh.halo[0], sh.halo[1])) : ty === 'kafa' ? 1 : 0;
      W.halo.material.opacity = ty === 'kafa' ? .25 + .6 * hk : ty === 'laptop' ? .45 : sh.glow || 0;
      W.halo.scale.setScalar(ty === 'kafa' ? .6 + .5 * hk : 1);
      look.flash = sh.flash ? .4 * Math.exp(-Math.pow((t - sh.flash) / .06, 2)) : 0;
    }
    if (W.B.visible) {
      W.ring.rotation.z = t * .05; W.ring.material.opacity = sh.hit ? .8 : .3;
      W.bGlow.material.opacity = sh.hit ? .35 + .25 * smoother(ramp(t, sh.t, sh.t + 1)) : .25;
      Object.assign(look, { coc: 0, vignette: .75, bloomAt: .7, bloom: .8 });
      if (sh.hit) look.flash = .5 * Math.exp(-Math.pow((t - sh.t) / .07, 2));
      if (sh.fade) look.fade = ramp(t, S.dur - .6, S.dur);
    }
    if (W.C.visible) {
      const talk = ty === 'talk'; W.board.visible = !talk; drawBoard(t);
      W.prof.mesh.visible = W.prof2.mesh.visible = !talk || sh.right === 'prof'; W.pal.mesh.visible = talk && sh.right !== 'prof';
      if (!talk) {
        const shock = t > TT() + (S.board?.shockAt ?? 1e9);
        W.me2.at(-1.15, 0, -2.4).set(...pose('point', t));
        W.prof.at(1.3, 0, -1.9).set(...(shock ? pose('shock', t) : [{ arms: [[10, 30], [-10, -20]], legs: [[5, 0], [-5, 0]] }, { expr: 'o', blink: 0 }]));
        W.prof2.at(2.1, 0, -2.6).set(...(shock ? [{ arms: [[40, 100], [-20, -10]], legs: [[4, 0], [-4, 0]] }, { expr: 'surprised' }] : [{ arms: [[8, 6], [-8, -6]], legs: [[4, 0], [-4, 0]] }, { expr: 'smile', blink: blinkAt(t, 4) }]));
        W.me2.face.look = .6; W.prof.face.look = -.6; W.prof2.face.look = -.6; W.me2.draw(); W.prof.draw(); W.prof2.draw();
        Object.assign(look, { focus: 6.6, coc: 8, range: 3.5 });
      } else {
        const L = typeof sh.left === 'function' ? sh.left(t) : sh.left || 'idle', Rp = typeof sh.rightPose === 'function' ? sh.rightPose(t) : sh.rightPose || 'talk';
        const [lp, lf] = pose(L, t, false), [rp, rf] = pose(Rp, t, sh.slow);
        W.me2.at(-.35, 0, -2.0).set(lp, { look: .7, blink: blinkAt(t, 3), ...lf });
        const who = sh.right === 'prof' ? W.prof : W.pal; who.at(1.25, 0, -1.9).set(rp, { look: -.7, ...rf });
        if (sh.right === 'prof') W.prof2.mesh.visible = false;
        Object.assign(look, { focus: 5.4, coc: 9, range: 2.6, sat: sh.slow ? .8 : .9 });
      }
    }
    return look;
  }

  function caption(g, t, k) {
    for (const [a, b, words, cy = 1360] of S.caps) {
      if (t < a || t >= b) continue;
      const s = .85 + .15 * pop(t, a), al = pop(t, a) * (1 - ramp(t, b - .1, b));
      g.save(); g.translate(540, cy); g.scale(s, s); g.globalAlpha = al; g.textAlign = 'center'; g.textBaseline = 'middle';
      const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)), words.slice(Math.ceil(words.length / 2))] : words.length === 2 && words.join(' ').length > 14 ? [[words[0]], [words[1]]] : [words];
      lines.forEach((ln, li) => {
        const parts = ln.map(w => ({ w: w.replace(/^\*/, '').toLocaleUpperCase('en-US'), hot: w.startsWith('*') }));
        let fs = 92, sp, tot;
        for (;;) { g.font = `900 ${fs}px ${FONT}`; sp = g.measureText(' ').width * 1.1;
          tot = parts.reduce((s2, p) => s2 + g.measureText(p.w).width, 0) + sp * (parts.length - 1);
          if (tot <= 960 || fs <= 56) break; fs -= 4; }
        let x = -tot / 2; const y = (li - (lines.length - 1) / 2) * 112;
        for (const p of parts) { const wd = g.measureText(p.w).width; g.textAlign = 'left';
          g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineJoin = 'round'; g.strokeText(p.w, x, y);
          g.fillStyle = tightColor(p.hot ? YELLOW : '#ffffff', k * .5); g.fillText(p.w, x, y); x += wd + sp; }
      });
      g.restore();
    }
  }
  // HUD: { label: 'IQ', steps: [[t, left, value], ...] }; numbers roll to their new value in 0.5 s
  function hud(g, t, k, sh) {
    const HU = S.hud; if (!HU || sh.type === 'card' || sh.hud === false) return;
    const st = HU.steps.filter(x => x[0] <= t).pop(); if (!st) return; const dy = 150 * k;
    g.save(); g.textBaseline = 'alphabetic';
    g.font = `900 40px ${FONT}`; g.fillStyle = tightColor('#ff6f61', k * .5); g.textAlign = 'left'; g.fillText('● ' + st[1], 70, 170 + dy);
    g.font = `700 30px ${FONT}`; g.fillStyle = 'rgba(220,225,255,.7)'; g.textAlign = 'right'; g.fillText(HU.label, 1010, 130 + dy);
    let v = st[2]; const prev = HU.steps[Math.max(0, HU.steps.indexOf(st) - 1)][2];
    if (typeof v === 'number' && typeof prev === 'number' && t < st[0] + .5) { const r = smoother(ramp(t, st[0], st[0] + .5)), q = Math.abs(v) >= 1000 ? 100 : 1; v = Math.round(lerp(prev, v, r) / q) * q; }
    const txt = (HU.pre || '') + fmt(v) + (HU.unit || '');
    g.font = `900 ${txt.length > 10 ? 74 : 84}px ${FONT}`; g.fillStyle = tightColor('#ffe9b0', k * .5);
    g.shadowColor = 'rgba(255,200,120,.6)'; g.shadowBlur = 24; g.fillText(txt, 1010, 215 + dy);
    g.restore();
  }
  function overlay(g, t, ctx, look) {
    const k = look.tight || 0, sh = shotAt(t);
    if (sh.ov) { g.save(); sh.ov(g, t, k, t - sh.t, sh); g.restore(); }
    hud(g, t, k, sh);
    caption(g, t, k);
  }
  return { NAME: S.name, FPS, DUR: S.dur, SIZE: [1080, 1920], LINES: S.lines, CUES, setup, frame, overlay, W };
}
