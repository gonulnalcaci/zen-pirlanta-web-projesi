<script setup lang="ts">
import {
  ShieldCheck,
  Gem,
  Truck,
  Gift,
  ScrollText,
  RotateCcw,
} from "lucide-vue-next";
const icons = [ShieldCheck, Gem, Truck, Gift, ScrollText, RotateCcw],
  benefits = [
    ["Güvenli", "Alışveriş", "gizlilik"],
    ["Bakım", "Garantisi", "bakim"],
    ["Sigortalı", "Teslimat", "teslimat"],
    ["Özel Şık", "Kutu", "sss"],
    ["Hologramlı", "Sertifika", "rehber"],
    ["Kolay", "İade", "iade"],
  ];
</script>
<template>
  <div class="services">
    <NuxtLink v-for="([a, b, k], n) in benefits" :key="k" :to="'/bilgi/' + k"
      ><component :is="icons[n]" /><span>{{ a }}<br />{{ b }}</span></NuxtLink
    >
  </div>
</template>
