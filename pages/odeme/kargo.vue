<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: "cart" });
useSeo("Kargo Seçimi");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { address, shipping } = useCheckout();
if (!address.value) await navigateTo("/odeme/adres");
</script>
<template>
  <div>
    <ZenTitle>Kargo Seçimi</ZenTitle
    ><label class="box row" v-for="s in ['Standart', 'Hızlı']" :key="s"
      ><input type="radio" v-model="shipping" :value="s" />{{ s }} •
      {{ s === "Standart" ? "2–4 iş günü" : "1 iş günü" }} • Ücretsiz</label
    ><ZenLink to="/odeme/odeme">Ödemeye Geç</ZenLink>
  </div>
</template>
