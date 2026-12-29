// ---------- Zaman çizelgesi (saniye, 120 BPM) ----------
const DUR = 56;
const SC = [ // başlangıç, geçiş süresi, sahne, geçiş türü
  [0, 0, sHook], [1.94, 0, sStripes], [4.72, .3, sYear, 'iris'], [7.9, .35, sMart, 'cols'], [10.95, 0, sOrman], [13.9, .3, sNeon, 'band'],
  [16.86, 0, sMarquee, null, .75], [19.9, .35, sBike, 'cols'], [21.95, .3, sRiders, 'right'], [25.9, .35, sVoley, 'band'], [28.68, 0, sSkor], [30.9, .3, sTik, 'up'],
  [35.9, .35, sMerkez, 'cols'], [41.96, 0, sOzet, null, .3], [44.95, 0, sDuvar], [46.9, .35, s115, 'up'], [50.9, .3, sSon, 'iris'] ];
function clipIn(kind, p) {
  c.beginPath(); const e = E.outQ(p);
  if (kind === 'iris') c.arc(540, 960, 1120 * E.io(p), 0, TAU);
  else if (kind === 'cols') for (let i = 0; i < 6; i++) { const q = E.outQ(clamp(p * 1.7 - i * .14)); c.rect(i * 180 - .5, i % 2 ? 0 : H * (1 - q), 181, H * q); }
  else if (kind === 'band') c.rect(0, 960 - 960 * E.io(p), W, 1920 * E.io(p));
  else if (kind === 'right') c.rect(W * (1 - e), 0, W, H);
  else if (kind === 'up') c.rect(0, H * (1 - e), W, H);
  c.clip();
}
function frameAt(t) {
  for (let i = 0; i < SC.length; i++) {
    const [a, d, fn, kind] = SC[i], nx = SC[i + 1]; if (t < a) break; if (nx && t >= nx[0] + (nx[1] || nx[4] || 0)) continue;
    c.save(); if (d && t < a + d) clipIn(kind, clamp((t - a) / d)); c.beginPath; fn(t); c.restore();
  }
}
let cv, sub, sctx, main;
async function init() {
  const F = ['ArcCond', 'ArcSemi', 'ArcNorm', 'ArcWide', 'ArcText'];
  for (const f of F) for (const [s, ur] of [['latin', 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC'], ['latin-ext', 'U+0100-0130,U+0132-0151,U+0154-02FF,U+1E00-1EFF']]) { const ff = new FontFace(f, `url(/fonts/${f}-${s}.woff2)`, { unicodeRange: ur }); await ff.load(); document.fonts.add(ff); }
  cv = document.getElementById('v'); main = cv.getContext('2d', { alpha: false }); sub = mk(W, H); sctx = sub.getContext('2d', { alpha: false }); c = main;
  // fontları ısıt
  F.forEach(f => T('AğİşŞĞ', 0, 0, 20, f, '#000')); await document.fonts.ready;
  await loadLogo(); buildNeon(); buildDots(); buildThumbs(); window.READY = true;
}
// n alt-kare ile hareket bulanıklığı (180° örtücü)
const HIZLI = [[2.9, 4.4], [16.8, 20.8], [23.7, 24.8], [28.2, 30], [32.9, 33.25], [33.9, 34.9], [35.1, 35.5], [41.9, 45.9]];
const alt = t => SC.some(s => t > s[0] - .05 && t < s[0] + .75) || HIZLI.some(([a, b]) => t > a && t < b) ? 14 : 4;
function render(t, n = 1) {
  if (n === 'oto') n = alt(t);
  if (n === 1) { c = main; frameAt(t); return; }
  for (let i = 0; i < n; i++) { c = sctx; frameAt(Math.max(0, t + (i / n - .5) * (.5 / 30))); main.globalAlpha = 1 / (i + 1); main.drawImage(sub, 0, 0); } main.globalAlpha = 1;
}
