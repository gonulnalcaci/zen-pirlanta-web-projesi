<script setup lang="ts">
const { db, cat } = useShop();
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
      <h2>Stiline Uygun Pırlantanı Seç</h2>
      <p>
        Görünümlerin üzerindeki işaretlere dokunarak mücevherleri yakından
        inceleyin.
      </p>
      <ShopLook />
      <h2><NuxtLink to="/kampanya/firsatlar">Pırlanta Fırsatları</NuxtLink></h2>
      <ProductGrid
        :list="[165, 8, 5, 4, 141, 168, 150, 171].map(cat.get)"
      /><ZenLink to="/kampanya/firsatlar">Tüm Fırsatları Gör</ZenLink>
      <h2>Çok Satan Pırlantalar</h2>
      <ProductGrid
        :list="[12, 147, 2, 24, 7, 3, 14, 18].map(cat.get)"
      /><ZenLink to="/kampanya/populer">Tüm Çok Satanları Gör</ZenLink
      ><NuxtLink to="/kategori/tektas"
        ><img src="/winter.webp" alt="Tektaş koleksiyonu"
      /></NuxtLink>
      <h2>Zen Fancy</h2>
      <div class="grid">
        <NuxtLink
          v-for="(n, i) in ['Prenses', 'Oval', 'Damla', 'Baget']"
          :key="n"
          :to="'/urun/' + [11, 5, 183, 144][i]"
          ><ZenPhoto :image="[1, 2, 34, 21][i]" :name="n" />{{ n }}</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
