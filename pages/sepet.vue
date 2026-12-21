<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
definePageMeta({ layout: "basket" });
useSeo("Sepetim");
</script>
<template>
  <div v-if="!cart.count" class="emptyBasket">
    <p>Sepetinizde henüz ürün yok.</p>
    <h2>Çok Özel Fırsatlar</h2>
    <ProductGrid :list="[2, 4, 141, 3, 165, 8, 9, 168].map(cat.get)" /><ZenLink
      to="/arama"
      >Alışverişe devam et</ZenLink
    >
  </div>
  <div v-else class="wrap split checkout">
    <section>
      <ZenTitle>Sepetim ({{ cart.count }})</ZenTitle><CartList /><NuxtLink
        class="continueShop"
        to="/arama"
        >‹ Alışverişe devam et</NuxtLink
      >
    </section>
    <div v-if="cart.count">
      <OrderSummary />
      <p class="shipNote">Ücretsiz ve sigortalı teslimat</p>
      <ZenLink to="/odeme/adres">Alışverişi Tamamla</ZenLink>
    </div>
  </div>
</template>
