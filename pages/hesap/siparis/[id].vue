<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Sipariş Detayı");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const id = useRoute().params.id,
  order = auth.data.orders.find((x) => x.id === id);
</script>
<template>
  <div>
    <ZenTitle>Sipariş Detayı</ZenTitle
    ><template v-if="order"
      ><OrderCard :order="order" />
      <p>{{ order.shipping }} • Hazırlanıyor • {{ order.address.city }}</p>
      <NuxtLink
        class="box row"
        v-for="(x, i) in order.items"
        :key="i"
        :to="'/urun/' + x.id"
        >{{ cat.get(x.id).name }} • {{ x.size }} × {{ x.qty }}</NuxtLink
      ></template
    >
    <p v-else>Sipariş bulunamadı.</p>
  </div>
</template>
