<script setup lang="ts">
const { db } = useShop(),
  slug = String(useRoute().params.slug);
const cuts = [
  ["prenses", "Prenses", 1],
  ["oval", "Oval", 2],
  ["damla", "Damla", 34],
  ["markiz", "Markiz", 35],
] as const;
const cut = cuts.find((c) => c[0] === slug);
if (!cut) throw createError({ statusCode: 404, fatal: true });
const title = cut[1] + " Kesim Pırlantalar";
const list = db.products.filter((p) => p.image === cut[2]);
useSeo(title);
</script>
<template><ListingView :list="list" :title="title" /></template>
