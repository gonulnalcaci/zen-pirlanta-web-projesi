<script setup lang="ts">
const campaigns = [
  ["solitaire", "Tektaş Pırlanta Yüzük", "Özel fiyatlarla", "/kategori/tektas"],
  [
    "lotus",
    "Lotus Tektaş",
    "Yıldız kesimli pırlanta yüzükler",
    "/kategori/yuzuk?model=Papatya",
  ],
  ["solitaire", "Tektaş Fırsatları", "Karatını seç", "/kampanya/tektas"],
  ["set", "Pırlanta Setler", "Birbirini tamamlayan parçalar", "/kampanya/set"],
  ["charm", "Zen Charm", "Sana özel simgeler", "/kampanya/charm"],
  [
    "designer",
    "Tasarım Tektaşlar",
    "Farklı kesimler, zarif detaylar",
    "/kategori/yuzuk?model=Tasarım",
  ],
  [
    "oval",
    "Oval Kesim",
    "Pırlanta yüzükleri keşfet",
    "/kategori/yuzuk?model=Oval",
  ],
  ["card", "Diamond Card", "%5 puan kazan", "/bilgi/kart"],
];
const { cat } = useShop();
</script>
<template>
  <section class="campaignWall" aria-label="Koleksiyon ve kampanyalar">
    <NuxtLink
      v-for="([img, title, sub, path], i) in campaigns"
      :key="path"
      :to="path"
      :class="'offerArt art' + i"
    >
      <img :src="'/' + img + '.webp'" loading="lazy" alt="" />
      <div>
        <strong>{{ title }}</strong
        ><span>{{ sub }}</span>
        <div v-if="i === 2" class="miniPrices">
          <span v-for="id in [5, 15, 25]" :key="id"
            >{{ cat.get(id).carat }} Karat<br /><ZenPrice
              :value="cat.get(id).price"
          /></span>
        </div>
        <em>{{ i === 7 ? "KARTI İNCELE" : "ALIŞVERİŞE BAŞLA" }}</em>
      </div>
    </NuxtLink>
  </section>
</template>
