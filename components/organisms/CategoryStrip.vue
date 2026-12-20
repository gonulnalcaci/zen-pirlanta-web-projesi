<script setup lang="ts">
const { db } = useShop();
</script>
<template>
  <div class="categories">
    <CategoryLink
      v-for="(n, i) in [4, 0, 1, 2, 3, 5, 8, 9]"
      :key="n"
      :item="db.categories[n]"
      :image="[2, 0, 4, 9, 12, 1, 15, 13][i]"
    />
  </div>
</template>
