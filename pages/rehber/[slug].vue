<script setup lang="ts">
const articles = [
  [
    "karat",
    [
      "Karat farkı",
      "Bir karat 0,2 gramdır. Ağırlık iki katına çıktığında taşın çapı iki katına çıkmaz. Aynı kesimdeki taşları karşılaştırın. Fotoğraftaki el ve yüzükler temsili ölçüdedir.",
      "/kategori/tektas",
      20,
    ],
  ],
  [
    "olcu",
    [
      "Yüzük Ölçüsü",
      "İyi oturan bir yüzüğü düz zemine bırakın. İçten içe en geniş mesafeyi milimetre olarak ölçün. Yaklaşık 16,5 mm iç çap için 12, 17,2 mm için 14, 17,8 mm için 16 numarayı deneyebilirsiniz.",
      "/kategori/yuzuk",
      20,
    ],
  ],
  [
    "baget",
    [
      "Baget Pırlanta",
      "Dikdörtgen siluet ve birbirine paralel basamaklı yüzeyler baget kesimin ayırt edici özellikleridir. Ortada tek taş ya da yan yana sıralanmış küçük taşlar şeklinde kullanılabilir.",
      "/kategori/baget",
      21,
    ],
  ],
  [
    "renk",
    [
      "Renklerin Dili",
      "Safirin mavi, yakutun kırmızı, zümrüdün yeşil tonlarını beyaz pırlanta çerçevesiyle karşılaştırın. Taşın doygunluğu ve renk dağılımı modelin görünümünü değiştirir.",
      "/kategori/renkli",
      28,
    ],
  ],
  [
    "sertifika",
    [
      "Pırlanta Sertifikası",
      "Bir taş raporunda kesim, ağırlık, renk ve berraklık alanlarını birlikte okuyun. Rapor numarasıyla ürün bilgilerinin eşleşmesini kontrol edin. Buradaki ürün kodları yalnızca eğitim için oluşturulmuştur.",
      "/bilgi/rehber",
      34,
    ],
  ],
  [
    "elmas",
    [
      "Elmas ve Pırlanta",
      "Pırlanta, elmasın belirli bir şekilde kesilip parlatılmış halidir. Yuvarlak parlak kesimde yüzeylerin açıları ışığın taşın içinden gözünüze geri yansımasını sağlar.",
      "/kategori/tektas",
      20,
    ],
  ],
] as const;
const entry = articles.find(([k]) => k === useRoute().params.slug)?.[1];
if (!entry) throw createError({ statusCode: 404, fatal: true });
useSeo(entry[0]);
</script>
<template>
  <div class="wrap detail">
    <img
      v-if="entry[0] === 'Karat farkı'"
      style="max-width: 100%"
      src="/hand.webp"
      alt="Farklı boylarda tektaşlar"
    /><ZenPhoto v-else :image="entry[3]" :name="entry[0]" />
    <section>
      <ZenTitle>{{ entry[0] }}</ZenTitle>
      <p>{{ entry[1] }}</p>
      <ZenLink :to="entry[2]">İncele</ZenLink>
    </section>
  </div>
</template>
