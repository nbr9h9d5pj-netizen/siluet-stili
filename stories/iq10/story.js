// IQ10 : "Ya IQ'n her gün 10 katına çıksaydı?" A 22-second vertical (9:16) Reel in the silhouette What-If style.
// No voice: the story is carried by on-screen text and music, as in the Instagram references (analiz/instagram_viral.md):
//   * a calm first frame, then a number that climbs, the title question by second 8
//   * a new picture every ~3 s, the camera nearly still (IG references: 71-97 % still frames)
//   * darker than the YouTube look, captions of 1-3 words with one word in colour
//   * the cost turns the story, and it ends on a question with an A/B vote
import * as THREE from 'three';
import { card, lerp, clamp01, smoother, ramp, rng } from '/engine/src/layer.js';
import { Stick } from '/engine/src/stick.js';
import { CamPath } from '/engine/src/camera.js';
import { tightAt, barCues, tightColor } from '/engine/src/bars.js';
import * as P from '/stories/uykusuz/paint.js';
import * as Rm from '/stories/uykusuz/room.js';

export const NAME = 'iq10'; export const FPS = 24; export const DUR = 22;
export const SIZE = [1080, 1920];
export const LINES = [];
const SH = [[0, 'oda'], [2.6, 'kafa'], [5.0, 'baslik'], [8.0, 'tahta'], [11.0, 'diller'], [14.0, 'pencere'], [17.2, 'soru']];
const shotAt = t => { let i = 0; while (i + 1 < SH.length && SH[i + 1][0] <= t) i++; return i; };
// the bars rest at 0 on a vertical frame and close (cold grade) while the power works and when its price shows
const TIGHT = [[2.6, 5.0], [14.0, 17.2]];
export const CUES = [];
const FONT = "'Segoe UI Black', 'Inter Display Black', 'Inter', 'DejaVu Sans', sans-serif";
// day, IQ shown on the HUD from each shot on
const DAYS = [[0, 1, 100], [3.4, 2, 1000], [4.3, 2, 10000], [8.0, 3, 100000], [11.0, 4, 1000000], [14.0, 5, 10000000], [17.2, 6, 100000000]];
const W = {};
const NIGHT_IN = new THREE.Color('#5d6496');
const tintGroup = (grp, col) => grp.traverse(o => { if (o.isMesh && !o.userData.keep && o.material.color) o.material.color.copy(col); });
const ME = { x: 1.55, z: -2.15 };

export async function setup(ctx) {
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
  W.moonShaft = card(A, 3.2, 3.6, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(170,190,255,.0)'); gr.addColorStop(1, 'rgba(170,190,255,.5)'); g.fillStyle = gr; g.beginPath(); g.moveTo(w * .3, 0); g.lineTo(w * .7, 0); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }, { pos: [2.5, .02, -1.9], rot: [-Math.PI / 2, 0, 0], px: 60, add: true, order: 5, opacity: .3 }); W.moonShaft.userData.keep = true;
  // a book pile on the desk and the laptop (screen drawn per frame)
  W.books = card(A, .5, .45, (g, w, h) => { let y = h; [3, 1, 6, 2].forEach((c, i) => { const bh = h * .2, bw = w * (.7 + (i % 2) * .15); y -= bh; g.save(); g.translate((w - bw) / 2, y); Rm.book(g, bw, bh, Rm.BOOKC[c], i); g.restore(); }); }, { pos: [2.55, 1.03, -2.55], px: 500, order: 13 });
  { const yaw = .25, tilt = -.2, hx = 3.25, hz = -2.7;
    W.deck = card(A, .56, .36, Rm.laptopDeck, { pos: [hx, .806, hz + .18], px: 1000, order: 13 });
    W.deck.rotation.order = 'YXZ'; W.deck.rotation.set(-Math.PI / 2, yaw, 0);
    W.screen = card(A, .56, .37, null, { pos: [hx + .185 * Math.sin(tilt) * Math.sin(yaw), .806 + .185 * Math.cos(tilt), hz + .185 * Math.sin(tilt)], px: 1200, order: 14 });
    W.screen.rotation.order = 'YXZ'; W.screen.rotation.set(tilt, yaw, 0); W.screen.userData.keep = true;
    W.screenGlow = card(A, 1.6, 1.3, (g, w, h) => P.glow(g, w, h, '150,190,255', .1), { pos: [hx - .1, 1.0, hz + .2], px: 60, add: true, order: 15, opacity: .25 }); W.screenGlow.userData.keep = true; }
  // the halo that grows behind his head as the IQ climbs
  W.halo = card(A, 2.4, 2.4, (g, w, h) => P.glow(g, w, h, '150,200,255', .12), { px: 120, add: true, order: 13, opacity: 0 }); W.halo.userData.keep = true;
  W.me = new Stick(A, { order: 14, height: 1.72, hood: '#d0644a', hoodDark: '#9c4434', rimDir: [-1, -.3], rim: '#a9c2ff', px: 420 });
  // room dust
  { const n = 90, pos = new Float32Array(n * 3), R5 = rng(9); for (let i = 0; i < n; i++) { pos[i * 3] = (R5() - .5) * 8 + 2; pos[i * 3 + 1] = R5() * 4.5; pos[i * 3 + 2] = -3.5 + R5() * 5; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    W.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#dfe6ff', size: .02, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending }));
    W.dust.userData.keep = true; A.add(W.dust); W.dust0 = pos.slice(); }

  // ---------------------------------------------------------------- SET B: the dark card for the title and the question (x = 2000)
  const B = new THREE.Group(); B.position.set(2000, 0, 0); scene.add(B); W.B = B;
  W.bBg = card(B, 24, 40, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * .45, 0, w / 2, h * .45, h * .55); gr.addColorStop(0, '#26306a'); gr.addColorStop(.5, '#121838'); gr.addColorStop(1, '#05070f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const R = rng(21); for (let i = 0; i < 600; i++) { g.globalAlpha = .2 + R() * .6; g.fillStyle = '#dfe6ff'; g.beginPath(); g.arc(R() * w, R() * h, .6 + R() * R() * 2.2, 0, 7); g.fill(); } g.globalAlpha = 1; }, { pos: [0, 0, -14], px: 60, order: 0 });
  W.bGlow = card(B, 16, 16, (g, w, h) => P.glow(g, w, h, '170,190,255', .1), { pos: [0, .6, -13], px: 30, add: true, order: 1, opacity: .5 }); W.bGlow.userData.keep = true;
  W.ring = card(B, 9, 9, (g, w, h) => { g.strokeStyle = 'rgba(190,210,255,.55)'; g.lineWidth = w * .006; for (const r of [.3, .38, .46]) { g.beginPath(); g.ellipse(w / 2, h / 2, w * r, w * r * .32, 0, 0, 7); g.stroke(); } }, { pos: [0, .6, -12], px: 120, add: true, order: 2, opacity: .8 }); W.ring.userData.keep = true;
  W.ground = card(B, 24, 3, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(20,24,52,0)'); gr.addColorStop(1, 'rgba(10,12,28,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { pos: [0, -5, -8], px: 40, order: 3 });
  W.solo = new Stick(B, { order: 10, height: 1.7, hood: '#d0644a', hoodDark: '#9c4434', rimDir: [0, -1], rim: '#a9c2ff', px: 260 });
  W.solo.at(0, -3.8, -6);

  // ---------------------------------------------------------------- SET C: the blackboard (x = 3000)
  const C = new THREE.Group(); C.position.set(3000, 0, 0); scene.add(C); W.C = C;
  W.cWall = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#3d3a55'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h * .9, w, h * .1); }, { pos: [0, 3, -4], px: 120, order: 1 });
  W.board = card(C, 4.4, 2.3, null, { pos: [0, 2.35, -3.95], px: 360, order: 2 });
  W.cFloor = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#2c2638'; g.fillRect(0, 0, w, h); }, { pos: [0, 0, -1], rot: [-Math.PI / 2, 0, 0], px: 40, order: 1 });
  W.cLamp = card(C, 7, 6, (g, w, h) => P.glow(g, w, h, '255,214,160', .06), { pos: [0, 3.3, -3.9], px: 40, add: true, order: 3, opacity: .55 }); W.cLamp.userData.keep = true;
  W.me2 = new Stick(C, { order: 10, height: 1.72, hood: '#d0644a', hoodDark: '#9c4434', rimDir: [1, -.3], rim: '#ffd6a0', px: 300 });
  W.prof = new Stick(C, { order: 11, height: 1.8, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });
  W.prof2 = new Stick(C, { order: 9, height: 1.74, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });

  const a = (x, y, z) => [x, y, z], b = (x, y, z) => [x + 2000, y, z], c = (x, y, z) => [x + 3000, y, z];
  W.path = new CamPath([
    { t: 0, pos: a(2.5, 1.85, 4.2), look: a(2.5, 1.95, -3), fov: 52, push: .5 },
    { t: 2.6, move: 'cut', pos: a(2.05, 1.28, -1.15), look: a(1.5, 1.28, -2.15), fov: 34, push: 1.2 },
    { t: 5.0, move: 'cut', pos: b(0, .2, 12), look: b(0, .1, -8), fov: 56, push: .6 },
    { t: 8.0, move: 'cut', pos: c(0, 1.6, 4.6), look: c(0, 1.7, -3), fov: 50, push: .4 },
    { t: 11.0, move: 'cut', pos: a(2.35, 1.35, .35), look: a(2.2, 1.2, -2.3), fov: 44, push: .5 },
    { t: 14.0, move: 'cut', pos: a(1.9, 1.6, 1.6), look: a(2.4, 2.4, -4), fov: 50, push: -.5 },
    { t: 17.2, move: 'cut', pos: b(0, -.5, 12), look: b(0, -.4, -8), fov: 56, push: .3 },
  ], { fps: FPS });

  CUES.push({ t: 2.6, s: 'cut' }, { t: 3.4, s: 'tick' }, { t: 4.3, s: 'tick' }, { t: 5.0, s: 'hit' }, { t: 8.0, s: 'whoosh' }, { t: 9.3, s: 'sting' },
    { t: 11.0, s: 'cut' }, { t: 11.4, s: 'kana' }, { t: 11.9, s: 'kana' }, { t: 12.4, s: 'kana' }, { t: 12.9, s: 'kana' }, { t: 17.2, s: 'whoosh2' }, { t: 18.6, s: 'pop' }, { t: 19.0, s: 'pop' });
  CUES.push(...barCues(TIGHT));
  ctx.W = W;
}

const blinkAt = (t, seed) => { const p = 2.6 + (seed % 3) * .7, x = (t + seed * .37) % p; return x < .12 ? 1 - Math.abs(x - .06) / .06 : 0; };
const EQ = ['e^(iπ) + 1 = 0', '∇·E = ρ/ε₀', 'ζ(s) = Σ 1/nˢ', 'P = NP ?', 'aⁿ + bⁿ = cⁿ', '∫ e^(-x²) dx = √π'];

function drawBoard(t) {
  const P2 = W.board.userData.paint, g = P2.g, w = P2.w, h = P2.h; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.fillStyle = '#2b2a22'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a33'; g.fillRect(w * .03, h * .05, w * .94, h * .86);
  g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 30; i++) g.fillRect(w * (.05 + i * .031), h * .06, w * .012, h * .84);
  g.font = `700 ${h * .085}px 'DejaVu Sans Mono', monospace`; g.fillStyle = '#e8efe6';
  EQ.forEach((e, i) => { const x = w * (i % 2 ? .53 : .08), y = h * (.24 + Math.floor(i / 2) * .22); g.globalAlpha = .9; g.fillText(e, x, y);
    // ticked off one by one, 0.45 s apart, from 9.0 s
    const k = smoother(ramp(t, 9.0 + i * .45, 9.25 + i * .45)); if (k > 0) { g.strokeStyle = '#ffd23c'; g.lineWidth = h * .018; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w * .035, y - h * .03); g.lineTo(x - w * .035 + w * .012 * Math.min(1, k * 2), y - h * .03 + h * .03 * Math.min(1, k * 2)); if (k > .5) g.lineTo(x - w * .035 + w * .012 + w * .03 * (k - .5) * 2, y - h * .03 + h * .03 - h * .08 * (k - .5) * 2); g.stroke(); } });
  g.globalAlpha = 1; g.font = `900 ${h * .07}px ${FONT}`; g.fillStyle = '#ff8a6a'; g.fillText('ÇÖZÜLEMEDİ · 300 YIL', w * .08, h * .86 - h * .02);
  P2.tex.needsUpdate = true;
}
const WORDS = ['Merhaba', 'Hello', 'こんにちは', 'Hola', 'Привет', 'Bonjour', '你好', 'Ciao', 'Salam', 'Olá', 'Hallo', '안녕'];
function drawScreen(t, on) {
  const P2 = W.screen.userData.paint, g = P2.g, w = P2.w, h = P2.h; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.fillStyle = '#15121d'; g.beginPath(); g.roundRect(0, 0, w, h, w * .03); g.fill();
  if (on) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b3f7a'); gr.addColorStop(1, '#1a2450'); g.fillStyle = gr; g.fillRect(w * .04, h * .06, w * .92, h * .86);
    const i = Math.floor(Math.max(0, t - 11) / .5) % WORDS.length; g.fillStyle = '#ffffff'; g.font = `900 ${h * .2}px ${FONT}`; g.textAlign = 'center'; g.fillText(WORDS[i], w / 2, h * .55);
    g.fillStyle = '#ffd23c'; g.fillRect(w * .1, h * .78, w * .8 * ((i + 1) / WORDS.length), h * .04); g.textAlign = 'left'; }
  P2.tex.needsUpdate = true;
}

export function frame(t, ctx) {
  const { cam } = ctx, s = shotAt(t), name = SH[s][1];
  W.A.visible = ['oda', 'kafa', 'diller', 'pencere'].includes(name); W.B.visible = name === 'baslik' || name === 'soru'; W.C.visible = name === 'tahta';
  // darker than the YouTube look (IG references: 30-48 % very dark pixels), still lifted blacks
  const look = { bars: 0, barsTight: 150, tight: tightAt(t, TIGHT, FPS), vignette: .7, vigSize: .95, grain: .024, bloom: .65, bloomAt: .78, sat: .9, contrast: 1.04, lift: [.03, .028, .05] };
  W.path.apply(cam, t);
  const iq = DAYS.filter(d => d[0] <= t).pop()[2];
  const power = clamp01(Math.log10(iq) / 8);

  if (W.A.visible) {
    tintGroup(W.A, NIGHT_IN);
    W.me.mesh.material.color.copy(new THREE.Color('#ffffff').lerp(NIGHT_IN, .25));
    drawScreen(t, true);
    W.cityLit.material.opacity = name === 'pencere' ? .55 + .2 * Math.sin(t * 3) : 0;
    const P0 = W.dust0, p = W.dust.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { p[i] = P0[i] + Math.sin(t * .2 + i) * .25; p[i + 1] = P0[i + 1] + Math.sin(t * .17 + i * .5) * .2 + t * .01; }
    W.dust.geometry.attributes.position.needsUpdate = true;
    if (name === 'pencere') {
      // standing at the window, the city lit below him, alone
      W.chair.visible = true;
      W.me.at(2.0, 0, -3.35).set({ arms: [[6, 6], [-4, -6]], legs: [[3, 0], [-3, 0]], head: -6 }, { look: .1, expr: 'tired', blink: blinkAt(t, 5) });
      Object.assign(look, { focus: 4.9, coc: 10, range: 2.5, nearK: 2 });
    } else {
      W.chair.visible = true;
      const typing = name === 'diller' ? Math.sin(t * 22) * 4 : 0;
      W.me.at(ME.x, 0, ME.z).set({ sit: 1, lean: name === 'kafa' ? 2 : 8, legs: [[0, 0], [6, -4]], arms: [[62 + typing, 38], [52 - typing, 50]], head: name === 'kafa' ? 10 : -4 },
        { look: .7, expr: name === 'kafa' ? (t > 4.2 ? 'surprised' : 'o') : name === 'diller' ? 'grin' : 'smile', blink: name === 'kafa' ? 0 : blinkAt(t, 2) });
      if (name === 'oda') Object.assign(look, { focus: 6.4, coc: 9, range: 3.5 });
      if (name === 'kafa') Object.assign(look, { focus: 1.2, coc: 18, range: .6, nearK: 3, bloom: .9 });
      if (name === 'diller') Object.assign(look, { focus: 2.75, coc: 14, range: 1.2, nearK: 3 });
    }
    // halo behind the head, stronger as the IQ climbs
    W.halo.position.set(ME.x + .15, 1.35, ME.z - .12);
    W.halo.material.opacity = name === 'kafa' ? .25 + .6 * smoother(ramp(t, 2.8, 4.8)) : name === 'diller' ? .45 : name === 'oda' ? .0 : 0;
    W.halo.scale.setScalar(name === 'kafa' ? .6 + .5 * smoother(ramp(t, 2.8, 4.8)) : 1);
    look.flash = name === 'kafa' ? .35 * Math.exp(-Math.pow((t - 4.3) / .06, 2)) + .3 * Math.exp(-Math.pow((t - 3.4) / .06, 2)) : 0;
  }
  if (W.B.visible) {
    W.ring.rotation.z = t * .05; W.ring.material.opacity = name === 'baslik' ? .8 : .35;
    W.bGlow.material.opacity = name === 'baslik' ? .35 + .25 * smoother(ramp(t, 5, 6)) : .3;
    W.solo.mesh.visible = name === 'soru';
    W.solo.set({ arms: [[10, 6], [-10, -6]], legs: [[3, 0], [-3, 0]], head: 0 }, { look: .0, expr: 'tired', blink: blinkAt(t, 7) });
    Object.assign(look, { coc: 0, vignette: .75, bloomAt: .7, bloom: .8 });
    if (name === 'baslik') look.flash = .5 * Math.exp(-Math.pow((t - 5.0) / .07, 2));
    if (name === 'soru') look.fade = ramp(t, 21.5, 22);
  }
  if (W.C.visible) {
    drawBoard(t);
    const shock = t > 9.4;
    W.me2.at(-1.15, 0, -2.4).set({ arms: [[120 + 10 * Math.sin(t * 9), 20], [-6, -4]], legs: [[4, 0], [-4, 0]], lean: 4, head: 6 }, { look: .6, expr: 'smug', blink: blinkAt(t, 3) });
    W.prof.at(1.3, 0, -1.9).set({ arms: shock ? [[150, 40], [-150, -40]] : [[10, 30], [-10, -20]], legs: [[5, 0], [-5, 0]], lean: shock ? -6 : 0 }, { look: -.6, expr: shock ? 'surprised' : 'o', blink: 0 });
    W.prof2.at(2.1, 0, -2.6).set({ arms: shock ? [[40, 100], [-20, -10]] : [[8, 6], [-8, -6]], legs: [[4, 0], [-4, 0]] }, { look: -.6, expr: shock ? 'surprised' : 'smile', blink: blinkAt(t, 4) });
    Object.assign(look, { focus: 6.6, coc: 8, range: 3.5 });
  }
  return look;
}

// ------------------------------------------------------------------ the 2D overlay (1080 x 1920 coordinates)
const pop = (t, t0) => smoother(ramp(t, t0, t0 + .14));
const fmt = n => n.toLocaleString('tr-TR');
// captions: [start, end, words]; a word starting with * is the coloured one
const CAP = [
  [0.3, 2.55, ['Sıradan', '*bir gece.'], 1020],
  [2.75, 3.6, ['Ta ki...']],
  [3.6, 4.95, ['Beynin', '*hızlanana', 'kadar.']],
  [9.0, 10.95, ['300 yıllık problem:', '*4 saniye.']],
  [11.3, 12.6, ['*7.000 dil.']],
  [12.6, 13.95, ['Tek', '*gecede.']],
  [14.3, 15.5, ['Ama...']],
  [15.5, 17.15, ['Artık kimse', '*seni', 'anlamıyor.']],
];
function caption(g, t, k) {
  for (const [a, b, words, cy = 1360] of CAP) {
    if (t < a || t >= b) continue;
    const s = .85 + .15 * pop(t, a), al = pop(t, a) * (1 - ramp(t, b - .1, b));
    g.save(); g.translate(540, cy); g.scale(s, s); g.globalAlpha = al; g.textAlign = 'center'; g.textBaseline = 'middle';
    // up to two lines, words broken where the list says
    const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)), words.slice(Math.ceil(words.length / 2))] : words.length === 2 && words.join(' ').length > 14 ? [[words[0]], [words[1]]] : [words];
    lines.forEach((ln, li) => {
      const parts = ln.map(w => ({ w: w.replace(/^\*/, '').toLocaleUpperCase('tr-TR'), hot: w.startsWith('*') }));
      let fs = 92, sp, tot;
      for (;;) { // shrink a long line until it fits 960 px
        g.font = `900 ${fs}px ${FONT}`; sp = g.measureText(' ').width * 1.1;
        tot = parts.reduce((s2, p) => s2 + g.measureText(p.w).width, 0) + sp * (parts.length - 1);
        if (tot <= 960 || fs <= 56) break; fs -= 4; }
      let x = -tot / 2; const y = (li - (lines.length - 1) / 2) * 112;
      for (const p of parts) { const wd = g.measureText(p.w).width; g.textAlign = 'left';
        g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineJoin = 'round'; g.strokeText(p.w, x, y);
        g.fillStyle = tightColor(p.hot ? '#ffd23c' : '#ffffff', k * .5); g.fillText(p.w, x, y); x += wd + sp; }
    });
    g.restore();
  }
}
function hud(g, t, k) {
  const d = DAYS.filter(x => x[0] <= t).pop(), dy = 150 * k;
  if (t >= 17.2 || (t >= 5.0 && t < 8.0)) return;
  g.save(); g.textBaseline = 'alphabetic';
  g.font = `900 40px ${FONT}`; g.fillStyle = tightColor('#ff6f61', k * .5); g.textAlign = 'left'; g.fillText('● GÜN ' + d[1], 70, 170 + dy);
  g.font = `700 30px ${FONT}`; g.fillStyle = 'rgba(220,225,255,.7)'; g.textAlign = 'right'; g.fillText('IQ', 1010, 130 + dy);
  // the number rolls up to its new value in 0.35 s
  const prev = DAYS[Math.max(0, DAYS.indexOf(d) - 1)][2], roll = smoother(ramp(t, d[0], d[0] + .35)), v = Math.round(lerp(prev, d[2], roll) / (d[2] >= 1000 ? 100 : 1)) * (d[2] >= 1000 ? 100 : 1);
  g.font = `900 ${d[2] >= 1e7 ? 74 : 84}px ${FONT}`; g.fillStyle = tightColor('#ffe9b0', k * .5);
  g.shadowColor = 'rgba(255,200,120,.6)'; g.shadowBlur = 24; g.fillText(fmt(t < d[0] + .35 ? v : d[2]), 1010, 215 + dy);
  g.restore();
}
function title(g, t) {
  const L = [['YA IQ\'N', 5.15, '#ffffff', 96], ['HER GÜN', 5.55, '#ffffff', 96], ['10 KATINA', 6.0, '#ffd23c', 150], ['ÇIKSAYDI?', 6.5, '#ffffff', 112]];
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  L.forEach(([s, t0, col, size], i) => { const k = pop(t, t0); if (k <= 0) return; const y = 700 + i * 150 + (i >= 2 ? 30 : 0) + (1 - k) * 30;
    g.globalAlpha = k; g.font = `900 ${size}px ${FONT}`; g.shadowColor = col === '#ffd23c' ? 'rgba(255,200,60,.8)' : 'rgba(150,180,255,.7)'; g.shadowBlur = 40;
    g.fillStyle = col; g.fillText(s, 540, y); g.shadowBlur = 0; });
  g.restore();
}
function ending(g, t) {
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  let k = pop(t, 17.4); g.globalAlpha = k; g.font = `900 64px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('YARIN:', 540, 430);
  g.font = `900 120px ${FONT}`; g.fillStyle = '#ffd23c'; g.shadowColor = 'rgba(255,200,60,.7)'; g.shadowBlur = 40; g.fillText('1 MİLYAR IQ', 540, 560); g.shadowBlur = 0;
  k = pop(t, 18.4); g.globalAlpha = k; g.font = `900 78px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText('SEN NE YAPARDIN?', 540, 790);
  const btn = (y, letter, text, col, t0) => { const kk = pop(t, t0); if (kk <= 0) return; g.globalAlpha = kk; const x = 140, w = 800, h = 130, yy = y + (1 - kk) * 20;
    g.fillStyle = 'rgba(10,12,30,.85)'; g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.roundRect(x, yy - h / 2, w, h, 26); g.fill(); g.stroke();
    g.fillStyle = col; g.beginPath(); g.roundRect(x + 24, yy - 40, 80, 80, 16); g.fill(); g.fillStyle = '#0a0c1e'; g.font = `900 56px ${FONT}`; g.fillText(letter, x + 64, yy + 3);
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.font = `900 58px ${FONT}`; g.fillText(text, x + 140, yy + 3); g.textAlign = 'center'; };
  btn(990, 'A', 'DURDUR', '#ff6f61', 18.6); btn(1150, 'B', 'DEVAM ET', '#ffd23c', 19.0);
  k = pop(t, 19.6); g.globalAlpha = k * (.75 + .25 * Math.sin(t * 6)); g.font = `900 52px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('YORUMA YAZ: A MI, B Mİ?', 540, 1720);
  g.restore();
}
export function overlay(g, t, ctx, look) {
  const k = look.tight || 0, name = SH[shotAt(t)][1];
  if (name === 'baslik') title(g, t);
  else if (name === 'soru') ending(g, t);
  hud(g, t, k);
  caption(g, t, k);
}
