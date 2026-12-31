# Menemenci Bilal Usta – sayfa çevirmeli QR menü

`index.html` dosyasını tarayıcıda açmanız yeterli; kurulum gerekmez. Yayına almak için bu klasörün tamamını sitenize yükleyin.

**Ücretsiz yayın (GitHub Pages):** Depoda Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, `/ (root)` → Save.
Adres: https://yusufdogan-0.github.io/bilalusta/ (masa kartı ve QR kod bu adrese gider: `qr/` klasörü)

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

Sayfa çevirme efekti `cevir.js` içindedir, dış kütüphane kullanmaz. Hızı `SURE`, kıvrımı `KIVRIM` değeriyle ayarlanır.
Yazı tipleri: Kaushan Script, Urbanist, ₺ işareti için Montserrat (hepsi OFL).
