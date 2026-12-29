# Yeşilay Eskişehir – 2026 yıl raporu videosu

- `yesilay-eskisehir-2026.mp4` – 1080×1920, 30 fps, 56 sn, sesli (Reels / Story / Shorts)
- `kapak.png` – Reels kapağı
- `src/` – videoyu üreten kod (canvas sahneleri) ve müzik sentezi

## Yeniden üretme

```bash
python3 src/muzik.py muzik.wav            # numpy + scipy gerekir
node src/render.js video goruntu.mp4      # playwright (chromium) + ffmpeg gerekir
ffmpeg -i goruntu.mp4 -i muzik.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 256k -shortest yesilay-eskisehir-2026.mp4
```

Metinler `src/scenes1.js` ve `src/scenes2.js` içinde.

## Videodaki bilgilerin kaynakları

| Bilgi | Kaynak |
|---|---|
| Yeşilay Haftası, Valilik Meydanı, sergi ve balonlar | eskisehir.meb.gov.tr (3 Mart 2026) |
| Doğa yürüyüşü, Kent Ormanı, pankart metni | haberler.com, gazeteanadolu.com (4 Mart 2026) |
| Bahar Fest, 5–6 Mayıs, ESOGÜ, atölye ve etkinlik adları | eskisehir1acik.adalet.gov.tr, ogu.edu.tr, iletisim.gov.tr |
| 13. Bisiklet Turu, 14 Haziran, 81 ilde eş zamanlı | haberler.com, sonhaber.com.tr ("300'den fazla"), zafergazetesi.org ("350") |
| Voleybol turnuvası, 21 Haziran finali, 2–0 | esgazete.com, sakaryagazetesi.com.tr, milliirade.com |
| "Bir Tıkla Başlar, Gerçeğe Dönüşür", 23 Eylül, ESOGÜ | eskisehirhukuk.ogu.edu.tr, shmyo.ogu.edu.tr |
| Yaşam Merkezi tanıtımı, Yunus Emre Kampüsü | haber26.com.tr, milliirade.com, haberler.com (Kasım 2026) |
| Bağımsızlık Şöleni, öğretmen konferansı | gzt26.com, haberler.com (Kasım 2026) |
| Bağımsızlık Yılı | ntv.com.tr, trthaber.com |
| Logo ve kurumsal renkler | yesilay.org.tr |

## Lisans notları

- Yazı tipi: Archivo (SIL Open Font License).
- Müzik ve efektler `src/muzik.py` ile sentezlendi; hazır örnek ya da kayıt kullanılmadı.
- Yeşilay logosu Türkiye Yeşilay Cemiyeti’ne aittir.
