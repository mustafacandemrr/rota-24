# Rota 24

[Strada](https://github.com/Leonxlnx/Strada) (MIT) üzerine kurulu Türkçe yarış oyunu.
`LICENSE`, `THREE-LICENSE.txt` ve `QR-LICENSE.txt` dosyaları dağıtımda kalmalı.

- Yayındaki oyun: https://mustafacandemrr.github.io/rota-24/ (`main` dalından otomatik yayınlanır)
- Çalıştır: `npm run dev -- --port 5183` ve http://127.0.0.1:5183
- Test: `npm test`
- Tek dosyalık sürüm: `npm run portable` (`play/` klasörüne yazar)

| Ne değişecek | Dosya |
| --- | --- |
| Oyunun adı | `src/marka.js` (sekme adı için `index.html`) |
| Araba fiyatları, ödüller, görevler | `src/kariyer.js` |
| Türkçe metinler | `src/dil.js` |

Kariyer kaydı tarayıcıda `rota24-kariyer-1` anahtarında durur.
