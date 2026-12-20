<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Sepetim");
</script>
<template>
  <div class="wrap split checkout">
    <section><ZenTitle>Sepetim</ZenTitle><CartList /></section>
    <div v-if="cart.count">
      <OrderSummary /><ZenLink to="/odeme/adres">Alışverişi Tamamla</ZenLink>
    </div>
  </div>
</template>
