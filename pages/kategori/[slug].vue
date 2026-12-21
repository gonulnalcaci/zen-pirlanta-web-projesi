<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const route = useRoute(),
  slug = String(route.params.slug),
  q = String(route.query.q || "").trim(),
  title = db.categories.find((c) => c.id === slug)?.name;
if (!title) throw createError({ statusCode: 404, fatal: true });
useSeo(title);
const list = db.products
  .filter(
    (p) =>
      p.category === slug ||
      (slug === "yuzuk" &&
        (["tektas", "alyans"].includes(p.category) ||
          (p.category === "baget" && p.name.includes("Yüzük")))),
  )
  .sort(
    (a, b) =>
      Number(b.featured ?? false) - Number(a.featured ?? false) ||
      Number(b.category === slug) - Number(a.category === slug),
  );
</script>
<template><ListingView :title="title" :list="list" /></template>
