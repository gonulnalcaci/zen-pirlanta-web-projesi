<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Sipariş Takibi");
const id = ref(""),
  status = ref("");
function track() {
  const o = auth.data.orders.find((x) => x.id === id.value.trim());
  status.value = o
    ? o.shipping + " • Hazırlanıyor • " + o.date
    : "Bu oturumda sipariş bulunamadı.";
}
</script>
<template>
  <form class="narrow" @submit.prevent="track">
    <ZenTitle>Sipariş Takibi</ZenTitle
    ><ZenField label="Sipariş numarası" v-model="id" /><ZenButton
      >Sorgula</ZenButton
    >
    <p>{{ status }}</p>
  </form>
</template>
