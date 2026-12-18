// DUSUNCE : "What if you could hear every thought within 10 meters?" A vertical (9:16) Reel / Short, English voice-over.
// Built with stories/_kit/reel.js on the iq10v3 rules: power in action, a witness, the title by 8 s, the real number
// (~6,000 thoughts a day), the rule (you can't turn it off), daily wins, the price (what people really think), A/B.
import { reel, H, YELLOW, FONT, pop, smoother, ramp, clamp01, rng } from '/stories/_kit/reel.js';
const D = await (await fetch(new URL('./voice/sure.json', import.meta.url))).json();

// bubbles that pop in one after another: [[x, y, text, u0, opts], ...]
const bubbles = (list, fadeAt = 1e9) => (g, t, k, u) => list.forEach(([x, y, s, u0, o]) => H.bubble(g, x, y, s, pop(u, u0) * (1 - ramp(u, fadeAt, fadeAt + .3)), o));
// a crowd of thoughts (the city at night, the rule)
const CROWD = ['did I lock the door', 'so tired', 'he looks weird', 'pizza?', 'I miss her', 'rent is due', 'is it Monday', 'not again', 'lol', 'why me', 'hurry up', 'I hate this song'];
function crowd(g, t, k, u, n = 12, y0 = 380, y1 = 1180) {
  const R = rng(7);
  for (let i = 0; i < n; i++) { const x = 160 + R() * 760, y = y0 + R() * (y1 - y0), u0 = R() * 1.5; H.bubble(g, x, y - 10 * Math.sin(t + i), CROWD[i % CROWD.length], pop(u, u0) * .85, { size: 32, tail: [(R() - .5) * 80, 70] }); }
}
function interview(g, t, k, u) {
  H.panel(g, 110, 380, 860, 520);
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 40px ${FONT}`; g.fillStyle = '#cdd6ff'; g.fillText('JOB INTERVIEW · 10:00', 540, 450);
  g.font = `900 54px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText('"So, tell me about', 540, 560); g.fillText('yourself..."', 540, 630); g.restore();
  H.bubble(g, 540, 800, 'HIRE HIM.', pop(u, 1.4), { hot: true, size: 70, tail: [0, 80] });
}
const screen = (g, w, h, t) => {
  g.fillStyle = '#0d1428'; g.fillRect(0, 0, w, h); g.textAlign = 'right'; g.font = `900 ${h * .13}px ${FONT}`;
  g.fillStyle = '#3d7bff'; g.beginPath(); g.roundRect(w * .45, h * .12, w * .5, h * .22, h * .06); g.fill(); g.fillStyle = '#fff'; g.fillText('hey :)', w * .9, h * .27);
  const u = t % 4; if (u > 1) { g.textAlign = 'left'; g.fillStyle = '#2c3350'; g.beginPath(); g.roundRect(w * .05, h * .45, w * .55, h * .22, h * .06); g.fill(); g.fillStyle = YELLOW; g.fillText(u > 2 ? 'HEY!! 😊'.replace('😊', ':D') : '...', w * .1, h * .6); }
};

const R = reel({
  name: 'dusunce', D, screen, haloRGB: '200,170,255',
  hud: { label: 'RANGE', unit: ' M' },
  board: { lines: ['1)  B', '2)  x = 7', '3)  1453', '4)  H₂O', '5)  TRUE', '6)  π r²'], note: 'EXAM · 100 / 100', tickFrom: .5, shockAt: 4.0 },
  beats: [
    { type: 'kafa', say: ['L01'], tight: true, expr: 'surprised', flash: .2, halo: [.2, 2.5], steps: [[0, 'DAY 1', 10]],
      ov: bubbles([[300, 520, 'is he weird?', .3], [330, 760, 'I\'m so hungry', .9], [290, 1000, 'did I lock the door?', 1.5]]),
      caps: [[.2, 'end', ['Every thought', '*within 10 meters']]], cues: [[.3, 'pop'], [.9, 'pop'], [1.5, 'pop']] },
    { type: 'oda', len: 1.6, expr: 'o', ov: (g, t, k, u) => crowd(g, t, k, u, 9, 380, 900), caps: [[.3, 'end', ['*Every', 'thought']]], cues: [[.3, 'ticks']] },
    { type: 'talk', say: [['L02', .6]], left: 'smug', rightPose: 'shock', ov: bubbles([[790, 620, 'is he even listening?', .1]], .75),
      caps: [[.8, 'end', ['"You answered', '*my thought?"']]], cues: [[.2, 'pop']] },
    { type: 'card', hit: true, say: ['L03'], post: .9, ov: (g, t, k, u) => H.title(g, t, [['WHAT IF YOU HEARD', '#fff', 92], ['EVERY THOUGHT', YELLOW, 140], ['WITHIN', '#fff', 92], ['10 METERS?', YELLOW, 150]].map((l, i) => [l[0], t - u + .15 + i * .5, l[1], l[2]]), 540) },
    { type: 'card', say: ['L04'], ov: (g, t, k, u) => H.bars(g, t, 'THOUGHTS PER DAY', t - u + .1, [['ONE PERSON', '~6,000', 80, t - u + .4], ['A CLASSROOM', '~180,000', 260, t - u + 2.2], ['A BUSY STREET', 'MILLIONS', 800, t - u + 3.4, true]]),
      cues: [[.4, 'pop'], [2.2, 'pop'], [3.4, 'hit']] },
    { type: 'kafa', say: ['L05'], tight: true, post: .8, expr: 'tired', ov: (g, t, k, u) => crowd(g, t, k, u, 10, 380, 1250), caps: [[.5, 'end', ['You can\'t', '*turn it off']]] },
    { type: 'tahta', say: ['L06', ['L07', .3]], post: .5, ov: bubbles([[780, 470, 'answer is B, obviously', .6], [300, 470, 'x = 7...', 1.3]], 3.6),
      caps: [[.2, 3.7, ['The smartest kid', '*thinks loudly']], [3.8, 'end', ['"A perfect score...', '*again?"']]], cues: [[3.8, 'sting']] },
    { type: 'card', say: ['L08'], post: .6, ov: interview, caps: [[2.4, 'end', ['...so you', '*stop talking'], 1500]], cues: [[1.4, 'hit']] },
    { type: 'laptop', say: ['L09'], post: .4, ov: bubbles([[540, 520, 'I hope he texts me...', .2, { hot: true }]]), caps: [[1.8, 'end', ['For once,', '*you text first']]], cues: [[1.2, 'kana'], [2.4, 'kana']] },
    { type: 'talk', say: ['L10'], post: 1.6, left: 'smug', rightPose: 'hug', ov: bubbles([[790, 600, 'I just need his notes.', 1.6, { size: 44 }]]),
      caps: [[.2, 1.5, ['"My best friend,', '*man."']]], cues: [[1.6, 'boom']] },
    { type: 'pencere', say: ['L11'], tight: true, post: 2.2, ov: (g, t, k, u) => crowd(g, t, k, u, 12, 380, 900),
      caps: [[.2, 2.8, ['What they', '*really think']], [2.9, 'end', ['It', '*never stops'], 1080]] },
    { type: 'card', say: ['L13'], post: 1.6, fade: true, ov: (g, t, k, u) => H.ending(g, t, { t0: t - u, top: 'TOMORROW:', big: 'THE WHOLE CITY', ask: 'WHAT DO YOU DO?', a: 'KEEP IT', b: 'GIVE IT UP' }),
      cues: [[1.6, 'pop'], [2.0, 'pop']] },
  ],
});
export const { NAME, FPS, DUR, SIZE, LINES, CUES, setup, frame, overlay } = R;
