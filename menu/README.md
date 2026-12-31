# Menemenci Bilal Usta – sayfa çevirmeli QR menü

`index.html` dosyasını tarayıcıda açmanız yeterli; kurulum gerekmez. Yayına almak için bu klasörün tamamını sitenize yükleyin.

| Ne değişecek? | Nereden? |
| --- | --- |
| Fiyat, ürün, açıklama | `menu-data.js` |
| Fotoğraf | `img/` klasöründeki dosyayı aynı adla değiştirin |
| Renk, yazı tipi | `style.css` (en üstteki `:root`) |

Fiyat değiştirdikten sonra indirilebilir PDF'i de yenileyin:

```bash
npm i playwright && npx playwright install chromium
node pdf-olustur.mjs
```

Bir bölüme doğrudan bağlantı: `index.html#tost-cesitleri`, `#yumurta-cesitleri`, `#soguk-icecekler` …

Sayfa çevirme: [StPageFlip](https://github.com/Nodlik/StPageFlip) (MIT). Yazı tipleri: Big Shoulders Display ve Red Hat Text (OFL).
