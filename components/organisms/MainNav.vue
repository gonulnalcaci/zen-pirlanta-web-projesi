<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
function brands(n: number) {
  return [
    ...new Set(
      db.products
        .filter((x) => x.category === db.categories[n].id)
        .map((x) => x.brand),
    ),
  ].slice(0, 4);
}
</script>
<template>
  <nav>
    <NuxtLink class="accent" to="/kampanya/firsatlar">Fırsatlar</NuxtLink>
    <div v-for="n in [4, 0, 1, 2, 3, 5, 9, 8]" :key="n">
      <NuxtLink :to="'/kategori/' + db.categories[n].id">{{
        db.categories[n].name
      }}</NuxtLink>
      <div class="drop">
        <NuxtLink :to="'/kategori/' + db.categories[n].id"
          >Tüm modeller</NuxtLink
        ><NuxtLink
          v-for="b in brands(n)"
          :key="b"
          :to="'/kategori/' + db.categories[n].id + '?marka=' + b"
          >{{ b }} {{ db.categories[n].name }}</NuxtLink
        >
      </div>
    </div>
    <div>
      <NuxtLink to="/koleksiyonlar">Koleksiyonlar</NuxtLink>
      <div class="drop">
        <NuxtLink v-for="b in db.brands" :key="b" :to="'/marka/' + b">{{
          b
        }}</NuxtLink>
      </div>
    </div>
    <NuxtLink to="/kampanya/hediye">Hediye</NuxtLink>
  </nav>
</template>
