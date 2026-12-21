<script setup lang="ts">
const cuts = [
  ["Prenses", "/kesim/prenses"],
  ["Oval", "/kesim/oval"],
  ["Damla", "/kesim/damla"],
  ["Markiz", "/kesim/markiz"],
];
</script>
<template>
  <section class="fancy">
    <h2>Zen Fancy</h2>
    <div>
      <NuxtLink v-for="([name, path], i) in cuts" :key="path" :to="path"
        ><img :src="'/cut' + i + '.webp'" loading="lazy" alt="" />{{
          name
        }}</NuxtLink
      >
    </div>
  </section>
</template>
