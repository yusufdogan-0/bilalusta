/*
 * Kıvrılarak çevrilen kitap.
 * Çevrilen sayfa dikey şeritlere bölünür; her şerit kendi açısıyla döndürülerek kâğıt kıvrımı oluşur.
 * Sayfalar resim değil canlı HTML olduğu için yazılar her boyutta nettir.
 *
 *   const kitap = Kitap({ kutu, sayfalar, oran, degisti });
 *   kitap.ileri(); kitap.geri(); kitap.git(3); kitap.boyutla(en, cift);
 */
function Kitap({ kutu, sayfalar, oran, degisti, sakin = false }) {
  const SERIT = 14;      // şerit sayısı: çoğaldıkça kıvrım pürüzsüzleşir
  const KIVRIM = 0.78;   // kâğıdın bükülme miktarı
  const SURE = 950;      // tam çevirme süresi (ms)
  const son = sayfalar.length - 1;
  const { sin, cos, PI, min, max, round, abs, acos } = Math;
  const sikistir = (v, a = 0, b = 1) => min(b, max(a, v));

  const yeni = (sinif, ust) => { const e = document.createElement('div'); e.className = sinif; ust?.append(e); return e; };
  const kur = (html) => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstElementChild; };
  const oz = sayfalar.map(kur);
  const sol = yeni('yuva sol', kutu), sag = yeni('yuva sag', kutu), yaprak = yeni('yaprak', kutu);
  yaprak.setAttribute('aria-hidden', 'true');

  let W = 0, cift = false, adim = 0, is = null;
  // adim: çift görünümde çevrilmiş yaprak sayısı, tek görünümde sayfa numarası
  const sonAdim = () => (cift ? (son + 1) / 2 : son);
  const solda = (a) => (cift && a > 0 ? 2 * a - 1 : -1);
  const sagda = (a) => (cift ? (2 * a <= son ? 2 * a : -1) : a);
  const gorunen = (a = adim) => [solda(a), sagda(a)].filter((i) => i >= 0);

  const koy = (yuva, i) => {
    yuva.classList.toggle('dolu', i >= 0);
    if (i < 0) yuva.replaceChildren(); else if (yuva.firstChild !== oz[i]) yuva.replaceChildren(oz[i]);
    yuva.style.setProperty('--g', 0);
  };
  // Kapak ve arka kapak ekranda ortalanır
  const kayma = (a) => (cift ? (a === 0 ? -W / 2 : a === sonAdim() ? W / 2 : 0) : 0);
  const kaydir = (x) => { kutu.style.transform = x ? `translateX(${x.toFixed(1)}px)` : ''; };
  const yerlestir = () => { koy(sol, solda(adim)); koy(sag, sagda(adim)); yaprak.replaceChildren(); kaydir(kayma(adim)); };

  /* ---------- Yaprak ---------- */
  const yaprakYap = (on, arka) => {
    const g = W / SERIT, seritler = [];
    const koyuMu = (e) => e?.classList.contains('siyah');
    for (let i = 0; i < SERIT; i++) {
      const s = yeni('serit'); s.style.width = `${g + (i < SERIT - 1 ? 1 : 0)}px`;
      const yuz = (sinif, kaynak, x) => {
        const y = yeni(`yuz ${sinif}`, s), k = kaynak.cloneNode(true);
        k.style.cssText += `;width:${W}px;height:100%;left:${x}px`;
        y.append(k); return y;
      };
      const a = yuz('', on, -i * g);
      const b = yuz('arka-yuz', arka, -(W - i * g - parseFloat(s.style.width)));
      seritler.push({ s, a, b, k1: koyuMu(on), k2: koyuMu(arka) });
    }
    yaprak.replaceChildren(...seritler.map((x) => x.s));
    return seritler;
  };

  const ciz = (t) => { // t: 0 = sağda düz, 1 = solda düz
    is.t = t;
    const teta = t * PI, g = W / SERIT, guc = KIVRIM * sin(teta);
    let x = 0, z = 0;
    is.seritler.forEach(({ s, a, b, k1, k2 }, i) => {
      const o = (i + 0.5) / SERIT;                       // 0 = sırt, 1 = dış kenar
      const fi = sikistir(teta + guc * (o * 2 - 1), 0, PI);
      s.style.transform = `translate3d(${x.toFixed(2)}px,0,${(z + 0.5).toFixed(2)}px) rotateY(${(-fi).toFixed(4)}rad)`;
      x += g * cos(fi); z += g * sin(fi);
      // Işık, şeridin iki kenarı arasında geçişli; böylece şerit izleri görünmez
      const isik = (koyu, arka, s) => {
        const e = sin(sikistir(teta + guc * (s * 2 - 1), 0, PI));
        const m = koyu ? (arka ? 0.2 * e * (1 - s * 0.5) : e * (0.05 + 0.2 * s)) : arka ? 0.34 * e : 0.36 * e * e;
        return `rgb(${koyu ? '255 255 255' : '0 0 0'}/${m.toFixed(3)})`;
      };
      const l = i / SERIT, r = (i + 1) / SERIT;
      a.style.setProperty('--isik', `linear-gradient(90deg,${isik(k1, false, l)},${isik(k1, false, r)})`);
      b.style.setProperty('--isik', `linear-gradient(270deg,${isik(k2, true, l)},${isik(k2, true, r)})`);
    });
    // Kalkan sayfanın alttaki sayfalara düşen gölgesi
    sag.style.setProperty('--g', (0.5 * (1 - t) * sikistir(sin(teta) * 2)).toFixed(3));
    sol.style.setProperty('--g', (0.5 * t * sikistir(sin(teta) * 2)).toFixed(3));
    kaydir(is.k0 + (is.k1 - is.k0) * (is.ileri ? t : 1 - t));
  };

  const basla = (hedef) => {
    bitir();
    hedef = sikistir(hedef, 0, sonAdim());
    if (hedef === adim) return false;
    const ileri = hedef > adim, a = ileri ? adim : hedef, b = ileri ? hedef : adim;
    const bos = () => { const e = document.createElement('section'); e.className = oz[sagda(a)].className.replace(/ s-\S+/, ''); return e; };
    is = { hedef, ileri, k0: kayma(adim), k1: kayma(hedef), t: ileri ? 0 : 1 };
    // Yaprak kopyalardan yapılır; asıl sayfalar altta durur
    is.seritler = yaprakYap(oz[sagda(a)], cift ? oz[solda(b)] : bos());
    koy(sol, solda(a)); koy(sag, sagda(b));
    kutu.classList.add('ceviriyor');
    ciz(is.t);
    return true;
  };
  const bitir = (vazgec = false) => {
    if (!is) return;
    cancelAnimationFrame(is.kare);
    if (!vazgec) adim = is.hedef;
    is = null;
    kutu.classList.remove('ceviriyor', 'tutuldu');
    yerlestir();
    if (!vazgec) degisti(gorunen());
  };
  const canlandir = (varis, sure, bitince) => {
    const bas = is.t, fark = varis - bas, ilk = performance.now(), bu = is;
    const yumusak = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
    const cikis = (p) => 1 - (1 - p) ** 3;
    const egri = bas === 0 || bas === 1 ? yumusak : cikis; // elle bırakıldıysa hızı kesmeden sürdür
    const kare = (an) => {
      if (is !== bu) return;
      const p = sikistir((an - ilk) / sure);
      ciz(bas + fark * egri(p));
      if (p < 1) is.kare = requestAnimationFrame(kare); else bitince();
    };
    is.kare = requestAnimationFrame(kare);
  };
  const git = (hedef) => {
    if (sakin) { bitir(); adim = sikistir(hedef, 0, sonAdim()); yerlestir(); degisti(gorunen()); return; }
    if (basla(hedef)) canlandir(is.ileri ? 1 : 0, SURE, () => bitir());
  };

  /* ---------- Parmakla / fareyle tutup çevirme ---------- */
  let tut = null;
  const yakin = () => (window.visualViewport?.scale || 1) > 1.05; // yakınlaştırılmışken sayfa çevirme
  kutu.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary || yakin()) return;
    if (is) bitir(is.gosteri);
    tut = { x: e.clientX, y: e.clientY, an: e.timeStamp, id: e.pointerId, son: [[e.clientX, e.timeStamp]] };
  });
  kutu.addEventListener('pointermove', (e) => {
    if (!tut || e.pointerId !== tut.id) return;
    const dx = e.clientX - tut.x, dy = e.clientY - tut.y;
    if (!tut.yon) {
      if (abs(dx) < 7 || abs(dx) < abs(dy)) return;
      if (sakin) { tut.yon = dx < 0 ? 1 : -1; return; }
      if (!basla(adim + (dx < 0 ? 1 : -1))) { tut = null; return; }
      tut.yon = dx < 0 ? 1 : -1; tut.x = e.clientX;
      kutu.setPointerCapture(e.pointerId); kutu.classList.add('tutuldu');
      return;
    }
    if (sakin || !is) return;
    tut.son.push([e.clientX, e.timeStamp]); if (tut.son.length > 5) tut.son.shift();
    const yol = sikistir((-tut.yon * dx) / (W * (cift ? 1.7 : 1.05)), 0, 0.98);
    const acik = acos(1 - 2 * yol) / PI;                 // dış kenar parmağın altında kalır
    ciz(tut.yon > 0 ? acik : 1 - acik);
  });
  const birak = (e, iptal) => {
    if (!tut || e.pointerId !== tut.id) return;
    const { x, y, yon, son: iz, an } = tut; tut = null;
    if (sakin) { if (yon && !iptal) git(adim + yon); return; }
    if (yon && is) {
      const [x0, a0] = iz[0], hiz = ((e.clientX - x0) / max(1, e.timeStamp - a0)) * -yon;
      const p = is.ileri ? is.t : 1 - is.t;
      const tamam = !iptal && (hiz > 0.25 || (p > 0.38 && hiz > -0.2));
      const varis = tamam === is.ileri ? 1 : 0;
      canlandir(varis, max(260, SURE * 0.75 * abs(varis - is.t)), () => bitir(!tamam));
    } else if (!yon && !iptal && e.timeStamp - an < 400 && abs(e.clientX - x) < 7 && abs(e.clientY - y) < 7) {
      const r = kutu.getBoundingClientRect(), o = (e.clientX - r.left) / r.width; // kenara dokunma
      if (o > 0.68) git(adim + 1); else if (o < 0.32) git(adim - 1);
    }
  };
  kutu.addEventListener('pointerup', (e) => birak(e, false));
  kutu.addEventListener('pointercancel', (e) => birak(e, true));
  kutu.addEventListener('dragstart', (e) => e.preventDefault());

  return {
    ileri: () => git((is && !is.gosteri ? is.hedef : adim) + 1),
    geri: () => git((is && !is.gosteri ? is.hedef : adim) - 1),
    git: (sayfa) => git(cift ? Math.ceil(sayfa / 2) : sayfa),
    gorunen: () => gorunen(),
    boyutla(en, ciftMi) {
      if (is) bitir(is.gosteri);
      const sayfa = gorunen()[0] ?? 0;
      W = en; cift = ciftMi;
      const H = round(en * oran);
      adim = cift ? Math.ceil(sayfa / 2) : sayfa;
      kutu.style.width = `${cift ? 2 * W : W}px`; kutu.style.height = `${H}px`;
      kutu.style.perspective = `${H * 2.3}px`;
      kutu.style.perspectiveOrigin = '50% 46%';
      kutu.classList.toggle('cift', cift);
      for (const e of [sol, sag, yaprak]) e.style.width = `${W}px`;
      sol.style.left = 0; sag.style.left = yaprak.style.left = `${cift ? W : 0}px`;
      yerlestir(); degisti(gorunen());
    },
    // İlk açılışta kapağı hafifçe kaldırıp "çevrilebilir" olduğunu gösterir
    gosteri() {
      if (sakin || is || tut || adim || !basla(1)) return;
      is.gosteri = true;
      canlandir(0.17, 650, () => { is.t = 0.17; canlandir(0, 600, () => bitir(true)); });
    },
  };
}
