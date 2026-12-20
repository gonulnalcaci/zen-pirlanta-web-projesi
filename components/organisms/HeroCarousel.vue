<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
const { db } = useShop(),
  i = ref(0),
  b = computed(() => db.banners[i.value]);
</script>
<template>
  <section class="hero" :class="'slide' + i">
    <NuxtLink v-if="!i" class="holiday" to="/kampanya/firsatlar"
      ><b>3-31 ARALIK</b>
      <div class="sale">
        <em>%50</em>
        <div><i>Seçili Pırlantalarda</i>İNDİRİM</div>
      </div>
      <div class="year">YENİ YILIN IŞILTISI</div>
      <span>ALIŞVERİŞE BAŞLA</span></NuxtLink
    >
    <div v-else class="copy">
      <span>{{ b.subtitle }}</span>
      <h1>{{ b.title }}</h1>
      <ZenLink :to="b.link">ŞİMDİ KEŞFET</ZenLink>
    </div>
    <button aria-label="Önceki" @click="i = (i + 2) % 3"><ChevronLeft /></button
    ><button aria-label="Sonraki" @click="i = (i + 1) % 3">
      <ChevronRight />
    </button>
  </section>
</template>
