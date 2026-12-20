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
