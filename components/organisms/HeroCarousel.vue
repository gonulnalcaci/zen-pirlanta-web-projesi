<script setup lang="ts">
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-vue-next";
const { db } = useShop(),
  i = ref(0),
  b = computed(() => db.banners[i.value]);
const count = db.banners.length;
let interval: ReturnType<typeof setInterval>;
let start = 0;
const sound = ref(false);
let music: HTMLAudioElement | undefined;
function toggleMusic() {
  music ??= new Audio("/winter.wav");
  music.loop = true;
  if (sound.value) music.pause();
  else music.play().catch(() => (sound.value = false));
  sound.value = !sound.value;
}
watch(i, () => {
  if (sound.value) toggleMusic();
});
onUnmounted(() => music?.pause());
function swipe(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - start;
  if (Math.abs(dx) > 60) i.value = (i.value + (dx < 0 ? 1 : count - 1)) % count;
}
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
    @touchstart.passive="start = $event.touches[0].clientX"
    @touchend.passive="swipe"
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
      <div class="year">SON GÜNLER</div>
      <span>ALIŞVERİŞE BAŞLA</span></NuxtLink
    >
    <NuxtLink v-else-if="i === 1" class="copy" to="/kampanya/hizli"
      ><span>ONLINE ÖZEL</span>
      <h1>Aynı Gün Kargo</h1>
      <u>ALIŞVERİŞE BAŞLA</u></NuxtLink
    >
    <NuxtLink
      v-else-if="i === 2"
      to="/kampanya/hediye"
      class="snowScene"
      aria-label="Yılbaşı hediyeleri"
      ><i
        v-for="n in 64"
        :key="n"
        :style="{
          left: ((n * 37) % 100) + '%',
          animationDelay: -n * 0.37 + 's',
          animationDuration: 4 + (n % 6) + 's',
        }"
    /></NuxtLink>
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
    <div v-if="i === 2" class="sound">
      <button
        @click="toggleMusic"
        :aria-label="sound ? 'Sesi kapat' : 'Sesi aç'"
      >
        <Volume2 v-if="sound" /><VolumeX v-else />
      </button>
    </div>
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
