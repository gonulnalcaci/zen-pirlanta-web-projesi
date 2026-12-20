<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Yorumlarım");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <div>
    <ZenTitle>Yorumlarım</ZenTitle
    ><ReviewCard
      v-for="(r, i) in auth.data.reviews"
      :key="i"
      :review="r"
    /><EmptyState v-if="!auth.data.reviews.length" title="Yorumunuz yok" />
  </div>
</template>
