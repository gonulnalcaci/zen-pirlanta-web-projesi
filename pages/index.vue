<script setup lang="ts">
const { cat } = useShop();
useSeo("Pırlanta ve Altın Modelleri");
const { ids, restore } = useRecent();
onMounted(restore);
</script>
<template>
  <div>
    <HeroCarousel /><CategoryStrip />
    <div class="wrap center home">
      <section v-if="ids.length">
        <h2>Son İncelediğiniz Mücevherler</h2>
        <ProductGrid :list="ids.map(cat.get).filter(Boolean)" />
      </section>
      <h2>Pırlantanı Keşfet</h2>
      <p>
        Sosyal medyada gördüğünüz takıları keşfedin. Fotoğraftaki işaretlere
        dokunarak her parçayı ayrı ayrı inceleyebilirsiniz.
      </p>
      <ShopLook />
      <h2><NuxtLink to="/kampanya/firsatlar">Pırlanta Fırsatları</NuxtLink></h2>
      <ProductGrid
        :list="[165, 8, 5, 4, 141, 168, 150, 171].map(cat.get)"
      /><ZenLink to="/kampanya/firsatlar"
        >Tüm Pırlanta Fırsatlarını Gör</ZenLink
      >
      <h2>Çok Satan Pırlantalar</h2>
      <ProductGrid
        :list="[12, 147, 2, 24, 7, 3, 14, 18].map(cat.get)"
      /><ZenLink to="/kampanya/populer">Çok Satanların Tümünü Gör</ZenLink>
      <CampaignWall />
      <FancyCuts />
      <StyleGallery />
      <HomeGuide />
    </div>
  </div>
</template>
