<script setup lang="ts">
const { db } = useShop();
const pages = [
  ["anne", "Anneler Günü", "kolye,kupe"],
  ["baba", "Babalar Günü", "erkek,aksesuar"],
  ["sevgili", "Sevgililer Günü", "tektas,kolye"],
  ["dogum", "Doğum Günü", "renkli,parfum"],
  ["yildonumu", "Evlilik Yıldönümü", "alyans,baget"],
  ["yilbasi", "Yılbaşı", "saat,bileklik"],
  ["mezuniyet", "Mezuniyet", "altin,kupe"],
];
const slug = useRoute().params.slug;
const page = pages.find((a) => a[0] === slug);
if (!page) throw createError({ statusCode: 404, fatal: true });
const title = page[1] + " Hediyeleri";
useSeo(title);
const list = db.products.filter((p) => page[2].split(",").includes(p.category));
</script>
<template><ListingView :title="title" :list="list" /></template>
