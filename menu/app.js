/* Sayfa çevirmeli menü. Ürün ve fiyatlar menu-data.js içindedir; bu dosyaya dokunmanız gerekmez. */
{
  const $ = (id) => document.getElementById(id);
  const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const ORAN = 1020 / 595; // sayfa boyu / eni
  const duz = new URLSearchParams(location.search).has('duz');
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sayfa şablonları ---------- */
  const fiyat = (f, etiket = 'div') => `<${etiket} class="fiyat">${kacis(f)}₺</${etiket}>`;
  const ad = (u) => `<h3 class="ad">${kacis(u.ad)}</h3>`;
  const aciklama = (u) => (u.aciklama ? `<p class="aciklama">${kacis(u.aciklama)}</p>` : '');

  const uste = (u) => `<div class="uste">${ad(u)}<div class="alt">${fiyat(u.fiyat)}${u.aciklama ? `<p>${kacis(u.aciklama)}</p>` : ''}</div></div>`;

  const listeler = {
    porsiyon: (b, urunler) => `<ul class="liste">${urunler.map((u) => `<li>${ad(u)}
      <dl class="porsiyon">${u.fiyatlar.map((f, i) => `<div><dt>${kacis(b.secenekler[i])}</dt>${fiyat(f, 'dd')}</div>`).join('')}</dl>${aciklama(u)}</li>`).join('')}</ul>`,
    cift: (b, urunler) => `<div class="sutun" aria-hidden="true">${b.sutunlar.map((s) => `<span>${kacis(s)}</span>`).join('')}</div>
      <ul class="liste cift">${urunler.map((u) => `<li><div>${ad(u)}${aciklama(u)}</div>${u.fiyatlar.map((f) => fiyat(f)).join('')}</li>`).join('')}</ul>`,
    tekli: (b, urunler) => `<ul class="liste tekli">${urunler.map((u) => `<li><div>${ad(u)}${aciklama(u)}</div>${fiyat(u.fiyat)}</li>`).join('')}</ul>`,
    sade: (b, urunler) => `<ul class="liste sade" style="--ad:${urunler.length > 6 ? 5.3 : 7}cqw">${urunler.map((u) => `<li>${ad(u)}${fiyat(u.fiyat)}</li>`).join('')}</ul>`,
  };

  const bolumSayfasi = (b, i) => {
    const vitrin = b.urunler.find((u) => u.vitrin);
    const urunler = b.urunler.filter((u) => u !== vitrin);
    const [foto] = b.fotolar;
    const gorsel = b.fotolar.length > 1
      ? b.fotolar.map((f) => `<figure><img src="${kacis(f.src)}" alt=""><figcaption>${kacis(f.etiket)}</figcaption></figure>`).join('')
      : `<img src="${kacis(foto.src)}" alt="" style="object-position:${foto.konum || 'center'}">`;
    return `<section class="sayfa ${i % 2 ? 'sag' : 'sol'}" aria-label="${kacis(b.ad)}"><div class="ic">
      <div class="foto ${b.fotolar.length > 1 ? 'ikili' : ''}" style="height:${b.fotoBoy}cqw">${gorsel}<h2 style="font-size:var(--b${i},12cqw)">${kacis(b.ad)}</h2>${vitrin ? uste(vitrin) : ''}<img class="logo" src="img/logo.svg" alt=""></div>
      ${listeler[b.duzen](b, urunler)}
      <div class="dip">${i + 2}</div>
    </div></section>`;
  };

  const sayfalar = [
    `<section class="sayfa kapak" aria-label="Kapak"><div class="ic"><img src="img/logo.svg" alt="Menemenci Bilal Usta"><p>Menü</p></div></section>`,
    ...MENU.map(bolumSayfasi),
    `<section class="sayfa arka" aria-label="Arka kapak"><div class="ic"><img src="img/logo-zeminsiz.svg" alt="Menemenci Bilal Usta"></div></section>`,
  ];
  const adlar = ['Kapak', ...MENU.map((b) => b.ad), 'Arka kapak'];

  /* Bölüm başlıklarını sayfa genişliğine (%92) tam oturt */
  const basliklariOturt = async () => {
    const yazilar = MENU.map((b) => b.ad.toLocaleUpperCase('tr'));
    try { await document.fonts.load('900 100px "Big Shoulders"', yazilar.join('')); } catch {}
    const cizim = document.createElement('canvas').getContext('2d');
    cizim.font = `900 100px ${getComputedStyle(document.documentElement).getPropertyValue('--baslik')}`;
    yazilar.forEach((y, i) => document.documentElement.style.setProperty(`--b${i}`, `${(9200 / cizim.measureText(y).width).toFixed(2)}cqw`));
    document.documentElement.style.setProperty('--bm', `${(9000 / cizim.measureText('MENÜ').width).toFixed(2)}cqw`);
  };

  /* ---------- Kitap ---------- */
  const sahne = $('sahne');
  let kitap = null, suanki = 0, olcu = '';

  const olc = () => {
    const w = sahne.clientWidth, h = sahne.clientHeight;
    if (h < 480) { // yatay telefon: sayfalar büyük kalsın, dikey kaydırılsın
      const en = Math.floor(Math.min(w / 2, 440));
      return { en, cift: true };
    }
    const pay = w > 700 ? 40 : 0;
    const tek = Math.min(w, (h - pay) / ORAN), cift = Math.min((w - pay) / 2, (h - pay) / ORAN);
    return cift > tek * 0.8 ? { en: Math.floor(cift), cift: true } : { en: Math.floor(tek), cift: false };
  };

  const guncelle = () => {
    const son = sayfalar.length - 1, cift = kitap.getOrientation() === 'landscape';
    const gorunen = cift && suanki > 0 && suanki < son ? [suanki, suanki + 1] : [suanki];
    $('bolum').querySelector('b').textContent = gorunen.map((i) => adlar[i]).join(' · ');
    $('bolum').querySelector('i').textContent = `${gorunen.map((i) => i + 1).join('-')} / ${son + 1}`;
    $('geri').disabled = suanki === 0;
    $('ileri').disabled = gorunen.at(-1) >= son;
    for (const d of $('dizin').children) d.toggleAttribute('aria-current', gorunen.includes(+d.dataset.i));
    // Çift sayfada kapak ve arka kapak ortada dursun
    kitap.kutu.style.transform = cift ? `translateX(${suanki === 0 ? -25 : suanki >= son ? 25 : 0}%)` : '';
    try { history.replaceState(null, '', MENU[suanki - 1] ? `#${MENU[suanki - 1].id}` : location.pathname + location.search); } catch {}
  };

  const kur = () => {
    const { en, cift } = olc(), yeni = `${en}|${cift}`;
    if (yeni === olcu || en < 50) return;
    olcu = yeni;
    const kutu = document.createElement('div');
    kutu.className = 'kaydir';
    kutu.style.width = `${cift ? en * 2 : en}px`;
    const ic = document.createElement('div');
    ic.innerHTML = sayfalar.join('');
    kutu.append(ic);
    sahne.replaceChildren(kutu);
    kitap = new St.PageFlip(ic, {
      width: en, height: Math.round(en * ORAN), size: 'fixed', showCover: true, usePortrait: true,
      startPage: suanki, flippingTime: 700, maxShadowOpacity: 0.4, mobileScrollSupport: true, swipeDistance: 20, showPageCorners: !azHareket,
    });
    kitap.kutu = kutu;
    kitap.loadFromHTML(ic.querySelectorAll('.sayfa'));
    suanki = kitap.getCurrentPageIndex();
    kitap.on('flip', (e) => { suanki = e.data; guncelle(); });
    // Kapak açılırken kitabı aynı anda ortala
    kitap.on('changeState', (e) => { if (e.data === 'flipping') kutu.style.transform = ''; else if (e.data === 'read') guncelle(); });
    guncelle();
  };

  const git = (i) => {
    if (azHareket || Math.abs(i - suanki) > 2) kitap.turnToPage(i); else kitap.flip(i);
    suanki = kitap.getCurrentPageIndex();
    guncelle();
  };
  const ileri = () => (azHareket ? kitap.turnToNextPage() : kitap.flipNext());
  const geri = () => (azHareket ? kitap.turnToPrevPage() : kitap.flipPrev());

  const dizin = (ac) => {
    $('dizin').hidden = !ac;
    $('bolum').setAttribute('aria-expanded', ac);
  };

  if (duz) {
    document.documentElement.classList.add('duz');
    sahne.outerHTML = sayfalar.join('');
    basliklariOturt().then(() => document.fonts.ready).then(() => { document.documentElement.dataset.hazir = '1'; });
  } else {
    $('dizin').innerHTML = adlar.slice(0, -1).map((a, i) => `<button data-i="${i}"><span>${kacis(a)}</span><span>${i + 1}</span></button>`).join('');
    const karma = () => MENU.findIndex((b) => `#${b.id}` === location.hash) + 1;
    suanki = karma();
    kur();
    basliklariOturt();

    $('ileri').onclick = ileri;
    $('geri').onclick = geri;
    $('bolum').onclick = () => dizin($('dizin').hidden);
    $('dizin').onclick = (e) => { const d = e.target.closest('button'); if (d) { git(+d.dataset.i); dizin(false); $('bolum').focus(); } };
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#dizin,#bolum')) dizin(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') ileri();
      else if (e.key === 'ArrowLeft') geri();
      else if (e.key === 'Escape') dizin(false);
    });
    addEventListener('hashchange', () => { const i = karma(); if (i && i !== suanki) git(i); });
    let bekle;
    addEventListener('resize', () => { clearTimeout(bekle); bekle = setTimeout(kur, 150); });
  }
}
