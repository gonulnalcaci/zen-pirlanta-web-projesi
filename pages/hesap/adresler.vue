<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Adreslerim");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <div><ZenTitle>Adreslerim</ZenTitle><AddressBook /></div>
</template>
