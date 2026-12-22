# Zen Studio · Dönem projesi kısa raporu

## Amaç

Zen Pırlanta örneğinden hareketle ürün keşfinden sipariş takibine kadar uzanan bir ön yüz geliştirildi. Nuxt sayfaları ortak bileşenlerle kuruldu. Express herkese açık örnek kataloğu sağlar. Pinia oturum, sepet, favori, katalog ve panel durumlarını yönetir.

## Zorluklar ve çözümler

En belirgin teknik sorun, aynı kategoriye giden filtreli bağlantıların Windows üzerinde statik üretim sırasında çakışmasıydı. Sorgulu kopyalar ön üretimden çıkarılıp işleme sırası sınırlandı. İkinci sorun bilgi sayfalarının ön yükleme isteklerinde görüldü. Bu sayfaların yolları derleme ayarına açıkça eklendi. Mobil görünümde arama düğmesinin alt satıra düşmesi tarayıcı görüntüsünden tespit edilip CSS ile düzeltildi.

## Yapay zekânın katkısı ve sınırları

Codex dosya yapısını, örnek veriyi, Vue bileşenlerini, kullanıcı veri katmanını ve testleri üretti. ImageGen özgün ürün fotoğrafları sağladı. İlk bağımlılık seçimi ve otomatik içe aktarımlar hatalıydı. Kurulum ve tip kontrolleri bu sorunları ortaya çıkardı. İlk denemede erişim sınırlıydı. Uygulama içi tarayıcı sonraki incelemelerde ana sayfa, kategori, menü, filtre, ürün detayı ve boş sepetin görsel karşılaştırılmasını sağladı.

## Doğrulama sonuçları

- Yüzük menüsünde güncel katalogda dört zümrüt yüzük var. İkisi hızlı kargoya uygun. İki adet ürünün toplamı 52.440 TL oldu.
- Firestore ve Authentication emülatörleriyle altı koleksiyon test edildi. İkinci kullanıcının ilk kullanıcının belgelerine okuma ve yazma istekleri reddedildi.
- Tarayıcıda ilk bulut SDK oturum denemesi, ayar tipindeki fark yüzünden başarısız oldu. Ayar düzeltildikten sonra deneme hesabından sipariş tamamlandı. Yenileme sonrasında sipariş numarası ve tutarı tekrar doğrulandı.
- Önceki sürümde temiz kurulumda yedi otomatik test geçti. Üretim derlemesi, tip denetimi ve statik üretim tamamlandı. Her iki yerel yapılandırmada 336 adres, 54 medya dosyası ve geçersiz ürün senaryosu kontrol edildi.

## Kapsam

40 sayfa dosyası ve 260 örnek ürün bulunuyor. Karşılaştırma videosu referansın ve yerel projenin tarayıcı görüntülerini içerir. Canlı katalog, bütün özel ekranlar ve gerçek dış servisler için birebir eşleşme doğrulanmadı. Proje yalnızca eğitim ve yerel gösterim amaçlıdır.


## Ana sayfanın son sürümü

Sekiz kampanya bandı, dört kesim sayfası, ürün pencereli sosyal galeri, üç rehber kartı ve açılır bilgi bölümü eklendi. Üçüncü slaytta özgün görsel, kar animasyonu ve isteğe bağlı müzik var. Garanti kaydı örneği Z168 koduyla tarayıcıda denenebilir. Sosyal simgeler yerel seçkiye açılır. Set ve charm sayfaları örnek katalogdaki tamamlayıcı ürünleri ve bileklikleri listeler. Demo.mp4 (3 dakika 58 saniye) güncel katalogdan örnekler ve önceki sürüme ait etiketli alışveriş ekranlarını içerir. Anlatım yazılıdır.


Son kontrolde güncel Express kataloğuyla sekiz test geçti. Üretim çıktısında 416 adres ve 260 ürün kodu denetlendi. Yeni sürümün tarayıcıda görsel karşılaştırması tamamlanamadı.
