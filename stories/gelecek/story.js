// GELECEK : "What if you could see 1 second into the future?" A vertical (9:16) Reel / Short, English voice-over.
// Built with stories/_kit/reel.js on the iq10v3 rules: power in action first (the glass), a witness, the title by 8 s,
// the real number (blink / reaction / head start), the rule, daily moments that grow, the price, an A/B question.
import { reel, H, YELLOW, FONT, pop, smoother, ramp, clamp01 } from '/stories/_kit/reel.js';
const D = await (await fetch(new URL('./voice/sure.json', import.meta.url))).json();

// the falling glass: the cyan ghost (what he sees) falls one second before the real one, which he catches
function glass(g, x, y, col, a, dashed) {
  g.save(); g.globalAlpha = a; g.translate(x, y); g.strokeStyle = col; g.lineWidth = 7; g.lineJoin = 'round'; if (dashed) g.setLineDash([12, 9]);
  g.fillStyle = dashed ? 'rgba(120,220,255,.12)' : 'rgba(220,235,255,.25)';
  g.beginPath(); g.moveTo(-34, -50); g.lineTo(34, -50); g.lineTo(24, 50); g.lineTo(-24, 50); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function catchScene(g, t, k, u) {
  const X = 400, Y0 = 1110, Y1 = 1560;
  // ghost: falls 0.5 -> 1.1 and shatters
  const gk = smoother(ramp(u, .5, 1.1)), ga = u < .5 ? 0 : u < 1.1 ? 1 : 1 - ramp(u, 1.1, 1.6);
  glass(g, X + 30 * gk, Y0 + (Y1 - Y0) * gk * gk, '#7fe3ff', ga * .9, true);
  if (u > 1.1 && u < 1.8) { g.save(); g.globalAlpha = 1 - ramp(u, 1.1, 1.8); g.strokeStyle = '#7fe3ff'; g.lineWidth = 5;
    for (let i = 0; i < 7; i++) { const an = -Math.PI * (.1 + .8 * i / 6), r = 40 + 90 * ramp(u, 1.1, 1.5); g.beginPath(); g.moveTo(X + 30 + Math.cos(an) * r * .5, Y1 + 40 + Math.sin(an) * r * .5); g.lineTo(X + 30 + Math.cos(an) * r, Y1 + 40 + Math.sin(an) * r); g.stroke(); } g.restore(); }
  if (u > .5 && u < 1.6) { g.save(); g.globalAlpha = ga; g.font = `900 46px ${FONT}`; g.fillStyle = '#7fe3ff'; g.textAlign = 'left'; g.fillText('+1.0 s', X + 80, Y0 - 40); g.restore(); }
  // the real glass: slips at 1.5, caught at 1.75 and held
  const rk = smoother(ramp(u, 1.5, 1.75)), ry = Y0 + 90 * rk;
  glass(g, X + 10 * rk, ry, '#ffffff', 1, false);
}
function rps(g, t, k, u) {
  H.panel(g, 110, 380, 860, 640);
  const W3 = ['ROCK', 'PAPER', 'SCISSORS'], i = Math.floor(u * 6) % 3;
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 44px ${FONT}`;
  W3.forEach((w, j) => { g.fillStyle = j === i ? YELLOW : 'rgba(220,225,255,.45)'; g.fillText(w, 260 + j * 280, 470); });
  g.font = `700 40px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('WINS', 540, 600); g.fillText('LOSSES', 540, 900);
  g.font = `900 70px ${FONT}`; g.fillStyle = '#ff6f61'; g.fillText('0', 540, 965); g.restore();
  H.counter(g, t, t - u + .3, t - u + 2.8, 200, { y: 720, col: YELLOW, size: 150 });
}
function grow(g, t, k, u) {
  // a ring of seconds around his head
  g.save(); g.translate(540, 820); g.strokeStyle = 'rgba(127,227,255,.6)'; g.lineWidth = 6;
  const span = [1, 2, 10, 60][Math.min(3, Math.floor(Math.max(0, u - .4) / .8))];
  g.beginPath(); g.arc(0, 0, 300, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, span / 60)); g.stroke(); g.restore();
}
const screen = (g, w, h, t) => {
  g.fillStyle = '#0d1428'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,90,90,.9)'; g.lineWidth = h * .02; for (let i = 0; i < 4; i++) { const x = ((t * .9 + i * .27) % 1) * w; g.beginPath(); g.moveTo(x, h * (.2 + i * .15)); g.lineTo(x + w * .12, h * (.2 + i * .15)); g.stroke(); }
  g.fillStyle = YELLOW; g.font = `900 ${h * .3}px ${FONT}`; g.textAlign = 'center'; g.fillText('#1', w / 2, h * .72); g.font = `900 ${h * .1}px ${FONT}`; g.fillStyle = '#fff'; g.fillText('WORLD RANK', w / 2, h * .9);
};

const R = reel({
  name: 'gelecek', D, screen, haloRGB: '127,227,255',
  hud: { label: 'SEES AHEAD', unit: ' S' },
  board: { lines: ['Q1  408', 'Q2  π/4', 'Q3  1867', 'Q4  OXYGEN', 'Q5  42', 'Q6  MARS'], note: 'ANSWERS WRITTEN · QUESTIONS NOT ASKED', tickFrom: .3, shockAt: 3.1 },
  beats: [
    { type: 'oda', say: ['L01'], pre: 1.0, reach: true, expr: 'smug', glow: .3, ov: catchScene, steps: [[0, 'DAY 1', 1]],
      caps: [[2.0, 3.4, ['You catch it', '*before it falls']]], cues: [[.5, 'whoosh2'], [1.1, 'kana'], [1.75, 'pop']] },
    { type: 'talk', say: ['L02'], left: 'smug', rightPose: 'shock', caps: [[.2, 'end', ['"How did you', '*do that?"']]] },
    { type: 'card', hit: true, say: ['L03'], post: .9, ov: (g, t, k, u) => H.title(g, t, [['WHAT IF YOU', '#fff', 96], ['COULD SEE', '#fff', 96], ['1 SECOND', YELLOW, 190], ['INTO THE FUTURE?', '#fff', 92]].map((l, i) => [l[0], t - u + .15 + i * .5, l[1], l[2]]), 560) },
    { type: 'card', say: ['L04'], ov: (g, t, k, u) => H.bars(g, t, 'FOR SCALE', t - u + .1, [['A BLINK', '0.1 s', 60, t - u + .3], ['YOUR REACTION', '0.25 s', 150, t - u + 1.9], ['YOUR HEAD START', '1 s', 600, t - u + 3.9, true]]),
      cues: [[.3, 'pop'], [1.9, 'pop'], [3.9, 'hit']] },
    { type: 'kafa', say: ['L05'], tight: true, expr: 'smug', caps: [[.6, 1.7, ['You see it', '*coming']], [1.7, 'end', ['You still', '*move']]] },
    { type: 'tahta', say: ['L06', ['L07', .2]], post: .5, caps: [[.2, 2.9, ['Answer before', '*the question']], [3.25, 'end', ['"I haven\'t', '*asked yet."']]], cues: [[3.1, 'sting']] },
    { type: 'card', say: ['L08'], post: .6, ov: rps, caps: [[.2, 'end', ['Rock, paper, scissors:', '*undefeated'], 1500]], cues: [[.3, 'ticks']] },
    { type: 'laptop', say: ['L09'], caps: [[.2, 1.9, ['Every shot', '*dodged']], [1.9, 'end', ['*Rank 1', 'in the world']]], cues: [[.6, 'kana'], [1.2, 'kana'], [1.8, 'kana']] },
    { type: 'kafa', say: ['L10'], post: .5, ov: grow, steps: [[.9, 'DAY 30', 2], [1.7, 'DAY 60', 10], [2.5, 'DAY 90', 60]],
      caps: [[.2, 'end', ['Then it', '*grows']]], cues: [[.9, 'tick'], [1.7, 'tick'], [2.5, 'hit']] },
    { type: 'talk', say: ['L11', ['L12', .1]], tight: true, left: 'down', rightPose: 'laugh', post: .4,
      caps: [[.2, 2.9, ['Every joke...', '*you know the ending']]], cues: [[3.0, 'boom']] },
    { type: 'pencere', len: 2.6, tight: true, caps: [[.3, 'end', ['Nothing', '*surprises you'], 1000]] },
    { type: 'card', say: ['L13'], post: 1.6, fade: true, ov: (g, t, k, u) => H.ending(g, t, { t0: t - u, top: 'TOMORROW:', big: '1 FULL DAY AHEAD', ask: 'DO YOU LOOK?', a: 'LOOK', b: 'CLOSE YOUR EYES' }),
      cues: [[1.6, 'pop'], [2.0, 'pop']] },
  ],
});
export const { NAME, FPS, DUR, SIZE, LINES, CUES, setup, frame, overlay } = R;
