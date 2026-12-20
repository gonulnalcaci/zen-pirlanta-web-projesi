<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <section class="box">
    <h2>Sipariş Özeti</h2>
    <TotalRow :label="cart.count + ' ürün'" :value="cart.total" /><TotalRow
      label="Kargo"
      :value="0"
    /><ZenRule /><TotalRow label="Toplam" :value="cart.total" />
  </section>
</template>
