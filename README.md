# Sakura Workshop Studio 2.0

[Atölyeyi aç](https://viskiss51.github.io/Workshop.Web.Sakura.2.86/) · [Figma tasarımı](https://www.figma.com/design/hmqIrjJhBbD9RoDZEv3P1x) · [Önceki sürüm](https://github.com/Viskiss51/Workshop.Web.Sakura.2.86/tree/backup/pre-sakura-2-fdb32bd)

İkiniz aynı oda kodunu ve farklı adları kullanın. Atölyenizi oluşturun, bilet alın ve koçanı yırtın. Check-in düğmesi pasaporta damga ekler. Bir bileti silmek ilgili damgayı da kaldırır. Atölyeyi silmek daha önce kesilen biletleri silmez.

## Bu sürümde

- Göl sahnesi, gün ışığı ve gece seçenekleri, hareketi duraklatma ve sistemin azaltılmış hareket tercihi.
- Karakter stüdyosu, planlamaya hazır fikirler, sürpriz davetler ve ortak müzik kutusu. Gölde uyuyan kediye üç kez dokunun.
- Okutulduğunda hatıra mesajını açan QR, takvim dosyası ve ayrı A5 bilet, anı ve pasaport PDF’leri. Uzun notlar sayfalara bölünür. PDF sayfaları görseldir.
- Mobil ve masaüstü için sekmeli gezinme, klavyeyle kullanılabilir formlar ve yerel yazı tipleri. Uygulama harici betik yüklemez.
- Eski oturum anahtarı, oda yolu ve karakter kataloğu korunur. Bekleyen değişiklikler tarayıcıda saklanır. Sunucu sürümü değişmişse uygulama güncel oda üzerinde yeniden dener. Çakışmada önce yerel kopyanızı indirin. Profil menüsünden JSON arşivlerine erişebilirsiniz.

## Gizlilik

SAKURA2026 herkese açık örnek koddur. Yeni bir oda kodu üretin ve sadece birlikte çalışacağınız kişiyle paylaşın. Roller ve oda kodları kullanıcı kimliği doğrulamaz. Firebase erişim kuralları bu deponun dışındadır. Hassas bilgi paylaşmayın. QR bağlantısını gören herkes mesajı okuyabilir. Mesaj bağlantıda taşınır ve bilet daha sonra silinse bile okunabilir. Bağlantı odaya giriş sağlamaz.

## Geliştirme ve kontrol

Derleme gerekmez. Kök dizinde `python3 -m http.server 8000` çalıştırın ve [yerel siteyi](http://localhost:8000/) açın. Uygulama gerçek Firebase yapılandırmasını kullanır. Otomatik testlerde ağ istekleri taklit edilir.

- `node tests/room.cjs` komutu Node.js 22 ile eski kayıtları, eşzamanlı yazmaları, biletleri, karakterleri ve QR verisini sınar.
- `npm install --no-save playwright@1.56.1` ve `npx playwright install --with-deps chromium webkit firefox` sonrasında `node tests/browser.cjs` tarayıcı akışlarını çalıştırır.
- GitHub Actions üzerindeki **Sakura browser regression** iş akışı test dalında veya elle çalışır. Ekran görüntüleri ve indirilen örnekler beş gün saklanır.

## Kaynaklar

Figma renk değişkenleri ve çiçek simgesi doğrudan kullanılıyor. [Canva göl sahnesi](https://www.canva.com/M/MAHdzjdNsYo) ve [Canva çizim seti](https://www.canva.com/M/MAHdzquuIH0) müzik kutusunda, kartlarda, damgalarda ve PDF’lerde kullanılıyor. Tam ekran manzara ayrıca üretildi. Nunito ve QR kodlayıcı lisansları [Nunito-OFL.txt](assets/Nunito-OFL.txt) ve [QR-LICENSE.txt](QR-LICENSE.txt) dosyalarındadır.
