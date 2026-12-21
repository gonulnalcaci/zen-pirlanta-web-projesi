# Sözlü savunma için uygulamalı çalışma

Her adımı ekranda gösterdikten sonra ilgili dosyayı açıp kararın nedenini kendi sözlerinle açıkla.

| Soru | İncelenecek dosya | Canlı deneme |
|---|---|---|
| Ürün listesi nereden geliyor? | app.vue, server-api/index.ts | /products?sort=asc&limit=3 yanıtı ile kartları karşılaştır. |
| Fiyat filtresini kapatınca seçim neden kayboluyor? | composables/useFilter.ts | Uygula ve kapat işlemlerinin draft ile filter üzerindeki etkisini göster. |
| Sepette iki farklı ölçü nasıl ayrılıyor? | stores/cart.ts | Aynı ürünü iki ölçüde ekle, sonra ilk ölçüyü tekrar ekle. |
| Bir atom neden Pinia kullanmıyor? | components/atoms/ZenHeart.vue ve components/organisms/ProductGrid.vue | Kalp durumunun prop, tıklamanın olay olarak taşındığını göster. |
| Hesaptaki veriler nasıl korunuyor? | middleware/auth.ts ve firestore.rules | Arayüz yönlendirmesi ile veritabanı sahiplik kontrolünü ayrı anlat. |
| Firebase açıkken kayıtlar nasıl yükleniyor? | plugins/firebase.client.ts | Çıkış yapıp tekrar giriş yap. Siparişi yeniden aç. |
| SSR, SSG, CSR hangi sayfalarda kullanılıyor? | nuxt.config.ts | Ürün, bilgi ve hesap yollarından birer örnek ver. |
| Mobil menü nasıl açılıyor? | SiteHeader.vue, OverlayHost.vue, MainNav.vue | Panel durumunu ve kategori alt gruplarını göster. |

## Küçük değişiklik alıştırması

ListingView.vue dosyasında sayfa başına 12 ürün gösteren dilimleme ve sayfa sayısı hesaplarını bul. Sabit bir pageSize tanımlayıp her iki hesabı 8 ürün için güncelle. Son sayfa, sıralama ve filtrelemeyi yeniden dene. Bu bir çalışma önerisidir, teslim sürümü 12 ürün kullanır.

