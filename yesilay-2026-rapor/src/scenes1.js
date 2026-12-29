// ---------- HUD: 12 ay = 12 ay evresi ----------
const AYLAR = ['OCAK','ŞUBAT','MART','NİSAN','MAYIS','HAZİRAN','TEMMUZ','AĞUSTOS','EYLÜL','EKİM','KASIM','ARALIK'];
function hud(t, a, m, ink, bg, hi, prev = m) {
  const p = pr(t, a, .5), mm = lerp(prev, m, pr(t, a, .6, E.ioQ));
  for (let i = 0; i < 12; i++) {
    const x = 96 + i * 80.7, y = 262, near = clamp(1 - Math.abs(mm - i));
    const R = lerp(13, 25, near), on = i <= mm + .01;
    c.globalAlpha = on ? 1 : .28;
    c.fillStyle = ink; c.beginPath(); c.arc(x, y, R + 2.5, 0, TAU); c.fill();
    moon(x, y, R, (i + 1) / 12, near > .5 ? hi : ink, bg); c.globalAlpha = 1;
  }
  const mx = 96 + m * 80.7, al = m > 9 ? 'right' : m < 1 ? 'left' : 'center';
  rise(AYLAR[m], al === 'right' ? mx + 25 : mx, 336, 40, 'ArcNorm', ink, p, { align: al, ls: 1 });
}

// ---------- 0: Kanca ----------
function sHook(t) {
  fill(LIME);
  T('Bir yıl.', 86, 860, 164, 'ArcNorm', INK, { ls: -5 });
  rise('Tek kelime:', 86, 1040, 164, 'ArcNorm', INK, pr(t, .5, .45), { ls: -5 });
}

// ---------- 1: Şeritler -> BAĞIMSIZLIK ----------
const ROWS = [ // renk, y0, y1
  { col: INK, h: 350 }, { col: LIME, h: 440 }, { col: GREEN, h: 400 }, { col: PAPER, h: 430 }, { col: INK, h: 300 } ];
function sStripes(t) {
  // dikey şeritler
  const st = [2.0, 2.25, 2.5, 2.75, 2.75], wgt = [];
  const order = [2, 0, 3, 1, 4]; // açılış sırası
  let sum = 0;
  const rot = pr(t, 3.0, .5, E.ioQ);
  for (let i = 0; i < 5; i++) { const k = order.indexOf(i); wgt[i] = pr(t, st[k] - .06, .32, E.outQ); sum += wgt[i]; }
  if (t < 2.3) { // yeşil perde lime üstüne sağdan girer
    fill(LIME); const x = lerp(W, 0, pr(t, 1.94, .3, E.outQ)); c.fillStyle = GREEN; c.fillRect(x, 0, W, H);
    if (t < 2.2) return;
  }
  fill(INK); c.save(); c.translate(W / 2, H / 2); c.rotate(rot * Math.PI / 2 * -1 + 0);
  // rot=0: şeritler x boyunca; rot=1: y boyunca (yukarıdan aşağı sıralı)
  const span = lerp(W, H, rot), len = 2400; let pos = -span / 2;
  const tot = ROWS.reduce((s, r) => s + r.h, 0);
  const idx = [0, 1, 2, 3, 4];
  for (const j of idx) {
    const i = 4 - j; // -90° dönüşte x ekseni yukarı bakar; ters sırala
    const w = lerp(span * wgt[i] / sum, span * ROWS[i].h / tot, rot);
    c.fillStyle = ROWS[i].col; c.fillRect(pos - .6, -len / 2, w + 1.2, len); pos += w;
  }
  c.restore();
  if (t > 3.15) {
    const t0 = 3.3;
    const w1 = 'BAĞIM', w2 = 'SIZ', w3 = 'LIK', X = 74, WW = W - 2 * X;
    const s1 = 372, s2 = 452, s3 = 497;
    const put = (s, size, font, y, col, tt) => {
      const ls = 0, f = Math.min(size, fit(s, WW, font)); const w = tw(s, f, font); const sx = WW / w;
      c.save(); c.translate(X, 0); c.scale(sx, 1); riseChars(s, 0, y, f, font, col, t, tt, { stagger: .04, dur: .45 }); c.restore();
    };
    put(w1, s1, 'ArcCond', 350 + 390, INK, t0);
    put(w2, s2, 'ArcWide', 790 + 356, PAPER, t0 + .25);
    put(w3, s3, 'ArcWide', 1190 + 390, INK, t0 + .5);
    rise('2026, Yeşilay’ın', 78, 245, 58, 'ArcNorm', PAPER, pr(t, 3.95, .4));
    rise('Bağımsızlık Yılı’ydı.', 78, 312, 58, 'ArcNorm', LIME, pr(t, 4.05, .4));
  }
}

// ---------- 2: 2026 / hilal ----------
function sYear(t) {
  fill(INK); dotGrid();
  const zoom = pr(t, 5.0, .75, E.ioQ), dz = 1 + .035 * clamp((t - 5.6) / 2.4);
  c.translate(540, 960); c.scale(dz, dz); c.translate(-540, -960);
  const fs = 560, y1 = 860, y2 = 1310;
  const L = 74, w2 = tw('2', fs, 'ArcWide');
  const cap = fs * .686, R = cap / 2 + 6;
  const sx = (W - 2 * L) / (w2 + 60 + 2 * R);
  const cx = L + (w2 + 60) * sx + R, cy = y1 - cap / 2;
  c.save(); riseChars('2', L - 14, y1, fs, 'ArcWide', PAPER, t, 5.45, { dur: .55 });
  riseChars('26', L - 14, y2, fs, 'ArcWide', PAPER, t, 5.55, { dur: .55, stagger: .08 }); c.restore();
  const k = pr(t, 5.62, .8, E.io);
  const RR = lerp(1500, R, zoom), px = lerp(W / 2, W - L - R, zoom), py = lerp(H / 2, cy, zoom);
  crescent(px, py, RR, GREEN, k, lerp(-.9, 0, k) + Math.sin((t - 6.4) * Math.PI) * .05 * clamp((t - 6.4) * 2));
  rise('Yeşilay Eskişehir', 78, 1420, 74, 'ArcNorm', PAPER, pr(t, 6.1, .5), { ls: -1 });
  rise('sahada bir yıl', 78, 1504, 74, 'ArcNorm', LIME, pr(t, 6.25, .5), { ls: -1 });
}

// ---------- 3: MART / Yeşilay Haftası ----------
const BAL = (() => { const r = rng(7), a = []; for (let i = 0; i < 46; i++) a.push({ x: r() * W, d: .35 + r() * .9, t: r(), s: r(), col: [GREEN, LIME, MINT, GREEN, LIME][Math.floor(r() * 5)] }); return a.sort((p, q) => p.d - q.d); })();
function balloon(x, y, R, col, sway) {
  c.strokeStyle = 'rgba(8,9,10,.55)'; c.lineWidth = Math.max(1.5, R * .035); c.beginPath(); c.moveTo(x, y + R * 1.15);
  c.bezierCurveTo(x + sway * R * .5, y + R * 1.9, x - sway * R * .5, y + R * 2.5, x + sway * R * .2, y + R * 3.3); c.stroke();
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, R * .92, R * 1.1, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(x, y + R * 1.05); c.lineTo(x - R * .13, y + R * 1.24); c.lineTo(x + R * .13, y + R * 1.24); c.closePath(); c.fill();
  crescent(x, y - R * .02, R * .42, col === LIME ? INK : PAPER, 1);
}
function valilik(y, up) { // Kamu binası: soyut
  const o = (1 - up) * 700;
  c.fillStyle = MINT; c.fillRect(-20, y - 250 + o * 1.3, 380, 900); c.fillRect(760, y - 190 + o * 1.3, 380, 900);
  c.fillStyle = GREEN; c.fillRect(150, y - 120 + o, 780, 900);
  poly([[120, y - 118 + o], [960, y - 118 + o], [540, y - 300 + o]], DEEP);
  crescent(540, y - 180 + o, 44, LIME);
  for (let i = 0; i < 8; i++) { c.fillStyle = PAPER; c.fillRect(196 + i * 92, y - 70 + o, 44, 330); }
  c.fillStyle = FOREST; c.fillRect(120, y + 250 + o, 840, 40); c.fillRect(70, y + 290 + o, 940, 800);
}
function sMart(t) {
  const a = 8; fill(PAPER);
  const s = fit('YEŞİLAY', 920, 'ArcCond');
  const draw = (b) => {
    const T0 = a + .5 + b.t * 1.2, age = t - T0; if (age < 0) return;
    const R = 78 * b.d, y = 1720 - (b.d * 520 + 260) * age * (1 + age * .45); if (y < -400) return;
    balloon(b.x + Math.sin(age * 2 + b.s * 6) * 26 * b.d, y, R, b.col, Math.sin(age * 3 + b.s * 9));
  };
  valilik(1560, pr(t, a + .25, .7)); BAL.forEach(draw);
  hud(t, a + .1, 2, INK, PAPER, GREEN, 0);
  riseChars('YEŞİLAY', 80, 672, s, 'ArcCond', INK, t, a + .05, { stagger: .025 });
  const s2 = fit('HAFTASI', 920, 'ArcCond');
  riseChars('HAFTASI', 80, 672 + s2 * .84, s2, 'ArcCond', DEEP, t, a + .2, { stagger: .025 });
  // alt yazı
  const p = pr(t, a + .75, .45), bw = 860;
  c.save(); c.translate(80, 1180); c.fillStyle = INK; c.fillRect(0, 0, bw * p, 196);
  c.beginPath(); c.rect(0, 0, bw * p, 196); c.clip();
  T('Valilik Meydanı’nda sergi açtık,', 32, 82, 49, 'ArcNorm', PAPER);
  T('balonları gökyüzüne bıraktık.', 32, 148, 49, 'ArcNorm', LIME); c.restore();
  // kameraya gelen balon -> geçiş
  const z = pr(t, a + 2.35, .75, E.in);
  if (z > 0) balloon(lerp(860, 540, z), lerp(2300, 900, z), lerp(120, 1500, z * z), DEEP, .2);
}

// ---------- 4: MART / Doğa yürüyüşü ----------
const TREES = [0, 1, 2].map(L => { const r = rng(40 + L), a = []; for (let i = 0; i < 26; i++) a.push({ x: i * [120, 170, 260][L] + r() * 60, h: [230, 300, 400][L] * (.75 + r() * .5), w: .8 + r() * .4 }); return a; });
function pine(x, y, h, w, col) {
  c.fillStyle = col; c.fillRect(x - h * .022, y - h * .2, h * .044, h * .24);
  for (let i = 0; i < 4; i++) { const yy = y - h * (.12 + i * .2), hw = h * .24 * w * (1 - i * .2); poly([[x - hw, yy], [x + hw, yy], [x, yy - h * .34]], col); }
}
function walker(x, y, s, ph, col, edge, hair) {
  const leg = (q, back) => {
    const hip = Math.sin(q) * .5, knee = Math.max(0, Math.sin(q + 1.9)) * .9, l = s * .46;
    const kx = x + Math.sin(hip) * l, ky = y - s * .95 + Math.cos(hip) * l, fx = kx + Math.sin(hip - knee) * l, fy = ky + Math.cos(hip - knee) * l;
    c.beginPath(); c.moveTo(x, y - s * .95); c.lineTo(kx, ky); c.lineTo(fx, fy); c.lineTo(fx + s * .13, fy); c.stroke();
  };
  const bob = Math.abs(Math.cos(ph)) * s * .035;
  const body = () => {
    leg(ph); leg(ph + Math.PI);
    c.beginPath(); c.moveTo(x, y - s * .98 - bob); c.lineTo(x + s * .03, y - s * 1.5 - bob); c.stroke();
    const sw = Math.sin(ph + Math.PI) * .5;
    c.beginPath(); c.moveTo(x + s * .02, y - s * 1.5 - bob); c.lineTo(x + s * .02 + Math.sin(sw) * s * .32, y - s * 1.2 - bob); c.lineTo(x + s * .02 + Math.sin(sw + .5) * s * .55, y - s * 1.02 - bob); c.stroke();
    c.beginPath(); c.arc(x + s * .05, y - s * 1.83 - bob, s * .145, 0, TAU); c.fill(); c.stroke();
    if (hair) { c.beginPath(); c.arc(x - s * .12, y - s * 1.8 - bob, s * .09, 0, TAU); c.fill(); c.stroke(); }
  };
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = edge; c.fillStyle = edge; c.lineWidth = s * .2 + 9; body();
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = s * .2; body();
  c.lineCap = 'butt'; c.lineJoin = 'miter';
}
function sOrman(t) {
  const a = 11, u = t - a; fill(DEEP);
  circ(800, lerp(1500, 1165, pr(t, a - .1, 1.1)), 150, LIME);
  const lay = [['#0B8A4C', 1300, 60], ['#04542E', 1400, 130], [FOREST, 1530, 240]];
  lay.forEach(([col, y, v], L) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H); const off = u * v;
    for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin((x + off) * .004 + L * 2) * 40); c.lineTo(W, H); c.fill();
    const gap = [120, 170, 260][L], span = gap * 26;
    TREES[L].forEach(tr => { const x = ((tr.x - off) % span + span) % span - 200; const up = pr(t, a - .1 + L * .08 + clamp(x / W) * .25, .6, E.back); if (up > 0) pine(x, y + 20 + Math.sin((x + off) * .004 + L * 2) * 40, tr.h * up, tr.w, col); });
  });
  hud(t, a - .5, 2, PAPER, DEEP, LIME);
  const s = fit('YÜRÜYÜŞÜ', 920, 'ArcCond');
  rise('Yeşilay Haftası · Kent Ormanı', 80, 462, 54, 'ArcNorm', PAPER, pr(t, a + .35, .45));
  riseChars('DOĞA', 80, 470 + s * .95, s, 'ArcCond', PAPER, t, a + .1);
  riseChars('YÜRÜYÜŞÜ', 80, 470 + s * 1.97, s, 'ArcCond', LIME, t, a + .25, { stagger: .025 });
  // yürüyenler + pankart
  c.fillStyle = INK; c.fillRect(0, 1700, W, 300);
  const xin = lerp(1300, 0, pr(t, a + .3, 1.15, E.out)) - u * 18;
  for (let i = 5; i >= 0; i--) walker(150 + i * 178 + xin, 1702, 188, t * Math.PI * 2 + i * 1.7, INK, i % 2 ? LIME : PAPER, i % 3 === 1);
  const bx = 70 + xin, sway = Math.sin(t * TAU) * 4;
  c.save(); c.translate(bx, 1412 + sway); c.fillStyle = PAPER; c.fillRect(0, 0, 1010, 158); c.fillStyle = GREEN; c.fillRect(0, 0, 1010, 14); c.fillRect(0, 144, 1010, 14);
  const bs = Math.min(74, fit('BAĞIMSIZ NESİLLER İÇİN SAHADAYIZ', 930, 'ArcCond')); T('BAĞIMSIZ NESİLLER İÇİN SAHADAYIZ', 505, 104, bs, 'ArcCond', INK, { align: 'center' }); c.restore();
}

// ---------- 5a: MAYIS / Bahar Fest neon ----------
function outlinePerson(x, y, s, v, col) {
  c.beginPath();
  c.moveTo(x - s * 1.0, y + s * 2.6); c.bezierCurveTo(x - s * 1.05, y + s * 1.1, x - s * .95, y + s * .72, x - s * .3, y + s * .56);
  c.lineTo(x - s * .24, y + s * .3);
  if (v % 4 === 1) { c.bezierCurveTo(x - s * .62, y + s * .45, x - s * .62, y - s * .62, x, y - s * .62); c.bezierCurveTo(x + s * .62, y - s * .62, x + s * .62, y + s * .45, x + s * .24, y + s * .3); }
  else { c.arc(x, y - s * .06, s * .46, Math.PI * .68, Math.PI * .32 + TAU); }
  c.lineTo(x + s * .3, y + s * .56); c.bezierCurveTo(x + s * .95, y + s * .72, x + s * 1.05, y + s * 1.1, x + s * 1.0, y + s * 2.6);
  c.fillStyle = '#060807'; c.fill();
  c.strokeStyle = 'rgba(214,251,30,.22)'; c.lineWidth = s * .16; c.stroke();
  c.strokeStyle = col; c.lineWidth = Math.max(3, s * .055); c.stroke();
  if (v % 4 === 2) { c.beginPath(); c.arc(x, y - s * .66, s * .2, 0, TAU); c.fill(); c.stroke(); }
}
let NEON;
const NL = [['SANA EN ÇOK', 1], ['BAĞIMSIZLIK', 2], ['YAKIŞIYOR', 3]];
function buildNeon() {
  NEON = NL.map(([s]) => {
    const cv = mk(1080, 420); onto(cv, () => {
      const f = Math.min(200, fit(s, 760, 'ArcCond'));
      for (const [b, al] of [[90, .55], [45, .8], [16, 1]]) { c.save(); c.shadowColor = LIME; c.shadowBlur = b; c.globalAlpha = al; T(s, 160, 280, f, 'ArcCond', LIME); c.restore(); }
      T(s, 160, 280, f, 'ArcCond', '#EEFF8A'); cv.f = f;
    }); return cv;
  });
}
const flick = (t, t0) => t < t0 ? 0 : t < t0 + .05 ? .7 : t < t0 + .1 ? .1 : t < t0 + .16 ? .9 : t < t0 + .2 ? .35 : 1;
const CITY = (() => { const r = rng(12), a = []; for (let L = 0; L < 2; L++) for (let i = 0; i < 9; i++) { const w = 120 + r() * 90; a.push({ L, x: i * 132 - 40, w, h: (L ? 330 : 560) + r() * 240, win: Array.from({ length: 24 }, () => r()) }); } return a; })();
const CROWD = (() => { const r = rng(5), a = []; for (let row = 0; row < 4; row++) { const s = 62 + row * 26, n = Math.ceil(W / (s * 1.72)) + 2; for (let i = 0; i < n; i++) a.push({ x: (i - .5 + (row % 2) * .5) * s * 1.72, y: 1395 + row * 128, s, v: Math.floor(r() * 8), ph: r() }); } return a; })();
function sNeon(t) {
  const a = 14; c.fillStyle = '#1b201d'; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(540, 700, 100, 540, 700, 1200); g.addColorStop(0, '#39423c'); g.addColorStop(1, '#121513'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const zoom = lerp(1.35, 1, pr(t, a - .1, 1.6, E.outQ));
  c.save(); c.translate(540, 900); c.scale(zoom, zoom); c.translate(-540, -900);
  CITY.forEach((b, i) => {
    const y = 1500 - b.h - (b.L ? 0 : 260); c.fillStyle = b.L ? '#0d1a14' : '#1f4a36'; c.fillRect(b.x, y, b.w, 1600);
    b.win.forEach((w, k) => { if (w < .45) return; const wx = b.x + 20 + (k % 3) * 40, wy = y + 40 + Math.floor(k / 3) * 74; const on = Math.floor(t * 4 + w * 40) % 7 !== 0 && t > a + .3 + w * .8; c.fillStyle = on ? LIME : '#0a100d'; c.fillRect(wx, wy, 22, 30); });
  });
  // pano
  c.fillStyle = '#0b0d0c'; c.fillRect(96, 440, 888, 1300); c.fillStyle = '#1a1e1c'; c.fillRect(110, 454, 860, 1300);
  const r = rng(3); c.fillStyle = 'rgba(214,251,30,.30)';
  for (let y = 500; y < 1400; y += 44) { let x = 164; const skip = (y > 590 && y < 1170); if (skip) { r(); continue; } while (x < 880) { const w = 30 + r() * 110; const ww = Math.min(w, 910 - x); c.fillRect(x, y, ww, 6); x += w + 16; } }
  const ys = [742, 926, 1120];
  NEON.forEach((cv, i) => { const f = flick(t, a + .35 + i * .3) * (1 - .12 * beatPulse(t)); if (f > 0) { c.globalAlpha = f; c.drawImage(cv, 4, ys[i] - 280); c.globalAlpha = 1; } else { T(NL[i][0], 164, ys[i], cv.f, 'ArcCond', '#2a302c'); } });
  c.restore();
  CROWD.forEach(p => { const up = pr(t, a + .1 + (p.y - 1395) / 900, .6, E.back); const b = Math.abs(Math.sin((t * 2 + (p.ph > .5 ? .5 : 0)) * Math.PI)) * p.s * .22; outlinePerson(p.x, p.y - b + (1 - up) * 800, p.s, p.v, LIME); });
  hud(t, a + .05, 4, PAPER, '#121513', LIME, 2);
}

// ---------- 5b: Bahar Fest marquee ----------
const MQ = [
  ['MİNİ GOLF', 'OKÇULUK', INK, LIME], ['LÜLETAŞI', 'ÇİNİ', LIME, INK], ['KONSER', 'TİYATRO', GREEN, PAPER],
  ['MATRAK', 'OKÇULUK', PAPER, INK], ['MÜNAZARA', 'KONSER', INK, LIME], ['AHŞAP BOYAMA', 'ÇİNİ', LIME, INK], ['TİYATRO', 'MİNİ GOLF', DEEP, PAPER], ['MATRAK', 'LÜLETAŞI', PAPER, INK] ];
function sMarquee(t) {
  const a = 17, n = MQ.length, h = H / n, kick = u => { const b = Math.floor(u * 2), f = u * 2 - b; return (b + E.outQ(f)) / 2; };
  MQ.forEach(([A, B, bg, fg], i) => {
    const p = pr(t, a - .12 + i * .035, .4, E.outQ), dir = i % 2 ? 1 : -1, y = i * h;
    c.save(); c.beginPath(); c.rect(0, y, W, h + 1); c.clip(); c.translate(dir * (1 - p) * -W * 1.05, 0); c.fillStyle = bg; c.fillRect(-10, y, W + 20, h + 1);
    const fs = 226, unit = [A, B]; let len = 0; const ws = unit.map(s => tw(s, fs, 'ArcCond')); const gap = 150; len = ws[0] + ws[1] + gap * 2;
    let x = dir * (kick(t - a + .5) * 300 + i * 90); x = ((x % len) + len) % len - len;
    while (x < W) { unit.forEach((s, k) => { T(s, x, y + h / 2 + fs * .343, fs, 'ArcCond', fg); crescent(x + ws[k] + gap / 2, y + h / 2, 42, fg === INK ? GREEN : fg, 1, t * 3 * dir); x += ws[k] + gap; }); }
    c.restore();
  });
  const p = pr(t, a + .85, .45, E.back);
  if (p > 0) {
    c.save(); c.translate(540, 958); c.rotate(-.06 + (1 - p) * -.25); c.scale(p, p);
    c.fillStyle = INK; c.fillRect(-458, -262, 940, 540); c.fillStyle = PAPER; c.fillRect(-476, -280, 940, 540);
    const s = fit('BAHAR FEST', 832, 'ArcCond');
    T('Yeşilay', -424, -170, 78, 'ArcNorm', GREEN); T('BAHAR FEST', -424, 66, s, 'ArcCond', INK);
    T('5–6 Mayıs · iki gün boyunca', -424, 146, 54, 'ArcNorm', INK); T('Osmangazi Üniversitesi’ndeydik', -424, 210, 54, 'ArcNorm', INK); c.restore();
  }
}
