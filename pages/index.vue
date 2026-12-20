<script setup lang="ts">
const { db, ui } = useShop();
useSeo("Pırlanta ve Altın Modelleri");
</script>
<template>
  <div>
    <HeroCarousel /><CategoryStrip />
    <div class="wrap center home">
      <h2>Stiline Uygun Pırlantanı Seç</h2>
      <p>
        Görünümlerin üzerindeki işaretlere dokunarak mücevherleri yakından
        inceleyin.
      </p>
      <div class="looks">
        <button
          v-for="(name, i) in ['portrait', 'hero', 'winter']"
          :key="name"
          @click="
            ui.preview = [3, 1, 4][i];
            ui.panel = 'quick';
          "
        >
          <img :src="'/' + name + '.webp'" alt="Ürünü incele" /><span>＋</span>
        </button>
      </div>
      <h2><NuxtLink to="/kampanya/firsatlar">Pırlanta Fırsatları</NuxtLink></h2>
      <ProductGrid
        :list="db.products.filter((p) => p.sale).slice(0, 8)"
      /><ZenLink to="/kampanya/firsatlar">Tüm Fırsatları Gör</ZenLink>
      <h2>Çok Satan Pırlantalar</h2>
      <ProductGrid :list="db.products.slice(0, 8)" /><ZenLink
        to="/kampanya/populer"
        >Tüm Çok Satanları Gör</ZenLink
      ><NuxtLink to="/kategori/tektas"
        ><img src="/winter.webp" alt="Tektaş koleksiyonu"
      /></NuxtLink>
      <h2>Zen Fancy</h2>
      <div class="grid">
        <NuxtLink
          v-for="(n, i) in ['Prenses', 'Oval', 'Damla', 'Baget']"
          :key="n"
          :to="'/urun/' + [11, 5, 12, 7][i]"
          ><ZenPhoto :image="[1, 2, 5, 3][i]" :name="n" />{{ n }}</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
