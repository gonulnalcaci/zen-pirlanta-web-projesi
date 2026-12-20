<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Favorilerim");
</script>
<template>
  <div class="wrap">
    <ZenTitle>Favorilerim</ZenTitle
    ><ClientOnly
      ><ProductGrid :list="db.products.filter((p) => fav.ids.includes(p.id))"
    /></ClientOnly>
  </div>
</template>
