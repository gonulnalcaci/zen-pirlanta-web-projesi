<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Koleksiyonlar");
</script>
<template>
  <div class="wrap center">
    <ZenTitle>Koleksiyonlar</ZenTitle>
    <div class="grid">
      <NuxtLink
        class="box"
        v-for="(b, i) in db.brands"
        :key="b"
        :to="'/marka/' + b"
        ><ZenPhoto :image="i" :name="b" />
        <h2>{{ b }}</h2></NuxtLink
      >
    </div>
  </div>
</template>
