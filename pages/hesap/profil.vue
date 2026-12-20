<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeo("Profilim");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const name = ref(auth.data.users.name);
</script>
<template>
  <div>
    <ZenTitle>Profilim</ZenTitle>
    <form
      @submit.prevent="
        auth.data.users.name = name;
        toast('Profil güncellendi');
      "
    >
      <ZenField label="Ad Soyad" minlength="3" v-model="name" />
      <p>{{ auth.data.users.email }}</p>
      <ZenButton>Kaydet</ZenButton>
    </form>
  </div>
</template>
