<script setup lang="ts">
const app = useNuxtApp(),
  links = {
    profil: "Profilim",
    siparisler: "Siparişlerim",
    adresler: "Adreslerim",
    favoriler: "Favorilerim",
    yorumlar: "Yorumlarım",
  };
async function leave() {
  await app.$logout();
  await navigateTo("/");
}
</script>
<template>
  <section class="menu">
    <h2>Hesabım</h2>
    <NuxtLink v-for="(label, key) in links" :key="key" :to="'/hesap/' + key">{{
      label
    }}</NuxtLink
    ><button @click="leave">Çıkış Yap</button>
  </section>
</template>
