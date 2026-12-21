<script setup lang="ts">
import { X } from "lucide-vue-next";
const clock = ref<string[]>([]);
const key = "zenCountdown";
let timer: ReturnType<typeof setInterval>;
function tick() {
  const now = new Date();
  if (
    now.getMonth() !== 11 ||
    now.getDate() < 3 ||
    sessionStorage.getItem(key) === "hidden"
  ) {
    clock.value = [];
    return;
  }
  const rest = Math.floor(
    (new Date(now.getFullYear() + 1, 0, 1).getTime() - now.getTime()) / 1000,
  );
  clock.value = [
    Math.floor(rest / 86400),
    Math.floor(rest / 3600) % 24,
    Math.floor(rest / 60) % 60,
    rest % 60,
  ].map((x) => String(x).padStart(2, "0"));
}
function close() {
  sessionStorage.setItem(key, "hidden");
  clock.value = [];
  clearInterval(timer);
}
onMounted(() => {
  tick();
  if (clock.value.length) timer = setInterval(tick, 1000);
});
onUnmounted(() => clearInterval(timer));
</script>
<template>
  <div v-if="clock.length" class="countdown">
    <span class="flakes" aria-hidden="true"
      ><i
        v-for="n in 115"
        :key="n"
        :style="{
          left: ((n * 73.3) % 100) + '%',
          top: ((n * n * 7.17) % 100) + '%',
          width: 3 + (n % 9) + 'px',
          filter: 'blur(' + (1 + (n % 4)) + 'px)',
          animationDelay: -n * 0.31 + 's',
        }" /></span
    ><NuxtLink to="/kampanya/firsatlar">YENİ YILIN IŞILTISI</NuxtLink>
    <div v-for="(v, n) in clock" :key="n">
      {{ ["Gün", "Saat", "Dakika", "Saniye"][n] }}<b>{{ v }}</b>
    </div>
    <button aria-label="Geri sayımı kapat" @click="close"><X /></button>
  </div>
</template>
