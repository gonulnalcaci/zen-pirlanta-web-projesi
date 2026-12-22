# Zen Studio · Web Programlama

[Zen Pırlanta](https://www.zenpirlanta.com/) geniş ürün ağacı, koleksiyonları ve çok adımlı alışveriş akışı nedeniyle seçildi. Yalnızca yerel eğitim demosudur. Gerçek satış, stok, kargo ve ödeme yoktur. Uygulama özgün görseller kullanır. Demo videosunda karşılaştırma amacıyla referans ekranları da yer alır.

## Kurulum

Node.js 26.15.0 ve npm ile test edildi. TypeScript API doğrudan Node ile çalıştığından güncel Node 24 veya 26 kullanın. Windows PowerShell'de npm yerine npm.cmd yazılabilir.

1. Proje dizininde `npm install` çalıştırın.
2. Bir terminalde `npm run api` ile 127.0.0.1:3001 adresini başlatın.
3. İkinci terminalde `npm run dev` çalıştırıp terminalin verdiği localhost adresini açın. Varsayılan API adresi http://127.0.0.1:3001 olup birden fazla sürüm aynı anda çalıştırılacaksa her sürüm için farklı port seçin.

Yerel oturumda giriş penceresinde **Demo bilgilerini doldur** seçeneği bulunur. Hesap demo@example.test, şifre Demo1234 ve örnek sipariş Z1001. Yerel depolama yalnızca test içindir. Gerçek parola, kart veya kişisel bilgi girmeyin. Adres denemesi için 05000000000 ve Örnek Sokak 12 kullanılabilir. Ödeme test kodu 1234. Sipariş kaydı oturumdaki kullanıcıya aittir.

## Firebase Emulator Suite ile yerel doğrulama

Firebase SDK testi için aşağıdaki emülatör ayarlarını kullanın. Yukarıdaki demo hesabı ve sipariş geçerlidir. Emülatörler yeniden başlatılınca demo verilerini yeniden oluşturun. Varsayılan yerel mod bu adımları gerektirmez.

1. Java 17 ile test edildi. Proje kökünde `npx firebase-tools@13.35.1 emulators:start --project demo-zen-local --only auth,firestore` komutunu çalıştırın.
2. Ayrı terminalde `npm run firebase` çalıştırın. Bu işlem yalnızca demo-zen-local üzerinde deneme hesaplarını hazırlar, örnek kayıtları sıfırlar ve erişim kurallarını kontrol eder. Yetkisiz yazma testinde PERMISSION_DENIED beklenir. Testin sonunda OK görünür.
3. Aşağıdaki ayarları .env dosyasına ekleyin. API açıkken Nuxt’u yeniden başlatın. Sıfırlama bağlantısı emülatör terminalinde görüntülenir.

```dotenv
NUXT_PUBLIC_FIREBASE_KEY=demo-only
NUXT_PUBLIC_FIREBASE_PROJECT=demo-zen-local
NUXT_PUBLIC_FIREBASE_DOMAIN=demo-zen-local.firebaseapp.com
NUXT_PUBLIC_FIREBASE_EMULATOR=1
```

## Firebase bulut bağlantısı

Bulut için emülatör değerini 0 yapın.

.env.example dosyasını .env olarak kopyalayın. Kendi Firebase web uygulamanızdaki apiKey, projectId ve authDomain değerlerini ilgili üç NUXT_PUBLIC_FIREBASE alanına girin. Yönetici anahtarı kullanmayın. Authentication içinde e-posta ve parola girişini, Firestore veritabanını ve yerel test alan adını etkinleştirin. firestore.rules kurallarını kendi eğitim projenize uygulayın. Sunucuyu yeniden başlatın. Bu modda yeni bir deneme hesabı oluşturun. Yerel örnek hesap buluta aktarılmaz. users, carts, favorites, addresses, orders ve reviews koleksiyonları kullanıcı kimliğine göre ayrılır. Şifre sıfırlama e-postası yalnızca Firebase modunda gönderilir.

## Yapı ve render

| Tür | Rotalar | Gerekçe |
|---|---|---|
| SSR | /, /arama, /kategori/[slug], /marka/[slug], /kampanya/[slug], /urun/[id], /rehber/[slug], /hediye/[slug], /koleksiyonlar, /magazalar, /favoriler, /siparis-takip, /garanti, /sosyal-medya, /kesim/[slug] | HTML ilk istekte hazırdır. Kişisel alanlar istemcide açılır. |
| SSG | /bilgi/ altında hakkimizda, sss, iletisim, gizlilik, iade, kosullar, teslimat, rehber, bakim, kart, odeme | Nadiren değişen içerik derlemede üretilir. |
| CSR | /uyelik/ altında giris, kayit, sifre · /hesap/ altında profil, adresler, favoriler, yorumlar, siparisler, siparis/[id] · /sepet · /odeme/ altında adres, kargo, odeme, onay | Oturuma ve tarayıcıdaki sepete bağlı ekranlar. |
| Hata | error.vue | 404 ve genel hata görünümü. |

- pages rotaları, layouts beş sayfa iskeletini, components ise atoms, molecules ve organisms katmanlarını içerir.
- stores beş Pinia deposunu, composables ortak mantığı, middleware erişim kontrollerini, types veri sözleşmelerini içerir.
- app.vue Express üzerinden katalog alır. server-api/data.json 260 ürün, 15 kategori, 8 marka ve 5 örnek mağaza içerir. Arayüz filtreleri küçük katalog üzerinde istemcide çalışır. API aynı zamanda /products ve /search uçlarında q, category, brand, min, max, page, limit ve sort=asc|desc parametrelerini destekler.
- plugins/firebase.client.ts oturum ve kayıt işlemlerini yürütür. public klasöründe üretilmiş görseller bulunur.

## Doğrulama

API açıkken `npm test`, `npm run check`, `npm run generate` ve `npm run build` komutlarını sırayla kullanın. Son iki komut aynı çıktı dizinini kullanır. Üretim için build ardından `node .output/server/index.mjs` çalıştırın. Çalışan sitenin bağlantı testi `npm run links` ile yapılır. Varsayılan adres localhost:3000, PowerShell'de farklı adres için önce `$env:SITE='http://127.0.0.1:3031'` yazın.

## Ekranlar ve deneme

40 sayfa dosyası, 5 layout, 16 atom, 13 molekül, 23 organizma, 5 Pinia deposu, 8 composable dosyası ve 3 middleware bulunur. Ürün listeleri Model, Karat, Koleksiyon, Hızlı Kargo ve fiyat aralığı ile daraltılır. Filtreler Uygula ile geçerli olur.

- Yüzük menüsünde Zümrüt seçin. Dört sonuç gelir. Hızlı Kargo seçeneğini uygulayın. İki sonuç kalır.
- Ürün 168 için 12 numarayı seçip sepete ekleyin. Miktarı ikiye çıkardığınızda toplam 52.440 TL olur.
- Teslimat adresi ve kargoyu seçin. Test kodunu girip simülasyonu onaylayın. Sipariş numarasını not edin, sipariş geçmişinde yenileme sonrasında aynı toplamı kontrol edin.
- Aralık ayının 3–31. günlerinde geri sayım bandı görünür. Kapatma seçimi sekmede hatırlanır. Çerez tercihlerinde ürün geçmişi isteğe bağlıdır.
- Rehber yolları olcu, baget, renk, sertifika ve elmas. Hediye yolları anne, baba, sevgili, dogum, yildonumu, yilbasi ve mezuniyet. Kampanyalar firsatlar, hizli, populer, hediye, yeni ve online. Diğer dinamik değerler server-api/data.json içindedir.

## Sınırlar

Referansın güncel tüm ürünleri, videoları, her kampanya içeriği, özel hesap ekranları ve üçüncü taraf servisleri birebir çoğaltılmadı. 108 model görseli farklı ürünlerde yeniden kullanılır. Galeri tam görünüm ve yakın plan sunar. Yardım paneli yerel bağlantılardan oluşur. Bülten, ödeme, stok ve kargo simülasyondur. Firebase Authentication ve Firestore yerel emülatörlerle test edildi. Bulut projesi ve gerçek e-posta gönderimi doğrulanmadı. Demo.mp4 anlatım başlıklarıyla tarayıcı karelerinden oluşturuldu. Video girişten sonraki dört sahnede hedef siteyi ve uygulamayı karşılaştırır. Yerel Git geçmişinin ilk bölümünde test edilen çalışma sonradan işlevsel parçalara ayrıldı. Dışarıya yükleme veya herkese açık yayın yapılmadı.


## Ana sayfanın son sürümü

Sekiz kampanya bandı, dört kesim sayfası, ürün pencereli sosyal galeri, üç rehber kartı ve açılır bilgi bölümü eklendi. Üçüncü slaytta özgün görsel, kar animasyonu ve isteğe bağlı müzik var. Garanti kaydı örneği Z168 koduyla tarayıcıda denenebilir. Sosyal simgeler yerel seçkiye açılır. Set ve charm sayfaları örnek katalogdaki tamamlayıcı ürünleri ve bileklikleri listeler. Demo.mp4 (3 dakika 58 saniye) güncel katalogdan örnekler ve önceki sürüme ait etiketli alışveriş ekranlarını içerir. Anlatım yazılıdır.


Ana sayfadaki hizmet açıklamaları fareyle veya klavye odağıyla açılır. Dokunmatik ekranda ilk dokunuş açıklamayı, ikincisi bilgi sayfasını açar.


## Görsel kategori menüleri

12 kategoride 71 model bağlantısı bulunur. Model bağlantıları kategori listesini filtreler. Papatya yüzük ayrıca Lotus kampanyasından açılır. Katalog güncellendiğinde Express sunucusunu yeniden başlatın. Express bağlantısı olmayan yerel gösterim için PowerShell'de `$env:NUXT_PUBLIC_API='/api'` ayarlayıp `npm run dev` çalıştırabilirsiniz. Bu seçenek aynı örnek JSON verisini Nuxt üzerinden okur. Varsayılan kullanım Express'tir.

## Güncel yerel önizleme

Bu çalışma oturumundaki son sürüm http://127.0.0.1:3041/ adresinde, API 3042 portunda çalışır. Başka bir bilgisayarda üstteki standart kurulum yeterlidir. Aynı portlarla çalışmak için ilk PowerShell oturumunda `$env:ZEN_API_PORT="3042"` ve ardından `npm run api`, ikinci oturumda `$env:NUXT_PUBLIC_API="http://127.0.0.1:3042"` ve ardından `npm run dev -- --port 3041` komutlarını kullanın.

Aramada Z197 koduyla safir yüzüğü bulun. Ürün bağlantısını kopyalayın, ölçüyü seçin ve ürünü sepete ekleyin. Kategori sayfasında oklarla diğer modellere geçin. Tüm modeller düğmesi yalnızca model seçimini kaldırır. Tüm filtreleri sıfırlamak için Filtreleri temizle seçeneğini kullanın.
