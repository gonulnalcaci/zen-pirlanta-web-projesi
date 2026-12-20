<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Siparişlerim");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <div>
    <ZenTitle>Siparişlerim</ZenTitle
    ><OrderCard
      v-for="order in auth.data.orders"
      :key="order.id"
      :order="order"
    /><EmptyState
      v-if="!auth.data.orders.length"
      title="Henüz siparişiniz yok"
    />
  </div>
</template>
