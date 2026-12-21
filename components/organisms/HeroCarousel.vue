<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
const { db } = useShop(),
  i = ref(0),
  b = computed(() => db.banners[i.value]);
const count = db.banners.length;
let interval: ReturnType<typeof setInterval>;
const paused = ref(false);
onMounted(() => {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    interval = setInterval(() => {
      if (!paused.value && !document.hidden) i.value = (i.value + 1) % count;
    }, 11000);
});
onUnmounted(() => clearInterval(interval));
</script>
<template>
  <section
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
    class="hero"
    :class="'slide' + i"
  >
    <NuxtLink v-if="!i" class="holiday" to="/kampanya/firsatlar"
      ><b>3-31 ARALIK</b>
      <div class="sale">
        <em><small>%</small>50</em>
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
    <button aria-label="Önceki" @click="i = (i + count - 1) % count">
      <ChevronLeft /></button
    ><button aria-label="Sonraki" @click="i = (i + 1) % count">
      <ChevronRight />
    </button>
    <div class="paging">
      <button
        v-for="n in count"
        :key="n"
        :class="{ selected: n === i + 1 }"
        :aria-label="'Kampanya ' + n"
        @click="i = n - 1"
      />
    </div>
  </section>
</template>
