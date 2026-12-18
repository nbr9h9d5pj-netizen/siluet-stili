// instagram_olcum.js: bir Reel'i tarayıcıda, gorsel.md ile aynı ölçülerle ölçer.
// Kullanım: reel sayfasını açın, bu dosyayı konsolda çalıştırın, sonra: await _go('REEL_KODU'); JSON.stringify(_sum); _per (saniye saniye: sn:parlaklık*100,kroma,ses dB,konuşma 0-9,kamera S/I/O/K|kesme)
// _A satırı: t,p5,p50,p95,karanlık%,parlak%,C50,C90,sıcak%,mor%,mavi%,silüet%,bantÜst,bantAlt,vinyet,keskinlik,fark,[dx,dy,ölçek,artık]
// _AU satırı (20 ms): t, tüm dB, <200 Hz dB, ~1 kHz dB, >5 kHz dB
window._offline = async (blob, step) => {
  window._done = false; window._prog = 0;
  // ---------- audio ----------
  const buf = await blob.arrayBuffer();
  const ac = new AudioContext();
  const audio = await ac.decodeAudioData(buf.slice(0));
  const sr = audio.sampleRate, len = audio.length;
  const render = async (type, freq, Q) => {
    const oc = new OfflineAudioContext(1, len, sr);
    const src = oc.createBufferSource(); src.buffer = audio;
    let node = src;
    if (type) { const f = oc.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (Q) f.Q.value = Q; src.connect(f); node = f; }
    node.connect(oc.destination); src.start();
    return (await oc.startRendering()).getChannelData(0);
  };
  const full = await render(null), low = await render('lowpass', 200), mid = await render('bandpass', 1000, 0.6), high = await render('highpass', 5000);
  const hop = Math.round(sr * 0.02); const AU = [];
  const db = (x, i) => { let s = 0; for (let k = i; k < i + hop && k < len; k++) s += x[k] * x[k]; return +(10 * Math.log10(s / hop + 1e-12)).toFixed(1); };
  for (let i = 0; i < len; i += hop) AU.push([+(i / sr).toFixed(2), db(full, i), db(low, i), db(mid, i), db(high, i)]);
  window._AU = AU;
  // ---------- video ----------
  const v = document.createElement('video'); v.muted = true; v.src = URL.createObjectURL(blob);
  Object.assign(v.style, { position: 'fixed', top: '0px', left: '0px', width: '443px', height: '788px', zIndex: 2147483647, objectFit: 'contain', background: '#000' });
  document.body.appendChild(v); window._v = v;
  await new Promise(r => v.addEventListener('loadeddata', r, { once: true }));
  const W = 72, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  const A = []; window._A = A; let prev = null;
  const lin = x => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
  const LUT = new Float32Array(256); for (let i = 0; i < 256; i++) LUT[i] = lin(i);
  const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  function measure(t) {
    g.drawImage(v, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data; const N = W * H;
    const Y = new Float32Array(N); const C = []; let warm = 0, purple = 0, blue = 0, sil = 0, dark = 0, bright = 0;
    for (let i = 0, p = 0; p < N; p++, i += 4) {
      const r = LUT[d[i]], gg = LUT[d[i + 1]], b = LUT[d[i + 2]];
      const X = 0.4124 * r + 0.3576 * gg + 0.1805 * b, Yy = 0.2126 * r + 0.7152 * gg + 0.0722 * b, Z = 0.0193 * r + 0.1192 * gg + 0.9505 * b;
      const fx = f(X / 0.9505), fy = f(Yy), fz = f(Z / 1.089);
      const L = 116 * fy - 16, a = 500 * (fx - fy), bb = 200 * (fy - fz);
      const ch = Math.hypot(a, bb); const h = (Math.atan2(bb, a) * 180 / Math.PI + 360) % 360;
      const yl = L / 100; Y[p] = yl; C.push(ch);
      if (yl < 0.06) dark++; if (yl > 0.8) bright++;
      if (yl < 0.12 && ch < 8) sil++;
      if (ch > 12) { if (h < 100 || h > 345) warm++; else if (h > 280) purple++; else if (h > 200) blue++; }
    }
    const ys = Array.from(Y).sort((x, y) => x - y); const cs = C.sort((x, y) => x - y);
    const q = (arr, p) => arr[Math.min(arr.length - 1, Math.floor(p * arr.length))];
    const rmax = o => { let m = 0; for (let k = o; k < o + W; k++) if (Y[k] > m) m = Y[k]; return m; };
    let top = 0; while (top < H / 3 && rmax(top * W) < 0.04) top++;
    let bot = 0; while (bot < H / 3 && rmax((H - 1 - bot) * W) < 0.04) bot++;
    const reg = (x0, y0, x1, y1) => { let s = 0, n = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { s += Y[y * W + x]; n++; } return s / Math.max(n, 1); };
    const cw = W / 6 | 0, chh = H / 6 | 0;
    const corner = (reg(0, top, cw, top + chh) + reg(W - cw, top, W, top + chh) + reg(0, H - bot - chh, cw, H - bot) + reg(W - cw, H - bot - chh, W, H - bot)) / 4;
    const center = reg(W / 3 | 0, H / 3 | 0, 2 * W / 3 | 0, 2 * H / 3 | 0);
    let lap = 0; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; lap += Math.abs(4 * Y[k] - Y[k - 1] - Y[k + 1] - Y[k - W] - Y[k + W]); }
    lap /= N;
    let diff = 0, mv = null;
    if (prev) {
      for (let p = 0; p < N; p++) diff += Math.abs(Y[p] - prev[p]); diff /= N;
      let best = 1e9, bx = 0, by = 0, bs = 1;
      for (const s of [0.97, 0.985, 1, 1.015, 1.03]) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        let e = 0, n = 0;
        for (let y = 8; y < H - 8; y += 3) for (let x = 6; x < W - 6; x += 3) {
          const sx = Math.round((x - W / 2) / s + W / 2 + dx), sy = Math.round((y - H / 2) / s + H / 2 + dy);
          if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
          e += Math.abs(Y[y * W + x] - prev[sy * W + sx]); n++;
        }
        e /= n; if (e < best) { best = e; bx = dx; by = dy; bs = s; }
      }
      mv = [bx, by, bs, +best.toFixed(4)];
    }
    prev = Y;
    A.push([+t.toFixed(3), +q(ys, .05).toFixed(3), +q(ys, .5).toFixed(3), +q(ys, .95).toFixed(3), +(dark / N * 100).toFixed(1), +(bright / N * 100).toFixed(1),
      +q(cs, .5).toFixed(1), +q(cs, .9).toFixed(1), +(warm / N * 100).toFixed(1), +(purple / N * 100).toFixed(1), +(blue / N * 100).toFixed(1), +(sil / N * 100).toFixed(1),
      top, bot, +(corner / Math.max(center, 1e-3)).toFixed(3), +lap.toFixed(4), +diff.toFixed(4), mv]);
  }
  const dur = v.duration;
  for (let t = 0; t < dur; t += step) {
    v.currentTime = t;
    await new Promise(r => v.addEventListener('seeked', r, { once: true }));
    measure(t); window._prog = t;
  }
  window._done = true;
};


window._agg = () => {
  const A = window._A, AU = window._AU;
  const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
  const col = i => A.map(r => r[i]);
  const dur = A[A.length - 1][0];
  // cuts: luma diff spike vs neighbours and motion residual high
  const cuts = [];
  for (let i = 1; i < A.length; i++) {
    const r = A[i]; if (!r[17]) continue;
    const res = r[17][3], d = r[16];
    const nb = med(A.slice(Math.max(1, i - 6), i).map(x => x[16]).concat([0.001]));
    if (res > 0.06 && d > 4 * nb && (cuts.length === 0 || r[0] - cuts[cuts.length - 1] > 0.3)) cuts.push(r[0]);
  }
  // camera classes on non-cut frames
  let st = 0, push = 0, pull = 0, pan = 0, n = 0;
  for (const r of A) { if (!r[17]) continue; const [dx, dy, s, res] = r[17]; if (res > 0.06) continue; n++; if (s > 1) push++; else if (s < 1) pull++; else if (dx || dy) pan++; else st++; }
  const box = A.filter(r => r[12] >= 3 && r[13] >= 3).length / A.length * 100;
  const sum = {
    dur: +dur.toFixed(1), samples: A.length,
    p5: med(col(1)), p50: med(col(2)), p95: med(col(3)), dark: med(col(4)), bright: med(col(5)),
    C50: med(col(6)), C90: med(col(7)), warm: med(col(8)), purple: med(col(9)), blue: med(col(10)), sil: med(col(11)),
    vign: med(col(14)), letterboxPct: +box.toFixed(1), barTop: med(col(12)), barBot: med(col(13)),
    cuts: cuts.length, cutsPer10s: +(cuts.length / dur * 10).toFixed(2), avgShot: +(dur / (cuts.length + 1)).toFixed(2),
    cam: { static: +(st / n * 100).toFixed(1), push: +(push / n * 100).toFixed(1), pull: +(pull / n * 100).toFixed(1), pan: +(pan / n * 100).toFixed(1) }
  };
  // audio: AU rows [t, full, low<200, band~1k, high>5k] dB, 20 ms
  const lv = AU.map(r => r[1]);
  const loud = pct(lv, 0.95), speechThr = loud - 15;
  const isV = r => r[1] > speechThr && r[3] > r[1] - 8;
  const vo = AU.filter(isV).length / AU.length * 100;
  let peaks = 0; for (let i = 3; i < AU.length - 3; i++) { const x = AU[i][3]; if (isV(AU[i]) && x >= AU[i - 1][3] && x >= AU[i + 1][3] && x - Math.min(AU[i - 3][3], AU[i + 3][3]) > 5) peaks++; }
  let pauses = [], run = 0;
  for (const r of AU) { if (r[1] < speechThr) run++; else { if (run * 0.02 >= 0.25) pauses.push(+(run * 0.02).toFixed(2)); run = 0; } }
  const gaps = AU.filter(r => r[1] < speechThr).map(r => r[1]);
  sum.audio = { loudP95: loud, voicedPct: +vo.toFixed(1), floorP10: pct(lv, 0.1), gapLevelMed: med(gaps.concat([-120])), sylPerSec: +(peaks / dur).toFixed(2), pausesPerMin: +(pauses.length / dur * 60).toFixed(1), pauseMed: med(pauses.concat([0])), lowMinusFull: med(AU.map(r => +(r[2] - r[1]).toFixed(1))), highMinusFull: med(AU.map(r => +(r[4] - r[1]).toFixed(1))) };
  window._sum = sum; window._cuts = cuts;
  // per-second line: t, luma50*100, C50, dB, voice%, cam code
  const per = [];
  for (let s = 0; s < Math.ceil(dur); s++) {
    const fr = A.filter(r => r[0] >= s && r[0] < s + 1); const au = AU.filter(r => r[0] >= s && r[0] < s + 1);
    if (!fr.length) continue;
    let code = '';
    const mv = fr.filter(r => r[17] && r[17][3] <= 0.06);
    const pu = mv.filter(r => r[17][2] > 1).length, pl = mv.filter(r => r[17][2] < 1).length, pn = mv.filter(r => r[17][2] == 1 && (r[17][0] || r[17][1])).length;
    code = pu > mv.length / 3 ? 'I' : pl > mv.length / 3 ? 'O' : pn > mv.length / 3 ? 'K' : 'S';
    const c = cuts.filter(t => t >= s && t < s + 1).length;
    per.push(`${s}:${Math.round(med(fr.map(r => r[2])) * 100)},${Math.round(med(fr.map(r => r[6])))},${au.length ? Math.round(med(au.map(r => r[1]))) : ''},${au.length ? Math.round(au.filter(isV).length / au.length * 9) : ''},${code}${c ? '|' + c : ''}`);
  }
  window._per = per;

};

window._go = async (code) => {
  document.querySelectorAll('video').forEach(x => { x.pause(); x.remove(); });
  const s = [...document.scripts].map(x => x.textContent).filter(t => t.includes('video_versions')).join('\n');
  let k = s.indexOf('"code":"' + code + '"'); if (k < 0) k = 0;
  // nearest video_versions to the code occurrence
  let best = -1, bd = 1e12; let i = -1;
  while ((i = s.indexOf('"video_versions":[', i + 1)) >= 0) { const d = Math.abs(i - k); if (d < bd) { bd = d; best = i; } }
  const seg = s.slice(best, s.indexOf(']', best));
  const url = JSON.parse('"' + seg.match(/"url":"(.*?)"/)[1] + '"');
  const r = await fetch(url); window._blob = await r.blob();
  window._t0 = Date.now();
  await window._offline(window._blob, 0.125);
  window._agg();
};
