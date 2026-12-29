// ---------- Ortak yardımcılar ----------
const W = 1080, H = 1920;
const LIME = '#D6FB1E', GREEN = '#23A745', DEEP = '#0B6B3A', FOREST = '#104533',
      INK = '#08090A', PAPER = '#F7F9F1', GRAY = '#2B2F2C', MINT = '#7FD6A4';
let c; // aktif 2d context
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const E = {
  lin: p => p,
  out: p => 1 - Math.pow(1 - p, 3),
  outQ: p => 1 - Math.pow(1 - p, 5),
  outX: p => p >= 1 ? 1 : 1 - Math.pow(2, -10 * p),
  in: p => p * p * p,
  inQ: p => Math.pow(p, 5),
  io: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  ioQ: p => p < .5 ? 16 * Math.pow(p, 5) : 1 - Math.pow(-2 * p + 2, 5) / 2,
  back: p => { const k = 1.70158; return 1 + (k + 1) * Math.pow(p - 1, 3) + k * Math.pow(p - 1, 2); },
};
const pr = (t, a, d, e = E.outQ) => e(clamp((t - a) / d));
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const beatPulse = (t, k = 7) => Math.exp(-k * ((t * 2) % 1) / 2); // 120 BPM

function fill(col) { c.fillStyle = col; c.fillRect(0, 0, W, H); }
function dotGrid(col = 'rgba(255,255,255,.055)', s = 30) {
  c.fillStyle = col;
  for (let y = 15; y < H; y += s) for (let x = 15; x < W; x += s) c.fillRect(x, y, 2, 2);
}
function setFont(size, font, ls = 0) { c.font = `${size}px "${font}"`; c.letterSpacing = ls + 'px'; }
function tw(s, size, font, ls = 0) { setFont(size, font, ls); return c.measureText(s).width; }
function fit(s, width, font, ls = 0) { return 100 * width / tw(s, 100, font, ls); }
function T(s, x, y, size, font, col, o = {}) {
  setFont(size, font, o.ls || 0); c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic';
  c.save(); if (o.a !== undefined) c.globalAlpha *= clamp(o.a);
  c.fillStyle = col; c.fillText(s, x, y); c.restore(); c.letterSpacing = '0px';
}
// Satır maskesi içinden yükselen metin
function rise(s, x, y, size, font, col, p, o = {}) {
  if (p <= 0) return;
  if (p >= 1 && !o.exit) return T(s, x, y, size, font, col, o);
  const ex = o.exit || 0;
  c.save(); c.beginPath(); c.rect(-200, y - size * 1.02, W + 400, size * 1.3); c.clip();
  T(s, x, y + (1 - p) * size * 1.3 - ex * size * 1.3, size, font, col, o); c.restore();
}
// Harf harf yükselme
function riseChars(s, x, y, size, font, col, t, t0, o = {}) {
  const st = o.stagger ?? .035, d = o.dur ?? .5, ls = o.ls || 0;
  const total = tw(s, size, font, ls); let x0 = o.align === 'center' ? x - total / 2 : x;
  c.save(); c.beginPath(); c.rect(-200, y - size * 1.02, W + 400, size * 1.3); c.clip();
  for (let i = 0; i < s.length; i++) {
    const xx = x0 + tw(s.slice(0, i + 1), size, font, ls) - tw(s[i], size, font, ls);
    const p = pr(t, t0 + i * st, d, o.ease || E.outQ);
    if (p > 0) T(s[i], xx, y + (1 - p) * size * 1.3, size, font, col);
  }
  c.restore();
}
function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(x, y, r, col) { if (r <= 0) return; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
// Hilal: dış daire eksi kaydırılmış iç daire (resmî logo oranları: .77R, .285R)
function crescentPath(ctx, x, y, R, k = 1, rot = 0) {
  const r = R * lerp(0, .77, clamp(k * 1.6)), d = R * lerp(1.25, .285, clamp(k));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  if (k <= 0) { ctx.arc(0, 0, R, 0, TAU); }
  else if (d + r <= R) { ctx.arc(0, 0, R, 0, TAU); ctx.arc(d, 0, r, 0, TAU, true); }
  else {
    const a = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, R * R - a * a));
    const A = Math.atan2(h, a), B = Math.atan2(h, a - d);
    ctx.arc(0, 0, R, A, TAU - A); ctx.arc(d, 0, r, -B, B, true); ctx.closePath();
  }
  ctx.restore();
}
function crescent(x, y, R, col, k = 1, rot = 0) { if (R <= 0) return; crescentPath(c, x, y, R, k, rot); c.fillStyle = col; c.fill(); }
// Ay evresi (f: 0 yeni ay -> 1 dolunay), HUD için
function moon(x, y, R, f, col, bg) {
  circ(x, y, R, bg); c.save(); c.fillStyle = col; c.beginPath();
  c.arc(x, y, R, Math.PI / 2, -Math.PI / 2);
  const k = 2 * f - 1; c.ellipse(x, y, Math.abs(k) * R, R, 0, -Math.PI / 2, Math.PI / 2, k < 0);
  c.fill(); c.restore();
}
function poly(pts, col, close = true) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); if (col) { c.fillStyle = col; c.fill(); } }
function line(x1, y1, x2, y2, col, w, p = 1) { if (p <= 0) return; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); c.stroke(); }
function mk(w, h) { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
function onto(cv, fn) { const old = c; c = cv.getContext('2d'); fn(); c = old; return cv; }
