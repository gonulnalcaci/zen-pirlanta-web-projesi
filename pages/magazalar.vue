<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
useSeo("Mağazalarımız");
const city = ref(""),
  matches = computed(() =>
    db.stores.filter((s) =>
      s.toLocaleLowerCase("tr").includes(city.value.toLocaleLowerCase("tr")),
    ),
  );
</script>
<template>
  <div class="narrow">
    <ZenTitle>Mağazalarımız</ZenTitle
    ><input v-model="city" placeholder="Şehir veya ilçe ara" />
    <details class="box" v-for="s in matches" :key="s">
      <summary>{{ s }}</summary>
      <p>Örnek mağaza • 10.00 – 22.00</p>
      <NuxtLink to="/bilgi/iletisim">İletişim</NuxtLink>
    </details>
    <p v-if="!matches.length">Mağaza bulunamadı.</p>
  </div>
</template>
