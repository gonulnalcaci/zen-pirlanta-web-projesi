# Zen Studio · Dönem projesi kısa raporu

## Amaç

Zen Pırlanta örneğinden hareketle ürün keşfinden sipariş takibine kadar uzanan bir ön yüz geliştirildi. Nuxt sayfaları ortak bileşenlerle kuruldu. Express herkese açık örnek kataloğu sağlar. Pinia oturum, sepet, favori, katalog ve panel durumlarını yönetir.

## Zorluklar ve çözümler

En belirgin teknik sorun, aynı kategoriye giden filtreli bağlantıların Windows üzerinde statik üretim sırasında çakışmasıydı. Sorgulu kopyalar ön üretimden çıkarılıp işleme sırası sınırlandı. İkinci sorun bilgi sayfalarının ön yükleme isteklerinde görüldü. Bu sayfaların yolları derleme ayarına açıkça eklendi. Mobil görünümde arama düğmesinin alt satıra düşmesi tarayıcı görüntüsünden tespit edilip CSS ile düzeltildi.

## Yapay zekânın katkısı ve sınırları

Codex dosya yapısını, örnek veriyi, Vue bileşenlerini, kullanıcı veri katmanını ve testleri üretti. ImageGen özgün ürün fotoğrafları sağladı. İlk bağımlılık seçimi ve otomatik içe aktarımlar hatalıydı. Kurulum ve tip kontrolleri bu sorunları ortaya çıkardı. Referansın doğrulama ekranı bağımsız görsel karşılaştırmayı sınırladı. Kişisel ekranlar şartnamedeki akışlara göre tasarlandı.

## Sonuç

Chrome ile 390, 768 ve 1440 piksel genişlikleri kontrol edildi. Demo oturumu ile ürün arama, filtre, boyut seçimi, sepet miktarı, teslimat, ödeme ve sipariş detayı denendi. API testleri ve 205 yerel URL kontrolü geçti. Bulut hesabı ile doğrulama ve hedef siteyle yan yana video karşılaştırması açık kaldı. Uygulama eğitim amaçlıdır.

