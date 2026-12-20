<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Sipariş Onayı");
const id = useRoute().query.id,
  order = auth.data.orders.find((x) => x.id === id);
</script>
<template>
  <div class="narrow center">
    <ZenTitle>{{
      order ? "Siparişiniz alındı" : "Sipariş bulunamadı"
    }}</ZenTitle>
    <p v-if="order">
      Sipariş numaranız <b>{{ order.id }}</b> •
      <ZenPrice :value="order.total" />
    </p>
    <ZenLink to="/siparis-takip">Sipariş Takibi</ZenLink>
  </div>
</template>
