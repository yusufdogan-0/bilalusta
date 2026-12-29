// ---------- 6a: HAZİRAN / Bisiklet ----------
function bike(x, y, R, rot, p, col, acc) {
  const P = (a, b) => [x + a * R, y + b * R]; const L = (A, B, w, k = 1) => { c.lineCap = 'round'; line(...P(...A), ...P(...B), col, w * R, k); c.lineCap = 'butt'; };
  [[0, 0], [2.95, 0]].forEach(([a, b], i) => {
    const [wx, wy] = P(a, b), q = clamp(p * 1.6 - i * .25);
    c.strokeStyle = col; c.lineWidth = R * .02; for (let k = 0; k < 14; k++) { const an = rot + k * TAU / 14; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(an) * R * .92 * q, wy + Math.sin(an) * R * .92 * q); c.stroke(); }
    c.lineWidth = R * .1; c.beginPath(); if (q >= 1) c.arc(wx, wy, R * .95, 0, TAU); else c.arc(wx, wy, R * .95, -Math.PI / 2, -Math.PI / 2 + TAU * q); c.stroke();
    crescent(wx, wy, R * .56 * q, acc, 1, rot); circ(wx, wy, R * .075 * q, col);
  });
  const q = clamp(p * 1.8 - .7), f = E.out(q); if (f <= 0) return;
  const bb = [1.25, .18], sc = [.86, -1.32], ht = [2.34, -1.42], hb = [2.45, -1.1];
  L([0, 0], bb, .09, f); L([0, 0], sc, .075, f); L(bb, sc, .11, f); L(sc, ht, .1, f); L(bb, hb, .12, f); L(ht, hb, .13, f); L(hb, [2.95, 0], .09, f);
  L(sc, [.76, -1.66], .075, f); L([.5, -1.7], [1.06, -1.7], .13, f); L(ht, [2.28, -1.72], .08, f); L([2.28, -1.72], [2.68, -1.78], .09, f);
  c.strokeStyle = col; c.lineWidth = R * .09; c.lineCap = 'round'; c.beginPath(); c.arc(x + 2.68 * R, y - 1.56 * R, R * .22, -Math.PI / 2, lerp(-Math.PI / 2, Math.PI * .6, f)); c.stroke(); c.lineCap = 'butt';
  const cr = rot * .55; circ(...P(...bb), R * .2 * f, col); circ(...P(...bb), R * .1 * f, acc);
  for (const s of [0, Math.PI]) { const e = [bb[0] + Math.cos(cr + s) * .42 * f, bb[1] + Math.sin(cr + s) * .42 * f]; L(bb, e, .07); L([e[0] - .14, e[1]], [e[0] + .14, e[1]], .08, f); }
}
function sBike(t) {
  const a = 20, u = t - a; fill(INK); dotGrid();
  hud(t, a + .05, 5, PAPER, INK, LIME, 4);
  const s = fit('BİSİKLET', 920, 'ArcCond');
  rise('14 Haziran', 80, 446, 58, 'ArcNorm', PAPER, pr(t, a + .2, .4));
  riseChars('BİSİKLET', 80, 470 + s * .94, s, 'ArcCond', PAPER, t, a + .1, { stagger: .025 });
  riseChars('TURU', 80, 470 + s * 1.84, s, 'ArcCond', LIME, t, a + .28, { stagger: .03 });
  const w2 = tw('TURU', s, 'ArcCond'); rise('13. kez', 110 + w2, 470 + s * 1.84, 96, 'ArcNorm', PAPER, pr(t, a + .55, .45), { ls: -2 });
  const out = pr(t, a + 1.55, .5, E.inQ), R = 196, xx = lerp(-900, 250, pr(t, a - .05, .95, E.outQ)) + u * 26 + out * 1300;
  const y = 1390;
  // yol
  c.fillStyle = PAPER; c.fillRect(0, y + R + 10, W, 8);
  for (let i = 0; i < 9; i++) { const v = 900, x = ((i * 190 - u * v) % 1710 + 1710) % 1710 - 200; c.fillStyle = GREEN; c.fillRect(x, y + R + 60, 110, 12); }
  for (let i = 0; i < 7; i++) { const r = rng(i + 90), yy = y - 330 + r() * 500, ll = 120 + r() * 260, x = W + 200 - ((u * (1700 + r() * 900) + r() * 1600) % 1900); c.globalAlpha = .5; c.fillStyle = i % 2 ? LIME : MINT; c.fillRect(x, yy, ll, 5); c.globalAlpha = 1; }
  bike(xx, y, R, (xx + u * 900) / R, pr(t, a - .05, .9, E.out), PAPER, LIME);
}

// ---------- 6b: 300+ bisikletli ----------
let DOTS;
function buildDots() {
  const cv = mk(1080, 700); let f; onto(cv, () => { f = fit('300+', 920, 'ArcCond'); const w = tw('300+', f, 'ArcCond'); T('300+', (1080 - w) / 2, 560, f, 'ArcCond', '#fff'); });
  const d = cv.getContext('2d').getImageData(0, 0, 1080, 700).data, ins = (x, y) => x >= 0 && y >= 0 && x < 1080 && y < 700 && d[((y | 0) * 1080 + (x | 0)) * 4 + 3] > 128;
  // 300 noktayı rakam şekline eşit dağıt (Lloyd)
  const r = rng(77), px = []; for (let y = 0; y < 700; y += 4) for (let x = 0; x < 1080; x += 4) if (ins(x, y)) px.push([x, y]);
  let pts = Array.from({ length: 300 }, () => px[Math.floor(r() * px.length)].slice());
  for (let it = 0; it < 26; it++) { const ac = pts.map(() => [0, 0, 0]); for (const p of px) { let b = 0, bd = 1e9; for (let i = 0; i < 300; i++) { const dx = p[0] - pts[i][0], dy = p[1] - pts[i][1], q = dx * dx + dy * dy; if (q < bd) { bd = q; b = i; } } ac[b][0] += p[0]; ac[b][1] += p[1]; ac[b][2]++; } pts = pts.map((p, i) => ac[i][2] ? [ac[i][0] / ac[i][2], ac[i][1] / ac[i][2]] : p); }
  DOTS = pts.map((p, i) => ({ tx: p[0], ty: p[1] + 400, s: i / 300, lat: (r() - .5) * 2, v: .9 + r() * .25, col: [LIME, PAPER, GREEN, LIME][Math.floor(r() * 4)], dl: r() }));
}
function route(q) { // kıvrılan rota, q: 0..1 (ekran üstünden altına)
  const y = lerp(700, 2060, q), x = 540 + Math.sin(q * Math.PI * 2.6 + .4) * 330 * (.65 + .35 * Math.sin(q * 5)); return [x, y];
}
function routeN(q) { const A = route(q - .004), B = route(q + .004), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; }
function sRiders(t) {
  const a = 22, u = t - a; fill(INK); dotGrid(); hud(t, a - 1, 5, PAPER, INK, LIME);
  const m0 = a + 1.85, mg = pr(t, m0, .1);
  // rota
  const rp = pr(t, a - .1, .8, E.out), fade = 1 - pr(t, m0, .5);
  c.save(); c.globalAlpha = fade; for (const [w, col] of [[158, '#39423c'], [146, '#141816']]) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (let q = -.05; q <= 1.05 * rp; q += .01) { const p = route(q); q <= -.045 ? c.moveTo(...p) : c.lineTo(...p); } c.stroke(); }
  c.setLineDash([26, 26]); c.lineDashOffset = 0; c.strokeStyle = '#4a554e'; c.lineWidth = 4; c.stroke(); c.setLineDash([]); c.lineCap = 'butt'; c.restore();
  c.globalAlpha = fade; rise('Her nokta', 80, 470, 96, 'ArcNorm', PAPER, pr(t, a + .15, .45), { ls: -2 });
  rise('bir bisikletli.', 80, 572, 96, 'ArcNorm', LIME, pr(t, a + .3, .45), { ls: -2 }); c.globalAlpha = 1;
  DOTS.forEach(d => {
    const q = (u * .62 * d.v + .12 - d.s * .92); const [rx, ry] = route(q), [nx, ny] = routeN(q);
    let x = rx + nx * d.lat * 52, y = ry + ny * d.lat * 52, R = 11;
    const p = pr(t, m0 + d.dl * .28, .75, E.ioQ);
    if (q < -.05 && p <= 0) return;
    if (q < -.05) { x = 540 + d.lat * 500; y = -60; }
    const b = beatPulse(t) * (p >= 1 ? 1 : 0);
    x = lerp(x, d.tx, p); y = lerp(y, d.ty, p) ; R = lerp(11, 13, p) * (1 + .16 * b);
    circ(x, y, R, p > .5 && t > m0 + .5 ? (d.col === GREEN ? GREEN : d.col) : d.col);
  });
  rise('bisikletli,', 78, 1110, 104, 'ArcNorm', PAPER, pr(t, m0 + .4, .4), { ls: -3 });
  rise('81 ille aynı anda', 78, 1224, 104, 'ArcNorm', LIME, pr(t, m0 + .5, .4), { ls: -3 });
  rise('pedal çevirdi.', 78, 1338, 104, 'ArcNorm', LIME, pr(t, m0 + .6, .4), { ls: -3 });
}

// ---------- 7: HAZİRAN / Voleybol ----------
function ball(x, y, R, rot, a = PAPER, b = INK) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = a; c.fill(); c.clip();
  c.strokeStyle = b; c.lineWidth = R * .07; const q = R * .92;
  const pan = k => { const an = k * TAU / 3, px = Math.cos(an) * q, py = Math.sin(an) * q; c.beginPath(); c.arc(px, py, q, 0, TAU); c.fillStyle = a; c.fill(); c.stroke(); for (const f of [.68, .36]) { c.beginPath(); c.arc(px + Math.cos(an) * q * .1, py + Math.sin(an) * q * .1, q * f, 0, TAU); c.stroke(); } };
  pan(0); pan(1); pan(2); c.beginPath(); c.arc(Math.cos(2 * TAU / 3) * q, Math.sin(2 * TAU / 3) * q, q, 0, TAU); c.clip(); pan(0); c.restore();
  c.strokeStyle = b; c.lineWidth = R * .08; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
}
const CX = 540, CY = 1180, CW = 640, CH = 960; // saha
const HITS = [[26.3, 300, -430], [26.75, -120, 330], [27.25, 40, 90], [27.75, -170, 60], [28.0, 150, -300], [28.35, 60, -60]];
function sVoley(t) {
  const a = 26; fill(GREEN); hud(t, a - 1, 5, PAPER, GREEN, LIME);
  const s = fit('VOLEYBOL', 920, 'ArcCond');
  riseChars('VOLEYBOL', 80, 384 + s * .72, s, 'ArcCond', PAPER, t, a + .05, { stagger: .025 });
  const p = i => pr(t, a + .1 + i * .06, .55, E.io);
  c.save(); c.translate(CX, CY); const z = lerp(1, 1.12, pr(t, 27.6, .5, E.io)); c.scale(z, z); c.rotate(lerp(-.05, .03, pr(t, a, 2.5, E.lin)));
  c.fillStyle = DEEP; const q = pr(t, a - .05, .5); c.fillRect(-CW / 2 * q, -CH / 2, CW * q, CH);
  const l = CW / 2, m = CH / 2;
  line(-l, -m, l, -m, PAPER, 8, p(0)); line(l, -m, l, m, PAPER, 8, p(1)); line(l, m, -l, m, PAPER, 8, p(2)); line(-l, m, -l, -m, PAPER, 8, p(3));
  line(-l, -160, l, -160, 'rgba(247,249,241,.6)', 5, p(4)); line(l, 160, -l, 160, 'rgba(247,249,241,.6)', 5, p(4));
  line(-l - 46, 0, l + 46, 0, LIME, 14, p(5));
  const team = [[-180, 70], [20, 80], [190, 100], [-190, 330], [0, 380], [180, 300]];
  team.forEach(([x, y], i) => {
    const e = pr(t, a + .3 + i * .05, .4, E.back), w = Math.sin(t * 3 + i) * 14, hit = HITS.reduce((k, h) => k + (Math.hypot(h[1] - x, h[2] - y) < 100 ? Math.max(0, 1 - Math.abs(t - h[0]) * 5) : 0), 0);
    circ(x + w, y + Math.cos(t * 2.4 + i) * 12, 34 * e * (1 + .3 * hit), LIME); crescent(x + w, y + Math.cos(t * 2.4 + i) * 12, 19 * e * (1 + .3 * hit), INK);
    circ(-x - w, -y - Math.sin(t * 2.2 + i * 2) * 12, 34 * e, PAPER);
  });
  // top
  let k = 0; while (k < HITS.length - 1 && t > HITS[k + 1][0]) k++;
  if (t > a + .3) {
    const A = HITS[Math.min(k, HITS.length - 2)], B = HITS[Math.min(k, HITS.length - 2) + 1], f = clamp((t - A[0]) / (B[0] - A[0]));
    const hh = k === 3 ? .15 : k === 4 ? .6 : 1; const z = Math.sin(f * Math.PI) * hh, x = lerp(A[1], B[1], f), y = lerp(A[2], B[2], f);
    for (let g = 1; g < 9; g++) { const ff = clamp(f - g * .035), zz = Math.sin(ff * Math.PI) * hh; c.globalAlpha = .3 * (1 - g / 9); circ(lerp(A[1], B[1], ff), lerp(A[2], B[2], ff) - zz * 60, (24 + zz * 26) * (1 - g / 12), LIME); c.globalAlpha = 1; }
    c.globalAlpha = .35; circ(x + z * 40, y + z * 50, 24, INK); c.globalAlpha = 1;
    if (t < 28.36) ball(x, y - z * 60, 24 + z * 26, t * 6);
    const im = t - 28.0; if (im > 0 && im < .5) { c.strokeStyle = LIME; c.lineWidth = 14 * (1 - im * 2); c.beginPath(); c.arc(150, -300, 40 + E.out(im * 2) * 260, 0, TAU); c.stroke(); }
  }
  c.restore();
  const g = pr(t, 28.3, .42, E.in); if (g > 0) ball(lerp(590, 540, g), lerp(1100, 960, g), lerp(40, 1650, g), t * 5, LIME, g > .7 ? LIME : INK);
}
function sSkor(t) {
  const a = 28.72; fill(LIME); hud(t, a - 2, 5, INK, LIME, GREEN);
  rise('21 Haziran finali', 80, 468, 66, 'ArcNorm', INK, pr(t, a, .35), { ls: -1 });
  // skor tabelası: 0–0, 1–0, 2–0
  const n = t < 29.25 ? 0 : t < 29.75 ? 1 : 2, tn = [a, 29.25, 29.75][n], f = pr(t, tn, .28, E.out);
  const box = (x, dg, prev, fl) => {
    c.fillStyle = INK; rr(x, 560, 405, 620, 26); c.fill(); c.save(); rr(x, 560, 405, 620, 26); c.clip();
    const fs = 640, col = fl ? LIME : PAPER; const dw = tw(dg, fs, 'ArcCond');
    if (f < 1 && fl) T(prev, x + 202 - tw(prev, fs, 'ArcCond') / 2, 1090 + f * 640, fs, 'ArcCond', col);
    T(dg, x + 202 - dw / 2, fl ? 1090 - (1 - f) * 640 : 1090, fs, 'ArcCond', col); c.restore(); c.fillStyle = LIME; c.fillRect(x, 866, 405, 6);
  };
  const pop = 1 + .05 * Math.exp(-(t - tn) * 9); c.save(); c.translate(540, 870); c.scale(pop, pop); c.translate(-540, -870);
  box(80, String(n), String(Math.max(0, n - 1)), n > 0); box(595, '0', '0', false); c.fillStyle = INK; c.fillRect(506, 852, 68, 34); c.restore();
  const s = fit('ŞAMPİYON', 920, 'ArcCond');
  riseChars('ŞAMPİYON', 80, 1200 + s * .84, s, 'ArcCond', INK, t, 29.75, { stagger: .025, dur: .4 });
  if (t > 29.75) { // konfeti
    const u = t - 29.75, r = rng(21); for (let i = 0; i < 80; i++) { const an = -Math.PI * (.1 + r() * .8), v = 900 + r() * 1500, x = 540 + Math.cos(an) * v * u * (1 - u * .25), y = 900 + Math.sin(an) * v * u + 1700 * u * u, w = 16 + r() * 26; c.save(); c.translate(x, y); c.rotate(r() * 6 + u * (r() - .5) * 20); c.scale(1, Math.cos(u * (6 + r() * 8))); c.fillStyle = [GREEN, INK, PAPER, DEEP][i % 4]; if (i % 5) c.fillRect(-w / 2, -w / 3, w, w * .66); else crescent(0, 0, w * .7, GREEN); c.restore(); }
  }
  rise('Yeşilay takımı!', 80, 1200 + s * .84 + 150, 92, 'ArcNorm', DEEP, pr(t, 30.0, .4), { ls: -2 });
}

// ---------- 8: EYLÜL / Bir tıkla başlar ----------
function cursor(x, y, s, press) {
  c.save(); c.translate(x, y); c.scale(s * (1 - press * .16), s * (1 - press * .16)); c.beginPath(); [[0, 0], [0, 88], [21, 69], [36, 102], [52, 95], [37, 62], [66, 62]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath();
  c.lineJoin = 'round'; c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); c.fillStyle = PAPER; c.fill(); c.restore();
}
const WIN = (() => { const r = rng(31), a = []; let tt = 32.02; for (let i = 0; i < 64; i++) { const w = 330 + r() * 330; a.push({ t: tt, x: 60 + r() * (W - w - 40) - 30, y: 330 + r() * 1300 - 60, w, h: w * (.55 + r() * .3), k: Math.floor(r() * 4), s: r() }); tt += lerp(.16, .012, Math.min(1, i / 34)); } a[0].x = 200; a[0].y = 900; return a; })();
function win(w, t) {
  const p = pr(t, w.t, .22, E.back); if (p <= 0) return;
  c.save(); c.translate(w.x + w.w / 2, w.y + w.h / 2); c.scale(p, p); c.translate(-w.w / 2, -w.h / 2);
  const [bg, hd, el] = [[PAPER, INK, '#c9cec4'], ['#1d211f', LIME, '#454c47'], [LIME, INK, 'rgba(8,9,10,.35)'], ['#D9DDD2', '#59605a', '#aab0a6']][w.k];
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(14, 16, w.w, w.h); c.fillStyle = bg; c.fillRect(0, 0, w.w, w.h); c.fillStyle = hd; c.fillRect(0, 0, w.w, 42);
  c.fillStyle = bg; for (let i = 0; i < 3; i++) c.fillRect(w.w - 32 - i * 28, 14, 14, 14);
  const r = rng(Math.floor(w.s * 1e6)); c.fillStyle = el; for (let y = 74; y < w.h - 90; y += 32) c.fillRect(28, y, (w.w - 56) * (.4 + r() * .6), 14);
  c.fillStyle = hd; c.fillRect(28, w.h - 66, w.w * .36, 40); c.restore();
}
function sTik(t) {
  const a = 31; fill(INK); dotGrid();
  const s1 = fit('BİR TIKLA', 920, 'ArcCond');
  const press = Math.max(0, 1 - Math.abs(t - 32) * 9);
  const sweep = pr(t, 33.95, .7, E.io), clean = t > 34.05;
  if (sweep < 1) {
    hud(t, a + .05, 8, PAPER, INK, LIME, 5);
    riseChars('BİR TIKLA', 80, 400 + s1 * .8, s1, 'ArcCond', PAPER, t, a + .05, { stagger: .02, dur: .4 });
    riseChars('BAŞLAR,', 80, 400 + s1 * 1.72, s1, 'ArcCond', LIME, t, a + .22, { stagger: .02, dur: .4 });
    // buton
    const bp = pr(t, a + .2, .4, E.back), bs = (1 - press * .08) * bp; c.save(); c.translate(540, 1270); c.scale(bs, bs); c.fillStyle = PAPER; rr(-290, -96, 580, 192, 96); c.fill(); T('TIKLA', 0, 46, 130, 'ArcCond', INK, { align: 'center' }); c.restore();
    const rp = t - 32; if (rp > 0 && rp < .6) { c.strokeStyle = LIME; c.lineWidth = 26 * (1 - rp / .6); c.beginPath(); c.arc(600, 1290, E.out(rp / .6) * 900, 0, TAU); c.stroke(); }
    const sh = t > 32.5 ? (t - 32.5) * 7 : 0, r = rng(Math.floor(t * 30)); c.save(); c.translate((r() - .5) * sh, (r() - .5) * sh);
    WIN.forEach(w => win(w, t)); c.restore();
    const g = pr(t, 32.95, .22, E.back);
    if (g > 0) { const s2 = fit('GERÇEĞE', 840, 'ArcCond'), s3 = fit('DÖNÜŞÜR.', 840, 'ArcCond'); c.save(); c.translate(540, 1040); c.scale(lerp(1.6, 1, g), lerp(1.6, 1, g)); c.globalAlpha = clamp(g * 2); c.fillStyle = INK; c.fillRect(-490, -390, 980, 640); c.strokeStyle = LIME; c.lineWidth = 10; c.strokeRect(-490, -390, 980, 640); T('GERÇEĞE', -420, -370 + s2 * 1.0, s2, 'ArcCond', PAPER); T('DÖNÜŞÜR.', -420, -370 + s2 * 1.0 + s3 * 1.08, s3, 'ArcCond', LIME); c.restore(); }
    const cp = pr(t, a + .3, .65, E.io); if (t < 33) cursor(lerp(1150, 600, cp), lerp(1750, 1290, cp), 1.7, press);
  }
  if (clean) { // hilal ekranı süpürür
    const X = lerp(-1250, 2100, sweep), R = 1150;
    c.save(); c.beginPath(); c.rect(-10, 0, X + 10, H); c.clip(); fill(GREEN); hud(t, a, 8, PAPER, GREEN, LIME);
    const q = 'ArcCond', f1 = fit('OYUNA', 920, q), f2 = fit('GELME.', 920, q);
    riseChars('OYUNA', 80, 400 + f1 * .74, f1, q, PAPER, t, 34.25, { stagger: .03, dur: .4 }); riseChars('GELME.', 80, 400 + f1 * .74 + f2 * .84, f2, q, LIME, t, 34.35, { stagger: .03, dur: .4 });
    const y0 = 400 + f1 * .74 + f2 * .84 + 110;
    rise('Sanal bahis ve kumara karşı', 80, y0, 64, 'ArcNorm', PAPER, pr(t, 34.45, .4), { ls: -1 }); rise('23 Eylül’de kampüsteydik.', 80, y0 + 82, 64, 'ArcNorm', PAPER, pr(t, 34.55, .4), { ls: -1 });
    { // TIKLA -> TIKLAMA
      const p1 = pr(t, 34.7, .4, E.back), p2 = pr(t, 35.2, .35, E.back), F = 170, w1 = tw('TIKLA', F, q), w2 = tw('MA', F, q), pw = 150 + w1 + (w2 + 6) * p2, yb = y0 + 330;
      if (p1 > 0) { c.save(); c.translate(80, yb); c.scale(p1, p1); c.fillStyle = PAPER; rr(0, -120, pw, 240, 120); c.fill(); c.beginPath(); c.roundRect(0, -120, pw, 240, 120); c.clip(); T('TIKLA', 75, 59, F, q, INK); if (p2 > 0) T('MA', 75 + w1 + 6, 59 + (1 - p2) * 200, F, q, GREEN); c.restore(); }
    }
    c.restore();
    if (sweep < 1) { c.save(); crescent(X - R * .55, 960, R, LIME, 1, Math.PI); c.restore(); }
  }
}

// ---------- 9: KASIM / Yaşam Merkezi ----------
const U = 240, C30 = Math.cos(Math.PI / 6), S30 = .5;
const iso = (x, y, z) => [540 + (x - y) * C30 * U, 1090 + (x + y - 2) * S30 * U - z * U];
const ROOMS = [ // x,y,h,renk üst/sol/sağ, yazı
  { x: 0, y: 0, h: .8, c: [LIME, '#9DBB0E', '#7F990A'], l: ['BECERİ', 'ATÖLYESİ'], ink: INK, t: 37.5 },
  { x: 1, y: 0, h: .55, c: [GREEN, '#007A3B', '#005F2E'], l: ['SPOR', 'KULÜBÜ'], ink: PAPER, t: 38 },
  { x: 0, y: 1, h: .55, c: [PAPER, '#C3CABD', '#9FA79A'], l: ['PSİKOLOJİK', 'DESTEK'], ink: INK, t: 38.5 },
  { x: 1, y: 1, h: .3, c: [LIME, '#9DBB0E', '#7F990A'], l: ['KAFE'], ink: INK, t: 39 } ];
function sMerkez(t) {
  const a = 36; fill(FOREST); dotGrid('rgba(127,214,164,.16)', 36); hud(t, a + .05, 10, PAPER, FOREST, LIME, 8);
  const s = fit('YAŞAM', 920, 'ArcCond'), s2 = fit('MERKEZİ', 920, 'ArcCond'), K = .62;
  rise('Yeşilay', 80, 448, 66, 'ArcNorm', PAPER, pr(t, a + .2, .4), { ls: -1 });
  { const f = fit('YAŞAM MERKEZİ', 920, 'ArcCond'); riseChars('YAŞAM', 80, 448 + f * .92, f, 'ArcCond', LIME, t, a + .1, { stagger: .025 }); riseChars('MERKEZİ', 1000 - tw('MERKEZİ', f, 'ArcCond'), 448 + f * .92, f, 'ArcCond', PAPER, t, a + .25, { stagger: .025 }); }
  const lp = i => pr(t, a + .35 + i * .08, .5, E.io), g = .04, dy = 100; c.save(); c.translate(0, dy);
  // plan + ölçü çizgileri
  const seg = (A, B, i, col = PAPER, w = 5) => line(...iso(...A), ...iso(...B), col, w, lp(i));
  for (let k = 0; k <= 2; k++) { seg([0, k, 0], [2, k, 0], k); seg([k, 0, 0], [k, 2, 0], k + 2); }
  const da = pr(t, a + .7, .5, E.io); [[[-.0, 2.22, 0], [2, 2.22, 0]], [[2.22, 0, 0], [2.22, 2, 0]]].forEach(([A, B]) => { line(...iso(...A), ...iso(...B), MINT, 3, da); [A, B].forEach(P => { const p = iso(...P); circ(p[0], p[1], 7 * da, MINT); }); });
  ROOMS.forEach(r => {
    const h = r.h * pr(t, r.t - .08, .5, E.back); if (h <= 0.001) return; const x0 = r.x + g, y0 = r.y + g, x1 = r.x + 1 - g, y1 = r.y + 1 - g;
    poly([iso(x0, y1, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x0, y1, h)], r.c[1]); poly([iso(x1, y0, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x1, y0, h)], r.c[2]);
    poly([iso(x0, y0, h), iso(x1, y0, h), iso(x1, y1, h), iso(x0, y1, h)], r.c[0]);
    // pencereler
    if (h > .25) for (let k = 0; k < 4; k++) { const u0 = x0 + .12 + k * .19, on = ((Math.floor(t * 2) + k + r.x) % 3) ? 'rgba(247,249,241,.85)' : 'rgba(8,9,10,.35)'; poly([iso(u0, y1, h * .3), iso(u0 + .11, y1, h * .3), iso(u0 + .11, y1, h * .68), iso(u0, y1, h * .68)], on); poly([iso(x1, u0 - x0 + y0, h * .3), iso(x1, u0 - x0 + y0 + .11, h * .3), iso(x1, u0 - x0 + y0 + .11, h * .68), iso(x1, u0 - x0 + y0, h * .68)], on); }
    // üst yüzeye yazı (izometrik)
    const o = iso(x0, y1, h); c.save(); c.transform(C30, -S30, C30, S30, ...iso((x0 + x1) / 2 , (y0 + y1) / 2, h)); 
    const F = Math.min(...r.l.map(q => fit(q, U * .8, 'ArcCond')), 96), n = r.l.length; c.transform(1, 0, 0, 1, 0, 0);
    r.l.forEach((q, i) => T(q, 0, (i - (n - 1) / 2) * F * .92 + F * .35, F, 'ArcCond', r.ink, { align: 'center', a: pr(t, r.t + .12, .25) })); c.restore();
  });
  c.restore();
  // tabela hilali
  const f = pr(t, 39.5, .5, E.back); if (f > 0) { const b = iso(.16, .16, .8); const x = b[0], y = b[1] + dy; line(x, y, x, y - 90 * f, PAPER, 9); circ(x, y - 130 * f, 60 * f, PAPER); crescent(x, y - 130 * f, 40 * f, GREEN, 1, (1 - f) * 3); }
  rise('Kasım’da tanıttık.', 80, 1540, 74, 'ArcNorm', PAPER, pr(t, 39.5, .4), { ls: -2 });
  rise('Yunus Emre Kampüsü’ne geliyor.', 80, 1620, 58, 'ArcNorm', LIME, pr(t, 39.75, .4), { ls: -1 });
}

// ---------- 10: Özet kart destesi + duvar ----------
let THUMB = {};
function buildThumbs() {
  const S = { mart: [sMart, 10.35], orman: [sOrman, 12.6], neon: [sNeon, 16.2], marq: [sMarquee, 18.9], bike: [sBike, 21.2], dots: [sRiders, 25.5], voley: [sVoley, 27.4], skor: [sSkor, 30.3], tik: [sTik, 33.6], merkez: [sMerkez, 40.8], yil: [sYear, 7.4], ger: [sTik, 35.6] };
  for (const k in S) { const big = mk(W, H); onto(big, () => S[k][0](S[k][1])); const cv = mk(540, 760); onto(cv, () => { c.imageSmoothingQuality = 'high'; c.drawImage(big, 0, 340, 1080, 1520, 0, 0, 540, 760); }); THUMB[k] = cv; }
}
const YER = [['MEYDANDA,', 'mart', LIME, INK], ['ORMANDA,', 'orman', PAPER, INK], ['KAMPÜSTE,', 'neon', GREEN, PAPER], ['YOLDA,', 'bike', LIME, INK], ['FİLEDE,', 'voley', INK, LIME], ['EKRANDA:', 'tik', PAPER, INK]];
function sOzet(t) {
  const a = 42, i = clamp(Math.floor((t - a) / .5), 0, 5), u = t - a - i * .5, [w, , bg, fg] = YER[i]; fill(bg);
  const s = Math.min(330, fit(w.slice(0, -1), 880, 'ArcCond')); const p = pr(t, a + i * .5 - .02, .3);
  rise(w, 80, 560, s, 'ArcCond', fg, p);
  for (let k = 0; k <= i; k++) { const q = pr(t, a + k * .5 - .04, .32, E.outQ), r = rng(k + 3), rot = (r() - .5) * .16; c.save(); c.translate(540 + (r() - .5) * 60, 1110 + (r() - .5) * 40 + (1 - q) * 1300); c.rotate(rot + (1 - q) * .5); const z = 1.12; c.scale(z, z); c.fillStyle = INK; c.fillRect(-282, -392, 564, 784); c.drawImage(THUMB[YER[k][1]], -270, -380); c.restore(); }
}
const TXC = [['BAĞIMSIZLIK', 'ŞÖLENİ', LIME, INK], ['ÖĞRETMEN', 'KONFERANSI', GREEN, PAPER], ['BAĞIMLILIKLA', 'MÜCADELE SEMİNERİ', PAPER, INK]];
function txcard(x, y, w, h, [l1, l2, bg, fg]) { c.fillStyle = bg; c.fillRect(x, y, w, h); const f1 = fit(l1, w - 60, 'ArcCond'), f2 = fit(l2, w - 60, 'ArcCond'); T(l1, x + 30, y + h - 46 - f2 * .9, f1, 'ArcCond', fg); T(l2, x + 30, y + h - 40, f2, 'ArcCond', fg); crescent(x + 80, y + 84, 46, fg === INK ? GREEN : LIME); }
function sDuvar(t) {
  const a = 45, u = t - a; fill(INK); const z = lerp(2.6, 1, pr(t, a - .05, .8, E.outQ));
  c.save(); c.translate(540, 960); c.scale(z, z); c.rotate(-.05); c.translate(-540, -960);
  const keys = ['mart', 0, 'dots', 'neon', 'skor', 'bike', 1, 'ger', 'merkez', 'orman', 2, 'marq', 'voley', 'tik', 'yil'];
  const cw = 300, ch = 422, g = 20;
  for (let r = 0; r < 6; r++) for (let k = -2; k < 7; k++) { const x = k * (cw + g) + (r % 2 ? 1 : -1) * u * 70 - (r % 2) * 160 - 60, y = -290 + r * (ch + g), q = keys[(((k + 2) + r * 4) % keys.length)]; typeof q === 'number' ? txcard(x, y, cw, ch, TXC[q]) : c.drawImage(THUMB[q], x, y, cw, ch); }
  c.restore(); c.fillStyle = 'rgba(8,9,10,.35)'; c.fillRect(0, 0, W, H);
  const b = pr(t, a + .45, .45, E.ioQ), hh = 330 * b; c.fillStyle = LIME; c.fillRect(0, 940 - hh, W, hh * 2);
  if (b > .3) { c.save(); c.beginPath(); c.rect(0, 940 - hh, W, hh * 2); c.clip(); const s1 = fit('HEP', 920, 'ArcCond'), s2 = fit('SAHADAYDIK.', 920, 'ArcCond'); riseChars('HEP', 80, 860, 300, 'ArcCond', DEEP, t, a + .62); riseChars('SAHADAYDIK.', 80, 860 + 40 + s2 * .84, s2, 'ArcCond', INK, t, a + .75, { stagger: .02 }); c.restore(); }
}

// ---------- 11: 115 ----------
function s115(t) {
  const a = 47; fill(INK); dotGrid();
  rise('Yardıma mı ihtiyacın var?', 80, 400, 70, 'ArcNorm', PAPER, pr(t, a + .05, .4), { ls: -2 });
  const s = fit('DEĞİLSİN.', 920, 'ArcCond'); riseChars('YALNIZ', 80, 440 + s * .82, s, 'ArcCond', PAPER, t, a + .25, { stagger: .025 }); riseChars('DEĞİLSİN.', 80, 440 + s * 1.8, s, 'ArcCond', LIME, t, a + .4, { stagger: .025 });
  const y0 = 440 + s * 1.8 + 70, p = pr(t, a + .95, .5, E.outQ), hh = 1510 - y0;
  c.save(); c.beginPath(); c.rect(80, y0, 920 * p, hh); c.clip(); c.fillStyle = GREEN; c.fillRect(80, y0, 920, hh);
  for (let k = 0; k < 4; k++) { const f = ((t - a) * .9 + k / 4) % 1; c.strokeStyle = `rgba(247,249,241,${.6 * (1 - f)})`; c.lineWidth = 8; c.beginPath(); c.arc(540, y0 + hh * .44, 120 + f * 640, 0, TAU); c.stroke(); }
  const ring = [48, 49, 50].some(q => t > q && t < q + .42) ? Math.sin(t * 75) * 7 : 0, f = fit('115', 720, 'ArcWide');
  T('115', 540 + ring, y0 + hh * .44 + f * .343, f, 'ArcWide', INK, { align: 'center' }); T('YEDAM Danışma Hattı', 540, y0 + hh - 52, 64, 'ArcNorm', INK, { align: 'center' }); c.restore();
  rise('Ücretsiz. Gizli. Bir telefon uzağında.', 80, 1594, 51, 'ArcNorm', PAPER, pr(t, a + 1.4, .4), { ls: -1 });
}

// ---------- 12: Kapanış (resmî logo) ----------
let LOGO; // [{p: Path2D, fill, x}]
async function loadLogo() {
  const d = new DOMParser().parseFromString(await (await fetch('/yesilay-logo.svg')).text(), 'image/svg+xml');
  LOGO = [...d.querySelectorAll('g > path')].map(e => ({ p: new Path2D(e.getAttribute('d')), fill: e.getAttribute('fill'), x: parseFloat(e.getAttribute('d').slice(1)) }));
  const S = [0, 1, 2, 4, 4, 6, 5, 7, 3, 3]; LOGO.forEach((l, i) => l.o = S[i]); // harf sırası
}
function sSon(t) {
  const a = 51; fill(PAPER);
  const KY = { mart: 20, orman: 60, neon: 60, bike: 60, dots: 100, skor: 60, ger: 10, merkez: 60 };
  [['mart', 'orman', 'neon', 'bike'], ['dots', 'skor', 'ger', 'merkez']].forEach((row, r) => row.forEach((k, i) => { const p = pr(t, a + 1.1 + (i + r) * .07, .6, E.outQ); if (p <= 0) return; const w = 215, x = 80 + i * 235, y = r ? 1355 : 300; c.save(); c.beginPath(); c.rect(x, y, w, w); c.clip(); c.imageSmoothingQuality = 'high'; const zz = 26 + 24 * Math.sin((t - a) * 1.3 + i * 1.1 + r * 2); c.drawImage(THUMB[k], zz / 2, KY[k] + zz / 2, 540 - zz, 540 - zz, x, y + (1 - p) * (r ? w : -w), w, w); c.restore(); }));
  const k = 920 / 138.45, ly = 612, sh = pr(t, a + .5, .6, E.ioQ), z = pr(t, a - .02, .7, E.outQ);
  const cx = lerp(540, 80 + 17.98 * k, sh), cy = lerp(960, ly + 17.98 * k, sh);
  if (sh < 1) crescent(cx, cy, lerp(1400, lerp(260, 17.98 * k, sh), z), GREEN, pr(t, a + .1, .6, E.io), (1 - pr(t, a, .9)) * -1.6);
  c.save(); c.beginPath(); c.rect(0, ly - 10, W, 36 * k + 14); c.clip();
  LOGO.forEach((l, i) => { if (!i) { if (sh >= 1) { c.save(); c.translate(80, ly); c.scale(k, k); c.fillStyle = l.fill; c.fill(l.p); c.restore(); } return; } const p = pr(t, a + .8 + l.o * .04, .5); if (p <= 0) return; c.save(); c.translate(80, ly + (1 - p) * 260); c.scale(k, k); c.fillStyle = l.fill; c.fill(l.p); c.restore(); });
  c.restore();
  rise('Eskişehir Şubesi', 78, 966, 118, 'ArcNorm', FOREST, pr(t, a + 1.1, .5), { ls: -4 });
  rise('2027’de de sahadayız.', 80, 1110, 86, 'ArcNorm', GREEN, pr(t, a + 1.5, .45), { ls: -3 });
  const q = pr(t, a + 1.85, .45, E.outQ), hw = tw('@yesilayeskisehir', 78, 'ArcNorm', -1) + 72;
  c.save(); c.beginPath(); c.rect(80, 1168, hw * q, 128); c.clip(); c.fillStyle = LIME; c.fillRect(80, 1168, hw, 128); T('@yesilayeskisehir', 116, 1258, 78, 'ArcNorm', INK, { ls: -1 }); c.restore();
}
