// IQ10 v3 (English): "What if your IQ grew 10x every single day?" A ~50-second vertical (9:16) Reel / Short.
// v3 follows the rules in analiz/script.md and analiz/instagram_viral.md more closely than iq10en:
//   * the four hook steps in order: power in action (0 s), a witness reacts (6 s), title question by second 8,
//     the real number (11 s), then the RULE of the power (15 s: your brain speeds up, your body doesn't)
//   * about a third of the hook without words (music, sound, picture), ~2 words per second overall
//   * our own signature: the hero wears a mustard-yellow hoodie, the same yellow as the key caption word
//   * one day per picture, then the price (slow-motion friend, alone at the window), then the A/B vote
import * as THREE from 'three';
import { card, lerp, clamp01, smoother, ramp, rng } from '/engine/src/layer.js';
import { Stick } from '/engine/src/stick.js';
import { CamPath } from '/engine/src/camera.js';
import { tightAt, barCues, tightColor } from '/engine/src/bars.js';
import * as P from '/stories/uykusuz/paint.js';
import * as Rm from '/stories/uykusuz/room.js';

export const NAME = 'iq10v3'; export const FPS = 24; export const DUR = 50.5;
export const SIZE = [1080, 1920];
export const LINES = [['L01', .3], ['L02', 5.9], ['L03', 7.55], ['L04', 11.4], ['L05', 15.55], ['L06', 19.0], ['L07', 22.0], ['L08', 26.0],
  ['L09', 28.0], ['L10', 32.6], ['L11', 37.0], ['L12', 40.7], ['L13', 45.2]];
const SH = [[0, 'kafa'], [3.3, 'oda'], [5.7, 'tanik'], [7.4, 'baslik'], [11.2, 'stat'], [15.4, 'kural'], [18.8, 'diller'], [21.8, 'tahta'],
  [27.8, 'borsa'], [32.4, 'liderler'], [36.8, 'arkadas'], [42.8, 'pencere'], [45.0, 'soru']];
const shotAt = t => { let i = 0; while (i + 1 < SH.length && SH[i + 1][0] <= t) i++; return i; };
// the bars close (cold grade) while the power first works, and from "But..." until he is alone at the window
const TIGHT = [[0, 3.3], [15.4, 18.8], [38.2, 45.0]];
export const CUES = [];
const FONT = "'Segoe UI Black', 'Inter Display Black', 'Inter', 'DejaVu Sans', sans-serif";
// [from, day, IQ] on the HUD
const DAYS = [[0, 1, 100], [2.6, 1, 1000], [18.8, 2, 1e4], [21.8, 3, 1e5], [27.8, 4, 1e6], [32.4, 5, 1e7], [36.8, 6, 1e8]];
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
  W.me = new Stick(A, { order: 14, height: 1.72, hood: '#e3a82b', hoodDark: '#a8781a', rimDir: [-1, -.3], rim: '#a9c2ff', px: 420 });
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
  W.solo = new Stick(B, { order: 10, height: 1.7, hood: '#e3a82b', hoodDark: '#a8781a', rimDir: [0, -1], rim: '#a9c2ff', px: 260 });
  W.solo.at(0, -3.8, -6);

  // ---------------------------------------------------------------- SET C: the blackboard (x = 3000)
  const C = new THREE.Group(); C.position.set(3000, 0, 0); scene.add(C); W.C = C;
  W.cWall = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#3d3a55'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h * .9, w, h * .1); }, { pos: [0, 3, -4], px: 120, order: 1 });
  W.board = card(C, 4.4, 2.3, null, { pos: [0, 2.35, -3.95], px: 360, order: 2 });
  W.cFloor = card(C, 10, 6, (g, w, h) => { g.fillStyle = '#2c2638'; g.fillRect(0, 0, w, h); }, { pos: [0, 0, -1], rot: [-Math.PI / 2, 0, 0], px: 40, order: 1 });
  W.cLamp = card(C, 7, 6, (g, w, h) => P.glow(g, w, h, '255,214,160', .06), { pos: [0, 3.3, -3.9], px: 40, add: true, order: 3, opacity: .55 }); W.cLamp.userData.keep = true;
  W.me2 = new Stick(C, { order: 10, height: 1.72, hood: '#e3a82b', hoodDark: '#a8781a', rimDir: [1, -.3], rim: '#ffd6a0', px: 300 });
  W.prof = new Stick(C, { order: 11, height: 1.8, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });
  W.prof2 = new Stick(C, { order: 9, height: 1.74, hood: '#e9e4da', hoodDark: '#b8b2a6', hoodBack: false, strings: false, rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });

  W.pal = new Stick(C, { order: 12, height: 1.75, hood: '#4a6fd0', hoodDark: '#33509c', rimDir: [-1, -.3], rim: '#ffd6a0', px: 300 });
  const a = (x, y, z) => [x, y, z], b = (x, y, z) => [x + 2000, y, z], c = (x, y, z) => [x + 3000, y, z];
  const KAFA = { pos: a(2.05, 1.28, -1.15), look: a(1.5, 1.28, -2.15), fov: 34, push: 1.2 }, ODA = { pos: a(2.55, 1.5, 2.1), look: a(2.5, 1.25, -2.6), fov: 50 },
    TALK = { pos: c(.4, 1.4, 3.4), look: c(.4, 1.3, -3), fov: 46 }, CARD = { pos: b(0, .2, 12), look: b(0, .1, -8), fov: 56 }, LOW = { pos: b(0, -.5, 12), look: b(0, -.4, -8), fov: 56 };
  W.path = new CamPath([
    { t: 0, ...KAFA },
    { t: 3.3, move: 'cut', ...ODA, push: .4 },
    { t: 5.7, move: 'cut', ...TALK, push: .3 },
    { t: 7.4, move: 'cut', ...CARD, push: .6 },
    { t: 11.2, move: 'cut', ...CARD, push: .2 },
    { t: 15.4, move: 'cut', ...KAFA, push: .8 },
    { t: 18.8, move: 'cut', pos: a(2.35, 1.35, .35), look: a(2.2, 1.2, -2.3), fov: 44, push: .5 },
    { t: 21.8, move: 'cut', pos: c(0, 1.8, 4.6), look: c(0, 2.05, -3), fov: 50, push: .4 },
    { t: 27.8, move: 'cut', ...LOW, push: .2 },
    { t: 32.4, move: 'cut', ...ODA, push: .3 },
    { t: 36.8, move: 'cut', ...TALK, push: .3 },
    { t: 42.8, move: 'cut', pos: a(1.9, 1.6, 1.6), look: a(2.4, 2.4, -4), fov: 50, push: -.5 },
    { t: 45.0, move: 'cut', ...LOW, push: .3 },
  ], { fps: FPS });
  for (const [t0] of SH.slice(1)) CUES.push({ t: t0, s: t0 === 7.4 ? 'hit' : 'whoosh' });
  CUES.push({ t: 2.6, s: 'ticks' }, { t: 12.0, s: 'pop' }, { t: 13.6, s: 'pop' }, { t: 14.6, s: 'hit' }, { t: 25.9, s: 'sting' },
    { t: 33.6, s: 'kana' }, { t: 34.1, s: 'kana' }, { t: 34.6, s: 'kana' }, { t: 40.7, s: 'boom' }, { t: 46.6, s: 'pop' }, { t: 47.0, s: 'pop' });
  for (let i = 0; i < 6; i++) CUES.push({ t: 19.2 + i * .4, s: 'tick' });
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
    const k = smoother(ramp(t, 24.5 + i * .33, 24.75 + i * .33)); if (k > 0) { g.strokeStyle = '#ffd23c'; g.lineWidth = h * .018; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w * .035, y - h * .03); g.lineTo(x - w * .035 + w * .012 * Math.min(1, k * 2), y - h * .03 + h * .03 * Math.min(1, k * 2)); if (k > .5) g.lineTo(x - w * .035 + w * .012 + w * .03 * (k - .5) * 2, y - h * .03 + h * .03 - h * .08 * (k - .5) * 2); g.stroke(); } });
  g.globalAlpha = 1; g.font = `900 ${h * .07}px ${FONT}`; g.fillStyle = '#ff8a6a'; g.fillText('UNSOLVED · 300 YEARS', w * .08, h * .86 - h * .02);
  P2.tex.needsUpdate = true;
}
const WORDS = ['Hello', 'Merhaba', 'こんにちは', 'Hola', 'Привет', 'Bonjour', '你好', 'Ciao', 'Salam', 'Olá', 'Hallo', '안녕'];
function drawScreen(t, on) {
  const P2 = W.screen.userData.paint, g = P2.g, w = P2.w, h = P2.h; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.fillStyle = '#15121d'; g.beginPath(); g.roundRect(0, 0, w, h, w * .03); g.fill();
  if (on) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b3f7a'); gr.addColorStop(1, '#1a2450'); g.fillStyle = gr; g.fillRect(w * .04, h * .06, w * .92, h * .86);
    const i = Math.floor(Math.max(0, t - 19.0) / .38) % WORDS.length; g.fillStyle = '#ffffff'; g.font = `900 ${h * .2}px ${FONT}`; g.textAlign = 'center'; g.fillText(WORDS[i], w / 2, h * .55);
    g.fillStyle = '#ffd23c'; g.fillRect(w * .1, h * .78, w * .8 * ((i + 1) / WORDS.length), h * .04); g.textAlign = 'left'; }
  P2.tex.needsUpdate = true;
}

export function frame(t, ctx) {
  const { cam } = ctx, s = shotAt(t), name0 = SH[s][1];
  const name = name0 === 'kural' ? 'kafa' : name0 === 'tanik' ? 'arkadas' : name0;
  W.A.visible = ['oda', 'kafa', 'diller', 'liderler', 'pencere'].includes(name); W.B.visible = ['stat', 'baslik', 'borsa', 'soru'].includes(name);
  W.C.visible = name === 'tahta' || name === 'arkadas';
  const look = { bars: 0, barsTight: 150, tight: tightAt(t, TIGHT, FPS), vignette: .7, vigSize: .95, grain: .024, bloom: .65, bloomAt: .78, sat: .9, contrast: 1.04, lift: [.03, .028, .05] };
  W.path.apply(cam, t);

  if (W.A.visible) {
    tintGroup(W.A, NIGHT_IN);
    W.me.mesh.material.color.copy(new THREE.Color('#ffffff').lerp(NIGHT_IN, .25));
    drawScreen(t, true);
    W.cityLit.material.opacity = name === 'pencere' ? .55 + .2 * Math.sin(t * 3) : 0;
    const P0 = W.dust0, p = W.dust.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { p[i] = P0[i] + Math.sin(t * .2 + i) * .25; p[i + 1] = P0[i + 1] + Math.sin(t * .17 + i * .5) * .2 + t * .01; }
    W.dust.geometry.attributes.position.needsUpdate = true;
    // the homework pile grows while day one is told
    const pile = name === 'oda' ? 1 + 2.2 * smoother(ramp(t, 3.5, 5.4)) : 1;
    W.books.scale.y = pile; W.books.position.y = .805 + .225 * pile;
    if (name === 'pencere') {
      W.me.at(2.0, 0, -3.35).set({ arms: [[6, 6], [-4, -6]], legs: [[3, 0], [-3, 0]], head: -6 }, { look: .1, expr: 'tired', blink: blinkAt(t, 5) });
      Object.assign(look, { focus: 4.9, coc: 10, range: 2.5, nearK: 2 });
    } else {
      const typing = name === 'diller' || (name === 'oda' && t > 3.5) ? Math.sin(t * 22) * 4 : 0;
      const phone = name === 'liderler' && t > 33.5;
      W.me.at(ME.x, 0, ME.z).set({ sit: 1, lean: name === 'kafa' ? 2 : phone ? -4 : 8, legs: [[0, 0], [6, -4]],
        arms: phone ? [[62, 38], [150, 120]] : [[62 + typing, 38], [52 - typing, 50]], head: name === 'kafa' ? 10 : phone ? 4 : -4 },
        { look: .7, expr: name === 'kafa' ? (name0 === 'kural' ? 'smug' : t > 2.6 ? 'surprised' : 'o') : name === 'liderler' ? 'smug' : name === 'diller' ? 'grin' : 'smile', blink: name === 'kafa' ? 0 : blinkAt(t, 2) });
      if (name === 'oda' || name === 'liderler') Object.assign(look, { focus: 4.6, coc: 10, range: 2.5 });
      if (name === 'kafa') Object.assign(look, { focus: 1.2, coc: 18, range: .6, nearK: 3, bloom: .9 });
      if (name === 'diller') Object.assign(look, { focus: 2.75, coc: 14, range: 1.2, nearK: 3 });
    }
    W.halo.position.set(ME.x + .15, 1.35, ME.z - .12);
    W.halo.material.opacity = name === 'kafa' ? .25 + .6 * smoother(ramp(t, .6, 3.0)) : name === 'diller' ? .45 : name === 'liderler' ? .35 : 0;
    W.halo.scale.setScalar(name === 'kafa' ? .6 + .5 * smoother(ramp(t, .6, 3.0)) : 1);
    look.flash = name0 === 'kafa' ? .4 * Math.exp(-Math.pow((t - 2.6) / .06, 2)) : 0;
  }
  if (W.B.visible) {
    W.ring.rotation.z = t * .05; W.ring.material.opacity = name === 'baslik' ? .8 : .3;
    W.bGlow.material.opacity = name === 'baslik' ? .35 + .25 * smoother(ramp(t, 7.4, 8.4)) : .25;
    W.solo.mesh.visible = false;
    W.solo.set({ arms: name === 'borsa' && t > 31 ? [[150, 60], [-150, -60]] : [[10, 6], [-10, -6]], legs: [[3, 0], [-3, 0]], head: 0 },
      { look: .0, expr: name === 'borsa' ? (t > 31 ? 'happy' : 'smug') : 'tired', blink: blinkAt(t, 7) });
    Object.assign(look, { coc: 0, vignette: .75, bloomAt: .7, bloom: .8 });
    if (name === 'baslik') look.flash = .5 * Math.exp(-Math.pow((t - 7.4) / .07, 2));
    if (name === 'soru') look.fade = ramp(t, 49.9, 50.5);
  }
  if (W.C.visible) {
    const talk = name === 'arkadas';
    W.board.visible = !talk; drawBoard(t);
    W.prof.mesh.visible = W.prof2.mesh.visible = !talk; W.pal.mesh.visible = talk;
    if (!talk) {
      const shock = t > 25.9;
      W.me2.at(-1.15, 0, -2.4).set({ arms: [[120 + 10 * Math.sin(t * 9), 20], [-6, -4]], legs: [[4, 0], [-4, 0]], lean: 4, head: 6 }, { look: .6, expr: 'smug', blink: blinkAt(t, 3) });
      W.prof.at(1.3, 0, -1.9).set({ arms: shock ? [[150, 40], [-150, -40]] : [[10, 30], [-10, -20]], legs: [[5, 0], [-5, 0]], lean: shock ? -6 : 0 }, { look: -.6, expr: shock ? 'surprised' : 'o', blink: 0 });
      W.prof2.at(2.1, 0, -2.6).set({ arms: shock ? [[40, 100], [-20, -10]] : [[8, 6], [-8, -6]], legs: [[4, 0], [-4, 0]] }, { look: -.6, expr: shock ? 'surprised' : 'smile', blink: blinkAt(t, 4) });
      Object.assign(look, { focus: 6.6, coc: 8, range: 3.5 });
    } else {
      // the friend talks in slow motion: his arm and mouth move at a quarter speed
      const slow = name0 === 'arkadas', sl = t * (slow ? .25 : 1), down = slow && t > 38.2;
      W.me2.at(-.35, 0, -2.0).set({ arms: slow ? [[8, 6], [-8, -6]] : [[40, 30], [-8, -6]], legs: [[3, 0], [-3, 0]], head: down ? -6 : 2 }, { look: .7, expr: down ? 'tired' : slow ? 'smile' : 'smug', blink: blinkAt(t, 3) });
      if (slow) W.pal.at(1.25, 0, -1.9).set({ arms: [[40 + 30 * Math.sin(sl * 6), 60], [-10, -6]], legs: [[4, 0], [-4, 0]], lean: -2 }, { look: -.7, expr: Math.sin(sl * 9) > 0 ? 'o' : 'smile', blink: 0 });
      else W.pal.at(1.25, 0, -1.9).set({ arms: [[150, 40], [-150, -40]], legs: [[5, 0], [-5, 0]], lean: -6 }, { look: -.7, expr: 'surprised', blink: 0 });
      Object.assign(look, { focus: 5.4, coc: 9, range: 2.6, sat: .8 });
    }
  }
  return look;
}

// ------------------------------------------------------------------ the 2D overlay (1080 x 1920 coordinates)
const pop = (t, t0) => smoother(ramp(t, t0, t0 + .14));
const fmt = n => n.toLocaleString('en-US');
// captions: [start, end, words, y]; a word starting with * is the yellow one
const CAP = [
  [.3, 1.7, ['Every', '*morning']], [1.7, 3.25, ['Your IQ', '*x10']],
  [3.5, 5.65, ['Homework:', '*done']], [5.9, 7.35, ['"You finished', '*all of it?"']],
  [15.55, 17.1, ['Your brain:', '*faster']], [17.1, 18.75, ['Your body:', '*same']],
  [19.0, 21.7, ['Every language,', '*one night']],
  [22.0, 24.7, ['A 300-year', '*problem']], [24.7, 25.95, ['*Solved']], [26.0, 27.7, ['"That\'s...', '*impossible."']],
  [28.0, 30.7, ['Before it', '*moves'], 1560], [30.7, 32.35, ['*Rich', 'by lunch'], 1560],
  [32.6, 34.4, ['World leaders', '*call'], 1500], [34.4, 36.7, ['Fixed on a', '*coffee break'], 1500],
  [37.0, 38.2, ['Day', '*six']], [38.2, 40.6, ['Your best friend...', '*in slow motion']],
  [43.0, 44.9, ['Nobody', '*understands you'], 1000],
];
function caption(g, t, k) {
  for (const [a, b, words, cy = 1360] of CAP) {
    if (t < a || t >= b) continue;
    const s = .85 + .15 * pop(t, a), al = pop(t, a) * (1 - ramp(t, b - .1, b));
    g.save(); g.translate(540, cy); g.scale(s, s); g.globalAlpha = al; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)), words.slice(Math.ceil(words.length / 2))] : words.length === 2 && words.join(' ').length > 14 ? [[words[0]], [words[1]]] : [words];
    lines.forEach((ln, li) => {
      const parts = ln.map(w => ({ w: w.replace(/^\*/, '').toLocaleUpperCase('en-US'), hot: w.startsWith('*') }));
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
  const d = DAYS.filter(x => x[0] <= t).pop(), dy = 150 * k, name = SH[shotAt(t)][1];
  if (['stat', 'baslik', 'soru', 'tanik'].includes(name)) return;
  g.save(); g.textBaseline = 'alphabetic';
  g.font = `900 40px ${FONT}`; g.fillStyle = tightColor('#ff6f61', k * .5); g.textAlign = 'left'; g.fillText('● DAY ' + d[1], 70, 170 + dy);
  g.font = `700 30px ${FONT}`; g.fillStyle = 'rgba(220,225,255,.7)'; g.textAlign = 'right'; g.fillText('IQ', 1010, 130 + dy);
  const prev = DAYS[Math.max(0, DAYS.indexOf(d) - 1)][2], roll = smoother(ramp(t, d[0], d[0] + .5)), v = Math.round(lerp(prev, d[2], roll) / (d[2] >= 1000 ? 100 : 1)) * (d[2] >= 1000 ? 100 : 1);
  g.font = `900 ${d[2] >= 1e7 ? 74 : 84}px ${FONT}`; g.fillStyle = tightColor('#ffe9b0', k * .5);
  g.shadowColor = 'rgba(255,200,120,.6)'; g.shadowBlur = 24; g.fillText(fmt(t < d[0] + .5 ? v : d[2]), 1010, 215 + dy);
  g.restore();
}
// the real statistic: three bars, the third runs off the frame
function stat(g, t) {
  g.save(); g.textBaseline = 'middle';
  let k = pop(t, 11.3); g.globalAlpha = k; g.textAlign = 'center'; g.font = `900 64px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('FOR SCALE', 540, 470);
  const row = (y, label, val, w, col, t0) => { const kk = smoother(ramp(t, t0, t0 + .5)); if (kk <= 0) return; g.globalAlpha = Math.min(1, kk * 3);
    g.textAlign = 'left'; g.font = `900 50px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(label, 110, y - 70);
    g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 30; g.beginPath(); g.roundRect(110, y - 34, Math.max(8, w * kk), 68, 18); g.fill(); g.shadowBlur = 0;
    g.font = `900 64px ${FONT}`; g.fillStyle = '#ffffff'; g.textAlign = 'right'; g.fillText(val, Math.min(970, 110 + w * kk + 200), y); };
  row(720, 'AVERAGE PERSON', '100', 90, '#8fa3d8', 12.0);
  row(950, 'EINSTEIN', '~160', 145, '#8fa3d8', 13.6);
  row(1180, 'YOU, DAY ONE', '1,000', 1200, '#ffd23c', 14.6);
  g.restore();
}
function title(g, t) {
  const L = [['WHAT IF', 7.5, '#ffffff', 104], ['YOUR IQ GREW', 7.95, '#ffffff', 96], ['10X', 8.6, '#ffd23c', 220], ['EVERY DAY?', 9.4, '#ffffff', 112]];
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  L.forEach(([s, t0, col, size], i) => { const k = pop(t, t0); if (k <= 0) return; const y = 640 + i * 160 + (i >= 2 ? 60 : 0) + (i >= 3 ? 50 : 0) + (1 - k) * 30;
    g.globalAlpha = k; g.font = `900 ${size}px ${FONT}`; g.shadowColor = col === '#ffd23c' ? 'rgba(255,200,60,.8)' : 'rgba(150,180,255,.7)'; g.shadowBlur = 40;
    g.fillStyle = col; g.fillText(s, 540, y); g.shadowBlur = 0; });
  g.restore();
}
// the stock chart: his dashed forecast runs ahead of the real line, then money
function borsa(g, t) {
  const x0 = 110, x1 = 970, y0 = 1000, y1 = 420, R = rng(5), pts = [];
  let v = .12; for (let i = 0; i <= 60; i++) { v += (R() - .36) * .07; v = Math.min(.95, Math.max(.08, v)); pts.push(v); }
  const X = i => x0 + (x1 - x0) * i / 60, Y = v2 => y0 + (y1 - y0) * v2;
  g.save(); g.globalAlpha = pop(t, 27.9);
  g.fillStyle = 'rgba(8,12,30,.75)'; g.strokeStyle = 'rgba(150,170,255,.35)'; g.lineWidth = 3; g.beginPath(); g.roundRect(80, 360, 920, 700, 30); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(150,170,255,.12)'; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0, y0 + (y1 - y0) * i / 5); g.lineTo(x1, y0 + (y1 - y0) * i / 5); g.stroke(); }
  const real = Math.floor(60 * clamp01((t - 28.1) / 3)), fc = Math.min(60, real + 14);
  g.setLineDash([16, 14]); g.strokeStyle = '#ffd23c'; g.lineWidth = 6; g.beginPath(); for (let i = real; i <= fc; i++) g[i === real ? 'moveTo' : 'lineTo'](X(i), Y(pts[i])); if (t > 28.6) g.stroke(); g.setLineDash([]);
  g.strokeStyle = '#3ddc84'; g.lineWidth = 8; g.shadowColor = '#3ddc84'; g.shadowBlur = 20; g.beginPath(); for (let i = 0; i <= real; i++) g[i ? 'lineTo' : 'moveTo'](X(i), Y(pts[i])); g.stroke(); g.shadowBlur = 0;
  g.font = `900 40px ${FONT}`; g.fillStyle = '#ffd23c'; g.textAlign = 'left'; if (t > 28.6) g.fillText('YOUR PREDICTION', 120, 410);
  const m = smoother(ramp(t, 30.7, 32.2)); if (m > 0) { g.globalAlpha = Math.min(1, m * 4); g.textAlign = 'center'; g.font = `900 120px ${FONT}`; g.fillStyle = '#3ddc84'; g.shadowColor = 'rgba(60,220,130,.7)'; g.shadowBlur = 40;
    g.fillText('$' + fmt(Math.round(48e6 * m / 1e3) * 1e3), 540, 1180); }
  g.restore();
}
// incoming calls stack up at the top
function calls(g, t) {
  const C2 = [['THE PRESIDENT', 33.6], ['PRIME MINISTER', 34.1], ['THE UN', 34.6]];
  g.save(); g.textBaseline = 'middle';
  C2.forEach(([who, t0], i) => { const k = pop(t, t0); if (k <= 0) return; const y = 330 + i * 170 + (1 - k) * -40; g.globalAlpha = k * (1 - ramp(t, 36.5, 36.75));
    g.fillStyle = 'rgba(14,16,30,.88)'; g.beginPath(); g.roundRect(90, y - 70, 900, 140, 34); g.fill();
    g.fillStyle = '#3ddc84'; g.beginPath(); g.arc(170, y, 44, 0, 7); g.fill();
    g.strokeStyle = '#0e101e'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.arc(170, y, 20, 2.3, 4.0); g.stroke();
    g.textAlign = 'left'; g.font = `700 32px ${FONT}`; g.fillStyle = 'rgba(220,225,255,.7)'; g.fillText('INCOMING CALL', 240, y - 26);
    g.font = `900 52px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(who, 240, y + 22);
    if (t > 35.4 + i * .3) { g.fillStyle = '#ffd23c'; g.textAlign = 'right'; g.font = `900 46px ${FONT}`; g.fillText('SOLVED', 950, y); } });
  g.restore();
}
// the friend's words, stretched out
function slowmo(g, t) {
  if (t < 38.2 || t >= 42.8) return;
  g.save(); g.globalAlpha = pop(t, 38.2) * (1 - ramp(t, 42.6, 42.8)); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `900 44px ${FONT}`; g.fillStyle = '#9fb4ff'; g.fillText('▶ 0.25x', 70, 400);
  if (t >= 40.7) { g.textAlign = 'center'; g.font = `900 70px ${FONT}`; const s2 = 'B R O . . .   A R E   Y O U . . .   O K A Y ?', n = Math.floor(s2.length * clamp01((t - 40.7) / 1.8));
    g.lineWidth = 14; g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineJoin = 'round'; const txt = s2.slice(0, n); g.strokeText(txt, 540, 1520); g.fillStyle = '#ffffff'; g.fillText(txt, 540, 1520); }
  g.restore();
}
function ending(g, t) {
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  let k = pop(t, 45.3); g.globalAlpha = k; g.font = `900 64px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('TOMORROW:', 540, 430);
  g.font = `900 124px ${FONT}`; g.fillStyle = '#ffd23c'; g.shadowColor = 'rgba(255,200,60,.7)'; g.shadowBlur = 40; g.fillText('1 BILLION IQ', 540, 560); g.shadowBlur = 0;
  k = pop(t, 46.0); g.globalAlpha = k; g.font = `900 78px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText('WHAT DO YOU DO?', 540, 790);
  const btn = (y, letter, text, col, t0) => { const kk = pop(t, t0); if (kk <= 0) return; g.globalAlpha = kk; const x = 140, w = 800, h = 130, yy = y + (1 - kk) * 20;
    g.fillStyle = 'rgba(10,12,30,.85)'; g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.roundRect(x, yy - h / 2, w, h, 26); g.fill(); g.stroke();
    g.fillStyle = col; g.beginPath(); g.roundRect(x + 24, yy - 40, 80, 80, 16); g.fill(); g.fillStyle = '#0a0c1e'; g.font = `900 56px ${FONT}`; g.fillText(letter, x + 64, yy + 3);
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.font = `900 58px ${FONT}`; g.fillText(text, x + 140, yy + 3); g.textAlign = 'center'; };
  btn(990, 'A', 'STOP IT', '#ff6f61', 46.6); btn(1150, 'B', 'KEEP GOING', '#ffd23c', 47.0);
  k = pop(t, 48.4); g.globalAlpha = k * (.75 + .25 * Math.sin(t * 6)); g.font = `900 56px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('COMMENT A OR B', 540, 1720);
  g.restore();
}
export function overlay(g, t, ctx, look) {
  const k = look.tight || 0, name = SH[shotAt(t)][1];
  if (name === 'stat') stat(g, t);
  else if (name === 'baslik') title(g, t);
  else if (name === 'borsa') borsa(g, t);
  else if (name === 'liderler') calls(g, t);
  else if (name === 'soru') ending(g, t);
  hud(g, t, k);
  slowmo(g, t);
  caption(g, t, k);
}
