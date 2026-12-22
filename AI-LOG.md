# Ajan günlüğü

Araçlar Codex, Node.js, ImageGen, Chrome, Playwright ve FFmpeg. Kullanıcı istemi Zen Pırlanta referansına uygun kapsamlı ve bağlantıları çalışan bir dönem projesiydi. Aşağıdakiler ajanın görev ayrıştırmasıdır. Ayrı öğrenci istemleri veya öğrenci tarafından yapılmış düzeltmeler değildir.

| Görev | Çıktı ve değerlendirme |
|---|---|
| PDF içeriğini incele | pdf-parse ile yedi sayfa okundu. Birebir benzerlik ile özgün içerik kuralı birlikte ele alındı. |
| Sayfa ağacını belirle | Herkese açık menüler incelendi. Doğrulama ekranı nedeniyle tüm sayfalar karşılaştırılamadı. |
| Özgün vitrin oluştur | ImageGen ile yüzük ve ürün tablosu üretildi. Sharp ile WebP dosyaları hazırlandı. |
| Yığını kur | En yeni Pinia modülü sürüm uyuşmazlığı çıkardı. Pinia 3 için Nuxt modülü 0.11.3 seçildi. |
| REST servisini kur | Node modül biçimi ESM olarak düzeltildi. Ürün detayı yerel istekte döndü. |
| Sepet ve hesap verisini ayır | Pinia store otomatik içe aktarımında hata çıktı. emptyData ayrı composable oldu. |
| Firebase bağdaştırıcısını yaz | Altı koleksiyon ve sahiplik kuralları oluşturuldu. Bulut hesabı olmadan yerel demo doğrulandı. |
| Çok adımlı sipariş oluştur | Kart bilgisi yerine 1234 kodu seçildi. Chrome testinde sipariş geçmişine ulaşıldı. |
| Mobil hizalamayı kontrol et | Arama satırı 390 pikselde sarıldı. CSS seçicisi daraltıldı ve ekran yeniden incelendi. |
| Statik çıktıyı kontrol et | Filtre sorguları Windows üzerinde aynı önbellek dosyasına yazdı. Sorgulu kopyalar üretimden çıkarıldı, eşzamanlılık azaltıldı. |
| Eksik sayfa verilerini düzelt | Bilgi sayfalarının ön yükleme istekleri 404 verdi. On rota açıkça ön üretime eklendi. |
| İç bağlantıları test et | 205 URL ve geçersiz ürün senaryosu doğrulandı. Yanıt testi bütün düğmelerin davranışını kapsamaz. |
| Demo ve teslimi hazırla | 31 tarayıcı görüntüsü videoya dönüştürüldü. Referans tarayıcı doğrulamasını geçmedi. Test edilmiş dosyalar yerel Git deposunda işlevlerine göre bölündü. |

Öğrencinin ayrıca yaptığı bir değişiklik bu oturumda bildirilmedi.


## İkinci sürüm
Kullanıcı daha yakın bir eşleşme istedi. Codex uygulama içi tarayıcıda canlı mağazanın dar ve geniş ekranlarını inceleyebildi. ImageGen ile portre, kış vitrini ve dört katalog görseli üretildi. Başlık, menüler, ürün kartları, hizmet şeridi ve detay sayfası değiştirildi. İlk sürümün videosu güncel tasarımı göstermiyor.

## Üçüncü inceleme ve doğrulamalar

Öğrenci referansla tekrar karşılaştırma ve rubrik kontrolleri istedi. Aşağıdaki düzeltmeler Codex tarafından yapıldı.

1. Canlı menüde 7 sütun ve ikinci satırdaki taş çeşitleri görüldü. ImageGen ile üretilen 16 yüzük görseli kullanılarak 48 katalog kaydı eklendi. Menü bağlantıları filtre sorgularına bağlandı.
2. Mobil menünün ilk uygulaması tüm ekranı kaplıyordu. Gerçek örnekte başlığın altında açıldığı görüldü. Panel boyutu ve kategori açma davranışı değiştirildi.
3. Fiyat, karat, kategori ve gönderim seçimi ayrı bir taslakta tutuldu. Zümrüt ve hızlı kargo birlikte denendi. 3 sonuçtan 1 ürüne inildi.
4. Referansta ikinci ziyarette görülen aralık sayacı eklendi. Sayaç tarayıcı saatine göre çalışır. Üçüncü taraf çerez hizmeti yerine yerel tercih kaydı kullanıldı.
5. Firebase CLI ve Java ile iki emülatör başlatıldı. Firebase SDK testi 6 koleksiyonda kullanıcı erişimini ve farklı hesapla erişimin reddedildiğini doğruladı.
6. İlk tarayıcı oturumu başarısız oldu. Nuxt çalışma zamanında emülatör bayrağı sayı olarak geldi. Ayar metne dönüştürülüp demo proje denetimi eklendi. Giriş ve siparişin yenileme sonrası kalıcılığı tekrar denendi.
7. Temiz bir dizinde npm ci, yedi test ve statik üretim çalıştı. Nuxt 425 rota ve veri çıktısı üretti. Bunlar benzersiz sayfa sayısı değildir.
8. Bağlantı denetimi hem yerel hem Firebase emülatörlü sürümde 323 adresi taradı. Geçersiz ürünün 404 verdiği kontrol edildi.
9. Uygulama içi tarayıcı, Sharp ve FFmpeg ile yan yana ekranların ve alışveriş adımlarının yer aldığı güncel demo hazırlandı. Önceki sürüm videosu değiştirildi.


## Ana sayfanın son karşılaştırması

Kullanıcı ana giriş ekranındaki eksiklerin tamamlanmasını ve yeniden kontrol edilmesini istedi. Codex, uygulama içi tarayıcıda görünen referans ile ana sayfanın bölüm sırasını karşılaştırdı. ImageGen ile özgün kampanya, kesim ve rehber görselleri üretildi. Sekiz kampanya bandı, Zen Fancy, sosyal galeri, karat rehberi, ödeme bilgisi ve yerel garanti formu eklendi. Marka reklamı yerine kar animasyonu ve sentezlenmiş müzik kullanıldı.

Tarayıcıda üçüncü slayt, sosyal ürün penceresi ve açılır rehber denendi. Mobil incelemede fiyatların satıra bölündüğü görüldü ve CSS başlık seçicisi daraltıldı. İki yerel yapılandırmada 336 adres, 54 medya dosyası ve geçersiz ürün yanıtı denetlendi. HTTP yanıtı tek başına oturum gerektiren her etkileşimi doğrulamaz.


## Hizmet açıklamaları

Kullanıcının ekran görüntüsüne göre altı hizmete kırmızı üst kenarlı açıklama kutusu eklendi. Önceki kaydırma alanı kutuları kesebileceği için dar ekranda üç sütunlu düzen kullanıldı. Klavye odağı, Escape ve dokunmatik kullanım için ayrı davranışlar tanımlandı.


## Görsel kategori menüleri

Kullanıcı, yüzük menüsü örneğine göre ürün çeşitliliği istedi. Codex ve ImageGen ile 72 yeni ürün ve 12 kategoriye özel model bağlantıları hazırlandı. Ürün seçenekleri görsel numarasından bağımsız hale getirildi. İlk çıktıda Türkçe karakterler bozuldu. UTF-8 katalog yeniden üretildi. Yerel ağ bağlantısı kısıtlandığından Express testleri bellek içi isteklerle ve statik üretim yerel JSON ile çalıştırıldı.

## Son arayüz karşılaştırması

Canlı sayfanın sayaç, liste, safir yüzük ve boş sepet bölümleri incelendi. Eski API 188 ürün döndürdüğü için yeni katalog ayrı bir portta açıldı. Model şeridi, ürün kodu araması, ürün yolu, yorum bağlantısı, paylaşma, sıralama ve sepet iyileştirildi. TypeScript, üretim derlemesi ve sekiz otomatik test geçti. Üretim çıktısı üzerinde 416 adres ve 260 ürün kodu kontrol edildi. Geçersiz ürün 404 döndürdü. Yeni portta görsel tarayıcı doğrulaması yapılamadı.

## Demo videosu

PDF’deki karşılaştırma ve sipariş akışı şartları için 34 sahnelik bir video düzenlendi. Sharp ile mevcut ekran kareleri ve güncel katalog görselleri başlıklarla yerleştirildi. Önceki sürüm görüntüleri etiketlendi. FFmpeg ile 1920 × 1080 H.264 çıktının 2380 karesi baştan sona çözümlendi.
