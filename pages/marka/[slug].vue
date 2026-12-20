<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const route = useRoute(),
  slug = String(route.params.slug),
  q = String(route.query.q || "").trim(),
  title = db.brands.includes(slug) ? slug + " Koleksiyonu" : "";
if (!title) throw createError({ statusCode: 404, fatal: true });
useSeo(title);
const list = db.products.filter((p) => p.brand === slug);
</script>
<template><ListingView :title="title" :list="list" /></template>
