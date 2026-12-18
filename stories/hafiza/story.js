// HAFIZA : "What if you remembered every second of your life?" A vertical (9:16) Reel / Short, English voice-over.
// Built with stories/_kit/reel.js on the iq10v3 rules: power in action, a witness, the title by 8 s, the real number
// (the forgetting curve), the rule (you can't forget anything), daily wins that grow, the price, an A/B question.
import { reel, H, YELLOW, FONT, pop, smoother, ramp, clamp01 } from '/stories/_kit/reel.js';
const D = await (await fetch(new URL('./voice/sure.json', import.meta.url))).json();

// a film strip of memories running behind the title of his life
function strip(g, t, k, u) {
  const M = ['AGE 1', 'AGE 3', 'AGE 5', 'AGE 7', 'AGE 9', 'AGE 11', 'AGE 13', 'AGE 15', 'AGE 17'];
  g.save(); g.globalAlpha = pop(t, t - u + .3) * .9; const y = 470, x0 = 1100 - (u * 260) % 260 - 260 * 4;
  g.fillStyle = 'rgba(8,10,22,.85)'; g.fillRect(0, y - 110, 1080, 220);
  g.fillStyle = 'rgba(255,255,255,.25)'; for (let x = (-u * 260) % 60; x < 1080; x += 60) { g.fillRect(x, y - 100, 28, 16); g.fillRect(x, y + 84, 28, 16); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 38px ${FONT}`;
  M.forEach((m, i) => { const x = x0 + i * 260; if (x < -200 || x > 1280) return; g.fillStyle = 'rgba(120,150,230,.35)'; g.fillRect(x - 110, y - 70, 220, 140); g.fillStyle = '#e8ecff'; g.fillText(m, x, y); });
  g.restore();
}
const NAMES = [['MAYA', '555-0142'], ['DR. OKAFOR', '555-0199'], ['UNCLE RAY', '555-0117'], ['WIFI', 'B7#k9!qz'], ['LOCKER', '24-11-37'], ['JONAS', '555-0163']];
const screen = (g, w, h, t) => {
  g.fillStyle = '#0d1428'; g.fillRect(0, 0, w, h); const i = Math.floor(t * 2.6) % NAMES.length;
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `900 ${h * .2}px ${FONT}`; g.fillText(NAMES[i][0], w / 2, h * .45);
  g.fillStyle = YELLOW; g.font = `900 ${h * .16}px ${FONT}`; g.fillText(NAMES[i][1], w / 2, h * .72);
};
function quiz(g, t, k, u) {
  H.panel(g, 110, 380, 860, 560);
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 40px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('CORRECT ANSWERS IN A ROW', 540, 460); g.restore();
  H.counter(g, t, t - u + .2, t - u + 2.2, 40, { y: 640, col: YELLOW, size: 170 });
  H.counter(g, t, t - u + 2.2, t - u + 3.6, 1000000, { prefix: '$', y: 840, col: '#3ddc84', size: 110 });
}
// the night replay: a REC frame over the window
function replay(g, t, k, u) {
  const a = pop(t, t - u + .4) * (1 - ramp(u, 5.4, 5.7)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6; const x = 140, y = 420, w = 800, h = 520;
  for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.beginPath(); g.moveTo(cx, cy + dy * 60); g.lineTo(cx, cy); g.lineTo(cx + dx * 60, cy); g.stroke(); }
  g.fillStyle = Math.sin(t * 6) > 0 ? '#ff4d4d' : 'rgba(255,77,77,.3)'; g.beginPath(); g.arc(x + 50, y + 55, 14, 0, 7); g.fill();
  g.font = `900 40px ${FONT}`; g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('REPLAY', x + 80, y + 56);
  const items = ['AGE 12 · CLASS PRESENTATION', 'AGE 14 · "YOU TOO"', 'AGE 16 · WRONG NAME'], i = Math.min(2, Math.floor(u / 1.6));
  g.textAlign = 'center'; g.font = `900 50px ${FONT}`; g.fillStyle = YELLOW; g.fillText(items[i], 540, y + h / 2);
  g.font = `700 36px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('TONIGHT · 3:12 AM', 540, y + h - 50);
  g.restore();
}

const R = reel({
  name: 'hafiza', D, screen, haloRGB: '255,214,150',
  hud: { label: 'SECONDS REMEMBERED' },
  board: { lines: ['p.214 · l.6', 'p.37 · l.2', 'p.88 · l.19', 'p.301 · l.4', 'p.5 · l.11', 'p.162 · l.8'], note: 'FINAL EXAM · 100 / 100', tickFrom: .4, shockAt: 3.5 },
  beats: [
    { type: 'kafa', say: ['L01'], tight: true, expr: 'o', flash: .3, halo: [.2, 3.0], ov: strip, steps: [[0, 'AGE 17', 536112000]],
      caps: [[.2, 1.9, ['You remember', '*everything']], [1.9, 'end', ['Since the day', '*you were born']]], cues: [[.3, 'whoosh2']] },
    { type: 'oda', len: 1.6, typing: true, pile: [.1, 1.4], expr: 'smug', caps: [[.2, 'end', ['Read once.', '*Remembered.']]], cues: [[.4, 'ticks']] },
    { type: 'talk', say: ['L02'], left: 'smug', rightPose: 'shock', caps: [[.2, 'end', ['"You read that', '*one time?"']]] },
    { type: 'card', hit: true, say: ['L03'], post: .9, ov: (g, t, k, u) => H.title(g, t, [['WHAT IF YOU', '#fff', 96], ['REMEMBERED', '#fff', 104], ['EVERY SECOND', YELLOW, 150], ['OF YOUR LIFE?', '#fff', 100]].map((l, i) => [l[0], t - u + .15 + i * .5, l[1], l[2]]), 560) },
    { type: 'card', say: ['L04'], ov: (g, t, k, u) => H.bars(g, t, 'THE FORGETTING CURVE', t - u + .1, [['MOST PEOPLE, 1 DAY LATER', '~50%', 400, t - u + .4], ['MOST PEOPLE, 1 WEEK LATER', '~25%', 200, t - u + 2.2], ['YOU, FOREVER', '100%', 800, t - u + 4.0, true]]),
      cues: [[.4, 'pop'], [2.2, 'pop'], [4.0, 'hit']] },
    { type: 'kafa', say: ['L05'], tight: true, expr: 'tired', caps: [[.6, 1.9, ['Remember:', '*everything']], [1.9, 'end', ['Forget:', '*nothing']]] },
    { type: 'tahta', say: ['L06', ['L07', .2]], post: .5, caps: [[.2, 3.5, ['Quote the book.', '*Page included.']], [3.55, 'end', ['"Correct.', '*Again."']]], cues: [[3.4, 'sting']] },
    { type: 'laptop', say: ['L08'], caps: [[.2, 2.6, ['Every name,', '*every number']], [2.6, 'end', ['You never', '*ask twice']]], cues: [[.6, 'kana'], [1.2, 'kana'], [1.8, 'kana']] },
    { type: 'card', say: ['L09'], post: .6, ov: quiz, steps: [], caps: [[.2, 'end', ['A quiz show:', '*one million'], 1500]], cues: [[.3, 'ticks'], [2.2, 'hit']] },
    { type: 'talk', say: ['L10'], left: 'smug', rightPose: 'hug', post: .5, caps: [[.2, 'end', ['"My birthday?', '*From fifth grade?"']]], cues: [[.3, 'shimmer']] },
    { type: 'pencere', say: ['L11'], tight: true, post: 2.2, ov: replay, caps: [[.2, 5.4, ['Every', '*embarrassing moment']], [5.5, 'end', ['You can\'t', '*forget'], 1000]], cues: [[.4, 'boom']] },
    { type: 'card', say: ['L13'], post: 1.6, fade: true, ov: (g, t, k, u) => H.ending(g, t, { t0: t - u, top: 'TOMORROW:', big: 'DELETE 1 MEMORY?', ask: 'WHAT DO YOU DO?', a: 'DELETE ONE', b: 'KEEP THEM ALL' }),
      cues: [[1.6, 'pop'], [2.0, 'pop']] },
  ],
});
export const { NAME, FPS, DUR, SIZE, LINES, CUES, setup, frame, overlay } = R;
