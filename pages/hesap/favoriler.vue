<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Favorilerim");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <div>
    <ZenTitle>Favorilerim</ZenTitle
    ><ProductGrid :list="db.products.filter((p) => fav.ids.includes(p.id))" />
  </div>
</template>
