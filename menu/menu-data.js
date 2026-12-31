/*
 * MENÜ VERİSİ
 * Fiyat, ürün adı veya açıklama değiştirmek için yalnızca bu dosyayı düzenleyin.
 *
 * Tek fiyatlı ürün:   fiyat: 200
 * Çok fiyatlı ürün:   fiyatlar: [380, 700, 1050]   (sırası, bölümün "secenekler" / "sutunlar" sırasıyla aynıdır)
 * Fotoğraf üstünde büyük gösterilen ürün: vitrin: true
 *
 * Değişiklikten sonra PDF'i yenilemek için README.md dosyasına bakın.
 */
window.MENU = [
  {
    id: 'cakalli-menemeni',
    ad: 'Çakallı Menemeni',
    duzen: 'porsiyon',
    fotoBoy: 46,
    fotolar: [{ src: 'img/menemen.jpg', konum: '50% 78%' }],
    secenekler: ['Tek kişilik', 'Çift kişilik', 'Üç kişilik'],
    urunler: [
      { ad: 'Çakallı Menemeni', aciklama: 'Tereyağı, domates, kaşar peyniri, yumurta sarısı, isteğe bağlı yeşil biber', fiyatlar: [380, 700, 1050] },
      { ad: 'Kavurmalı Çakallı Menemeni', aciklama: 'Tereyağı, domates, kaşar peyniri, yumurta sarısı, kavurma, isteğe bağlı yeşil biber', fiyatlar: [480, 900, 1350] },
      { ad: 'Sucuklu Çakallı Menemeni', aciklama: 'Tereyağı, domates, kaşar peyniri, yumurta sarısı, kasap sucuğu, isteğe bağlı yeşil biber', fiyatlar: [460, 860, 1290] },
      { ad: 'Karışık Çakallı Menemeni', aciklama: 'Tereyağı, domates, kaşar peyniri, yumurta sarısı, kavurma ve kasap sucuğu, isteğe bağlı yeşil biber', fiyatlar: [500, 940, 1410] },
    ],
  },
  {
    id: 'tost-cesitleri',
    ad: 'Tost Çeşitleri',
    duzen: 'cift',
    fotoBoy: 57,
    fotolar: [{ src: 'img/tost.jpg', etiket: 'Ordu tost ekmeği' }, { src: 'img/bazlama.jpg', etiket: 'Bazlama ekmeği' }],
    sutunlar: ['Ordu', 'Bazlama'],
    urunler: [
      { ad: 'Kaşarlı Tost', aciklama: 'Ordu/Bazlama tost ekmeği, kaşar peyniri, tereyağı', fiyatlar: [200, 250] },
      { ad: 'Karışık Tost', aciklama: 'Ordu/Bazlama tost ekmeği, kaşar peyniri, kasap sucuğu, tereyağı', fiyatlar: [230, 280] },
      { ad: 'Sade Sucuklu Tost', aciklama: 'Ordu/Bazlama tost ekmeği, kasap sucuğu, tereyağı', fiyatlar: [230, 280] },
      { ad: 'Beyaz Peynirli Kaşarlı Tost', aciklama: 'Ordu/Bazlama tost ekmeği, beyaz peynir, kaşar peyniri, tereyağı', fiyatlar: [230, 280] },
      { ad: 'Kavurmalı Kaşarlı Tost', aciklama: 'Ordu/Bazlama tost ekmeği, kaşar peyniri, kavurma, tereyağı', fiyatlar: [360, 400] },
    ],
  },
  {
    id: 'yumurta-cesitleri',
    ad: 'Yumurta Çeşitleri',
    duzen: 'tekli',
    fotoBoy: 68,
    fotolar: [{ src: 'img/yumurta.jpg', konum: '45% 60%' }],
    urunler: [
      { ad: 'Sahanda Yumurta', aciklama: 'Tereyağı, iki adet yumurta', fiyat: 200 },
      { ad: 'Kaşar Peynirli Yumurta', aciklama: 'Tereyağı, kaşar peyniri, iki adet yumurta', fiyat: 230 },
      { ad: 'Beyaz Peynirli Yumurta', aciklama: 'Tereyağı, beyaz peynir, iki adet yumurta', fiyat: 230 },
      { ad: 'Sucuklu Yumurta', aciklama: 'Tereyağı, kasap sucuğu, iki adet yumurta', fiyat: 370 },
      { ad: 'Kavurmalı Yumurta', aciklama: 'Tereyağı, kavurma, iki adet yumurta', fiyat: 450 },
    ],
  },
  {
    id: 'diger-yiyecekler',
    ad: 'Diğer Yiyecekler',
    duzen: 'tekli',
    fotoBoy: 88,
    fotolar: [{ src: 'img/kuymak.jpg', konum: '50% 60%' }],
    urunler: [
      { ad: 'Kuymak', aciklama: 'Tereyağı, kavrulmuş mısır unu, kolot peyniri', fiyat: 380, vitrin: true },
      { ad: 'Kahvaltı Tabağı', aciklama: 'Domates, salatalık, beyaz peynir, kaşar peyniri, bal, tereyağı, siyah zeytin, yeşil zeytin', fiyat: 360 },
      { ad: 'Söğüş Tabağı', aciklama: 'Domates, salatalık', fiyat: 75 },
      { ad: 'Bal Tereyağı', fiyat: 75 },
      { ad: 'Patates Kızartması', fiyat: 170 },
    ],
  },
  {
    id: 'sicak-icecekler',
    ad: 'Sıcak İçecekler',
    duzen: 'sade',
    fotoBoy: 104,
    fotolar: [{ src: 'img/kahve.jpg', konum: '70% 60%' }],
    urunler: [
      { ad: 'Çay', fiyat: 25 },
      { ad: 'Fincan Çay', fiyat: 40 },
      { ad: 'Nescafe', fiyat: 50 },
      { ad: 'Oralet Çeşitleri', fiyat: 25 },
      { ad: 'Türk Kahvesi', fiyat: 70, vitrin: true },
    ],
  },
  {
    id: 'soguk-icecekler',
    ad: 'Soğuk İçecekler',
    duzen: 'sade',
    fotoBoy: 78,
    fotolar: [{ src: 'img/portakal.jpg', konum: '50% 70%' }],
    urunler: [
      { ad: 'Taze Sıkma Portakal Suyu', fiyat: 150, vitrin: true },
      { ad: 'Ev Yapımı Limonata', fiyat: 100 },
      { ad: 'Kapalı Ayran', fiyat: 50 },
      { ad: 'Coca Cola / Cola Zero', fiyat: 90 },
      { ad: 'Fanta', fiyat: 90 },
      { ad: 'İce Tea (Şeftali/Limon)', fiyat: 90 },
      { ad: 'Meyve Suyu (Karışık/Şeftali/Vişne)', fiyat: 75 },
      { ad: 'Gazoz', fiyat: 50 },
      { ad: 'Meyveli Soda (Elmalı/Limonlu)', fiyat: 35 },
      { ad: 'Sade Soda', fiyat: 30 },
      { ad: 'Su', fiyat: 20 },
    ],
  },
];
