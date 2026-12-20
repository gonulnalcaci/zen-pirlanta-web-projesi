# Zen Studio · Web Programlama

[Zen Pırlanta](https://www.zenpirlanta.com/) geniş ürün ağacı, koleksiyonları ve çok adımlı alışveriş akışı nedeniyle seçildi. Yalnızca yerel eğitim demosudur. Gerçek satış, stok, kargo ve ödeme yoktur. Siteye ait logo veya fotoğraf alınmadı.

## Kurulum

Node.js 26.15.0 ve npm ile test edildi. TypeScript API doğrudan Node ile çalıştığından güncel Node 24 veya 26 kullanın. Windows PowerShell'de npm yerine npm.cmd yazılabilir.

1. Proje dizininde `npm install` çalıştırın.
2. Bir terminalde `npm run api` ile 127.0.0.1:3001 adresini başlatın.
3. İkinci terminalde `npm run dev` çalıştırıp terminalin verdiği localhost adresini açın. Bu oturumda hazır çalışan sürüm http://127.0.0.1:3031 adresindedir. API zaten çalışıyorsa ikinci bir kopya başlatmayın.

Yerel oturumda giriş penceresinde **Demo bilgilerini doldur** seçeneği bulunur. Hesap demo@example.test, şifre Demo1234 ve örnek sipariş Z1001. Yerel depolama yalnızca test içindir. Gerçek parola, kart veya kişisel bilgi girmeyin. Adres denemesi için 05000000000 ve Örnek Sokak 12 kullanılabilir. Ödeme test kodu 1234. Sipariş kaydı oturumdaki kullanıcıya aittir.

## Firebase

.env.example dosyasını .env olarak kopyalayın. Kendi Firebase web uygulamanızdaki apiKey, projectId ve authDomain değerlerini ilgili üç NUXT_PUBLIC_FIREBASE alanına girin. Yönetici anahtarı kullanmayın. Authentication içinde e-posta ve parola girişini, Firestore veritabanını ve yerel test alan adını etkinleştirin. firestore.rules kurallarını kendi eğitim projenize uygulayın. Sunucuyu yeniden başlatın. Bu modda yeni bir deneme hesabı oluşturun. Yerel örnek hesap buluta aktarılmaz. users, carts, favorites, addresses, orders ve reviews koleksiyonları kullanıcı kimliğine göre ayrılır. Şifre sıfırlama e-postası yalnızca Firebase modunda gönderilir.

## Yapı ve render

| Tür | Rotalar | Gerekçe |
|---|---|---|
| SSR | /, /arama, /kategori/[slug], /marka/[slug], /kampanya/[slug], /urun/[id], /koleksiyonlar, /magazalar, /favoriler, /siparis-takip | HTML ilk istekte hazırdır. Kişisel alanlar istemcide açılır. |
| SSG | /bilgi/ altında hakkimizda, sss, iletisim, gizlilik, iade, kosullar, teslimat, rehber, bakim, kart | Nadiren değişen içerik derlemede üretilir. |
| CSR | /uyelik/ altında giris, kayit, sifre · /hesap/ altında profil, adresler, favoriler, yorumlar, siparisler, siparis/[id] · /sepet · /odeme/ altında adres, kargo, odeme, onay | Oturuma ve tarayıcıdaki sepete bağlı ekranlar. |
| Hata | error.vue | 404 ve genel hata görünümü. |

- pages rotaları, layouts dört sayfa iskeletini, components ise atoms, molecules ve organisms katmanlarını içerir.
- stores beş Pinia deposunu, composables ortak mantığı, middleware erişim kontrollerini, types veri sözleşmelerini içerir.
- app.vue Express üzerinden katalog alır. server-api/data.json 140 ürün, 15 kategori, 8 marka ve 5 örnek mağaza içerir. Arayüz filtreleri küçük katalog üzerinde istemcide çalışır. API aynı zamanda /products ve /search uçlarında q, category, brand, min, max, page, limit ve sort=asc|desc parametrelerini destekler.
- plugins/firebase.client.ts oturum ve kayıt işlemlerini yürütür. public klasöründe üretilmiş görseller bulunur.

## Doğrulama

API açıkken `npm test`, `npm run check`, `npm run generate` ve `npm run build` komutlarını sırayla kullanın. Son iki komut aynı çıktı dizinini kullanır. Üretim için build ardından `node .output/server/index.mjs` çalıştırın. Çalışan sitenin bağlantı testi `npm run links` ile yapılır. Varsayılan adres localhost:3000, PowerShell'de farklı adres için önce `$env:SITE='http://127.0.0.1:3031'` yazın.

## Sınırlar

İkinci sürümde canlı ana sayfa, yüzük listesi ve ürün detayı görsel olarak incelendi. Üyelik ekranları, özel kampanyalar, alt menüler ve tüm canlı içerik için birebir eşleşme garanti edilmez. Fotoğraflar 20 örnek modelle sınırlı. Galeride tam görünüm ve yakın plan var. Demo.mp4 ilk sürümde tarayıcıdan alınan aşama görüntülerinden oluşur, referansla yan yana çekim yoktur. Bulut bağlantısı, parola e-postası ve uzak depo erişimi doğrulanmadı. Git geçmişi test edilen çalışmanın mantıksal parçalarına göre sonradan düzenlendi. Proje yayımlanmadı.

