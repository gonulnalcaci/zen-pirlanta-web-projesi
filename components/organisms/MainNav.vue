<script setup lang="ts">
const { db, ui } = useShop();
const links = [
  ["Pırlanta Yüzükler", "yuzuk"],
  ["Pırlanta Kolyeler", "kolye"],
  ["Pırlanta Küpeler", "kupe"],
  ["Pırlanta Bileklikler", "bileklik"],
  ["Baget Pırlantalar", "baget"],
  ["Zen Alyans", "alyans"],
  ["Erkek", "erkek"],
  ["Forevermark", "forevermark"],
  ["Saat", "saat"],
  ["Parfüm", "parfum"],
  ["Çocuk", "cocuk"],
  ["Aksesuar", "aksesuar"],
];
function brands(id: string) {
  return [
    ...new Set(
      db.products.filter((p) => p.category === id).map((p) => p.brand),
    ),
  ].slice(0, 5);
}
</script>
<template>
  <nav @click="ui.panel = ''">
    <div v-for="[name, id] in links" :key="id">
      <NuxtLink :to="'/kategori/' + id">{{ name }}</NuxtLink>
      <div class="drop" v-if="brands(id).length">
        <NuxtLink :to="'/kategori/' + id">Tüm modeller</NuxtLink
        ><NuxtLink
          v-for="b in brands(id)"
          :key="b"
          :to="'/kategori/' + id + '?marka=' + b"
          >{{ b }} {{ name }}</NuxtLink
        >
      </div>
    </div>
  </nav>
</template>
