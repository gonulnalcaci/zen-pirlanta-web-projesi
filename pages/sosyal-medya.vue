<script setup lang="ts">
const { cat } = useShop();
useSeo("Sosyal Medya Seçkisi");
</script>
<template>
  <div class="wrap center">
    <ZenTitle>Sosyal Medya Seçkisi</ZenTitle><ShopLook /><ProductGrid
      :list="[8, 2, 12, 3, 13, 168, 180, 9, 4, 177, 159, 165].map(cat.get)"
    />
  </div>
</template>
