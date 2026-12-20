<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const route = useRoute(),
  slug = String(route.params.slug),
  q = String(route.query.q || "").trim(),
  title = new Map([
    ["hediye", "Hediye Önerileri"],
    ["populer", "Çok Satanlar"],
    ["hizli", "Aynı Gün Kargo"],
    ["firsatlar", "Pırlanta Fırsatları"],
  ]).get(slug);
if (!title) throw createError({ statusCode: 404, fatal: true });
useSeo(title);
const list = db.products.filter((p) =>
  slug === "hediye"
    ? p.price < 40000
    : slug === "populer"
      ? p.id <= 24
      : slug === "hizli"
        ? p.fast
        : p.sale,
);
</script>
<template><ListingView :title="title" :list="list" /></template>
