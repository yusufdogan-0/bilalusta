/*
 * MENÜ VERİSİ
 * Fiyat, ürün adı veya açıklama değiştirmek için yalnızca bu dosyayı düzenleyin.
 *
 * Tek fiyatlı ürün:   fiyat: 200
 * Çok fiyatlı ürün:   fiyatlar: [380, 700, 1050]   (sırası, bölümün "secenekler" sırasıyla aynıdır)
 * Fotoğrafın yanında büyük gösterilen ürün: vitrin: true
 *
 * Değişiklikten sonra PDF'i yenilemek için README.md dosyasına bakın.
 */
window.MENU = [
  {
    id: 'cakalli-menemeni',
    ad: 'Çakallı Menemeni',
    duzen: 'porsiyon',
    fotolar: ['img/menemen.jpg'],
    sapli: true,
    tekSatir: true,
    secenekler: ['Tek', 'Çift', 'Üç'],
    not: 'Tek, çift ve üç kişilik porsiyon',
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
    fotolar: ['img/tost.jpg', 'img/bazlama.jpg'],
    tekSatir: true,
    secenekler: ['Ordu tost ekmeği', 'Bazlama ekmeği'],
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
    fotolar: ['img/yumurta.jpg'],
    sapli: true,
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
    fotolar: ['img/kuymak.jpg'],
    sapli: true,
    tekSatir: true,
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
    duzen: 'tekli',
    fotolar: ['img/kahve.jpg'],
    tekSatir: true,
    urunler: [
      { ad: 'Çay', fiyat: 25 },
      { ad: 'Fincan Çay', fiyat: 40 },
      { ad: 'Nescafe', fiyat: 50 },
      { ad: 'Oralet Çeşitleri', fiyat: 25 },
      { ad: 'Türk Kahvesi', fiyat: 70 },
    ],
  },
  {
    id: 'soguk-icecekler',
    ad: 'Soğuk İçecekler',
    duzen: 'tekli',
    fotolar: ['img/portakal.jpg'],
    urunler: [
      { ad: 'Taze Sıkma Portakal Suyu', fiyat: 150 },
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
