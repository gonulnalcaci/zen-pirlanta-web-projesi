<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const route = useRoute(),
  slug = String(route.params.slug),
  q = String(route.query.q || "").trim(),
  title = q ? "“" + q + "” için sonuçlar" : "Tüm Ürünler";
if (!title) throw createError({ statusCode: 404, fatal: true });
useSeo(title);
const list = db.products.filter((p) =>
  (p.name + " " + p.brand + " " + p.id)
    .toLocaleLowerCase("tr")
    .includes(q.toLocaleLowerCase("tr")),
);
</script>
<template><ListingView :title="title" :list="list" /></template>
