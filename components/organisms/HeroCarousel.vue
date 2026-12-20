<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
const { db } = useShop(),
  i = ref(0),
  b = computed(() => db.banners[i.value]);
</script>
<template>
  <section class="hero" :class="'slide' + i">
    <div :key="i" class="copy">
      <span>{{ b.subtitle }}</span>
      <h1>{{ b.title }}</h1>
      <ZenLink :to="b.link">ŞİMDİ KEŞFET</ZenLink>
    </div>
    <button aria-label="Önceki" @click="i = (i + 2) % 3"><ChevronLeft /></button
    ><button aria-label="Sonraki" @click="i = (i + 1) % 3">
      <ChevronRight />
    </button>
    <div class="dots">
      <button
        v-for="n in 3"
        :key="n"
        :aria-label="'Slayt ' + n"
        :class="{ on: n === i + 1 }"
        @click="i = n - 1"
      />
    </div>
  </section>
</template>
