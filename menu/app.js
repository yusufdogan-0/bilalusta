/* Menü sayfalarını kurar. Ürün ve fiyatlar menu-data.js içindedir; çevirme efekti cevir.js içindedir. */
{
  const $ = (id) => document.getElementById(id);
  const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const ORAN = 1020 / 595; // sayfa boyu / eni
  const duz = new URLSearchParams(location.search).has('duz');
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Parçalar ---------- */
  const KUYRUK = '<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12C22 3 46 0 62 0 77 0 90 1.4 100 3.4L96 8.2C82 5.4 66 4 52 4.4 34 5 16 7.6 0 12Z"/></svg>';
  const SAP = '<svg viewBox="0 0 180 50" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="M0 9C40 15 74 10 110 5 138 1 164 0 173 9 182 19 181 33 172 41 163 50 138 49 110 45 74 40 40 35 0 41ZM122 20C138 16 158 16 162 25 158 34 138 34 122 30 117 28 117 22 122 20Z"/></svg>';
  const fiyat = (f, etiket = 'p') => `<${etiket} class="fiyat">${kacis(f)}₺</${etiket}>`;
  const ad = (u) => `<h3>${kacis(u.ad).replace(/\(.*\)/, '<small>$&</small>')}</h3>`; // parantez içi küçük yazılır
  const aciklama = (u) => (u.aciklama ? `<p class="aciklama">${kacis(u.aciklama)}</p>` : '');
  const tava = (src, sapli) => `<div class="tava">${sapli ? SAP : ''}<img src="${kacis(src)}" alt=""></div>`;

  const listeler = {
    porsiyon: (b, urunler) => `<p class="not">${kacis(b.not)}</p><ul>${urunler.map((u) => `<li>${ad(u)}${aciklama(u)}
      <dl class="porsiyon">${u.fiyatlar.map((f, i) => `<div><dt>${kacis(b.secenekler[i])}</dt>${fiyat(f, 'dd')}</div>`).join('')}</dl></li>`).join('')}</ul>`,
    cift: (b, urunler) => `<div class="sutun">${b.secenekler.map((s) => `<span>${kacis(s)}</span>`).join('')}</div>
      <ul class="cift-fiyat">${urunler.map((u) => `<li>${ad(u)}${aciklama(u) || '<span></span>'}${u.fiyatlar.map((f) => fiyat(f)).join('')}</li>`).join('')}</ul>`,
    tekli: (b, urunler) => `<ul>${urunler.map((u) => `<li><div class="satir">${ad(u)}${fiyat(u.fiyat)}</div>${aciklama(u)}</li>`).join('')}</ul>`,
  };

  const bolumSayfasi = (b, i) => {
    const vitrin = b.urunler.find((u) => u.vitrin);
    const baslik = b.tekSatir ? `<span>${kacis(b.ad)}</span>` : b.ad.split(' ').map((k) => `<span>${kacis(k)}</span>`).join('');
    return `<section class="sayfa ${i % 2 ? 'sari' : 'siyah'} s-${b.id}" aria-label="${kacis(b.ad)}"><div class="ic">
      ${b.fotolar.map((f) => tava(f, b.sapli)).join('')}
      <h2>${baslik}${KUYRUK}</h2>
      ${vitrin ? `<div class="vitrin">${ad(vitrin)}${aciklama(vitrin)}${fiyat(vitrin.fiyat)}</div>` : ''}
      <div class="govde">${listeler[b.duzen](b, b.urunler.filter((u) => u !== vitrin))}</div>
    </div></section>`;
  };

  const sayfalar = [
    `<section class="sayfa sari kapak" aria-label="Kapak"><div class="ic"><img class="amblem" src="img/logo.svg" alt="Menemenci Bilal Usta"><h1>Menü${KUYRUK}</h1></div></section>`,
    ...MENU.map(bolumSayfasi),
    `<section class="sayfa siyah arka" aria-label="Arka kapak"><div class="ic"><img class="amblem" src="img/logo-zeminsiz.svg" alt="Menemenci Bilal Usta"></div></section>`,
  ];
  const adlar = ['Kapak', ...MENU.map((b) => b.ad), 'Arka kapak'];

  if (duz) {
    document.documentElement.classList.add('duz');
    $('sahne').outerHTML = sayfalar.join('');
    document.fonts.ready.then(() => { document.documentElement.dataset.hazir = '1'; });
  } else {
    const sahne = $('sahne'), son = sayfalar.length - 1;

    const guncelle = (gorunen) => {
      $('bolum').querySelector('b').textContent = gorunen.map((i) => adlar[i]).join(' · ');
      $('bolum').querySelector('i').textContent = `${gorunen.map((i) => i + 1).join('-')} / ${son + 1}`;
      $('geri').disabled = gorunen[0] === 0;
      $('ileri').disabled = gorunen.at(-1) === son;
      for (const d of $('dizin').children) d.toggleAttribute('aria-current', gorunen.includes(+d.dataset.i));
      const b = MENU[gorunen[0] - 1];
      try { history.replaceState(null, '', b ? `#${b.id}` : location.pathname + location.search); } catch {}
    };
    $('dizin').innerHTML = adlar.slice(0, -1).map((a, i) => `<button data-i="${i}"><span>${kacis(a)}</span><span>${i + 1}</span></button>`).join('');

    const karma = () => MENU.findIndex((b) => `#${b.id}` === location.hash) + 1;
    const ilk = karma();
    const kitap = Kitap({ kutu: $('kitap'), sayfalar, oran: ORAN, degisti: guncelle, sakin });

    const olc = () => {
      const w = sahne.clientWidth, h = sahne.clientHeight;
      if (h < 440) return [Math.floor(Math.min(w / 2, 440)), true]; // yatay telefon: büyük kalsın, dikey kaydırılsın
      const pay = w > 700 ? 56 : 0;
      const tek = Math.min(w, (h - pay) / ORAN), cift = Math.min((w - pay) / 2, (h - pay) / ORAN);
      return cift > tek * 0.8 ? [Math.floor(cift), true] : [Math.floor(tek), false];
    };
    let olcu = '';
    const boyutla = () => { const [en, cift] = olc(), y = `${en}|${cift}`; if (y !== olcu && en > 50) { olcu = y; kitap.boyutla(en, cift); } };
    boyutla();
    if (ilk) { const g = kitap.git; sahne.style.visibility = 'hidden'; g(ilk); kitap.boyutla(...olc()); sahne.style.visibility = ''; }

    const dizin = (ac) => { $('dizin').hidden = !ac; $('bolum').setAttribute('aria-expanded', ac); };
    $('ileri').onclick = kitap.ileri;
    $('geri').onclick = kitap.geri;
    $('bolum').onclick = () => dizin($('dizin').hidden);
    $('dizin').onclick = (e) => { const d = e.target.closest('button'); if (d) { kitap.git(+d.dataset.i); dizin(false); $('bolum').focus(); } };
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#dizin,#bolum')) dizin(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') kitap.ileri();
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') kitap.geri();
      else if (e.key === 'Escape') dizin(false);
    });
    addEventListener('hashchange', () => { const i = karma(); if (i && !kitap.gorunen().includes(i)) kitap.git(i); });
    let bekle;
    addEventListener('resize', () => { clearTimeout(bekle); bekle = setTimeout(boyutla, 120); });

    if (document.fullscreenEnabled) {
      $('tam').hidden = false;
      $('tam').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
    }
    if (!ilk) document.fonts.ready.then(() => setTimeout(kitap.gosteri, 900));
  }
}
