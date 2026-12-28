# Rota 24: ajanlar için kurallar

Strada (MIT, Three.js + Vite, sade JavaScript) üzerine kurulu Türkçe yarış oyunu.
Kullanıcıyla Türkçe konuş. Hangi ayarın nerede olduğu `OYUN.md` içinde.

## Çalışma şekli

- `main` dalı yayındaki oyundur: https://mustafacandemrr.github.io/rota-24/
- `main` dalına her push, `.github/workflows/yayin.yml` ile test edilir ve yayınlanır.
- Doğrudan `main` üzerinde çalışma. Güncel `main`den yeni dal aç (`codex/konu` gibi).
  Dalı `main`e kullanıcı onaylayınca al.
- Birden fazla ajan aynı klasörde çalışabilir. İşe başlamadan `git status` bak,
  senin yapmadığın değişiklikleri silme, geri alma veya stash'leme.
- `strada` uzak deposu orijinal projedir. Oraya push yapma.
- Repo herkese açık. Anahtar, şifre veya kişisel bilgi ekleme. Git e-posta ayarını değiştirme.

## Komutlar

- `npm ci`
- `npm run dev -- --port 5184` (5183 başka bir oturumda açık olabilir)
- `npm test` ve `npm run build`: her değişiklikten sonra ikisi de geçmeli

## Kod kuralları

- Koddaki İngilizce metinleri değiştirme, testler onlara bakıyor. Çeviriyi `src/dil.js` içine ekle.
- Kariyer modu yalnızca `src/boot.js` içindeki `launch({kariyer:true})` ile açılır.
- Kayıt anahtarı `rota24-kariyer-1`. Biçimini değiştirirsen eski kayıtlar çalışmaya devam etmeli.
- Site alt klasörde yayınlanıyor. Dosya yollarını `/` ile başlatma.
- İki kişilik sürüş ayrı sunucu istediği için kapalı.
- Lisans dosyalarını (`LICENSE`, `THREE-LICENSE.txt`, `QR-LICENSE.txt` ve `public/` kopyaları) silme.
