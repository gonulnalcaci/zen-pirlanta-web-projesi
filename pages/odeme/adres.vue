<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: "cart" });
useSeo("Teslimat Adresi");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { address, shipping } = useCheckout();
</script>
<template>
  <div>
    <ZenTitle>Teslimat Adresi</ZenTitle><AddressBook selectable /><ZenButton
      :disabled="!address"
      @click="navigateTo('/odeme/kargo')"
      >Kargoya Geç</ZenButton
    >
  </div>
</template>
