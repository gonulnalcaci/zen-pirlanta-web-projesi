<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Pırlanta ve Altın Modelleri");
</script>
<template>
  <div>
    <HeroCarousel /><CategoryStrip />
    <div class="wrap center">
      <h2>Pırlanta Fırsatları</h2>
      <ProductGrid
        :list="db.products.filter((x) => x.sale).slice(0, 4)"
      /><ZenLink to="/kampanya/firsatlar">Tüm Fırsatlar</ZenLink>
      <h2>Çok Satanlar</h2>
      <ProductGrid :list="db.products.slice(0, 8)" /><ZenLink
        to="/kampanya/populer"
        >Tümünü Gör</ZenLink
      >
    </div>
  </div>
</template>
