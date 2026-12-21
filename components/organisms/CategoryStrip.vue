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
const descriptions = [
  "Kart bilgileri saklanmadan ödeme işlemi bankaya iletilir. Bu demoda yalnızca test kodu kullanılır.",
  "Mücevherinizin temizliği ve bakımı için mağazalardan destek alabilirsiniz.",
  "Siparişiniz teslim edilene kadar sigorta güvencesiyle taşınır.",
  "Mücevheriniz, hediye etmeye hazır özel kutusunda sunulur.",
  "Hologramlı sertifikada mücevherinizin taş ve ürün bilgilerini inceleyebilirsiniz.",
  "Online alışverişleriniz için 14 gün içinde iade talebi oluşturabilirsiniz.",
];
const current = ref(-1);
const strip = ref<HTMLElement>();
let touch = false;
function close() {
  current.value = -1;
}
function outside(e: Event) {
  if (!strip.value?.contains(e.target as Node)) close();
}
function activate(e: MouseEvent, n: number) {
  if (touch && e.detail && current.value !== n) {
    e.preventDefault();
    current.value = n;
  }
  touch = false;
}
onMounted(() => {
  document.addEventListener("pointerdown", outside);
  document.addEventListener("keydown", escapeTip);
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", outside);
  document.removeEventListener("keydown", escapeTip);
});
function escapeTip(e: KeyboardEvent) {
  if (e.key === "Escape") close();
}
</script>
<template>
  <div class="services" ref="strip">
    <div
      class="benefit"
      v-for="([a, b, k], n) in benefits"
      :key="k"
      @pointerenter="if ($event.pointerType === 'mouse') current = n;"
      @pointerleave="
        if ($event.pointerType === 'mouse' && current === n) close();
      "
    >
      <a
        :href="'/bilgi/' + k"
        :aria-describedby="'service-' + k"
        @pointerdown="touch = $event.pointerType !== 'mouse'"
        @click="activate($event, n)"
        @focus="if (!touch) current = n;"
        @blur="if (current === n) close();"
      >
        <component :is="icons[n]" /><span>{{ a }}<br />{{ b }}</span></a
      >
      <div
        class="benefitTip"
        v-show="current === n"
        :id="'service-' + k"
        role="tooltip"
      >
        <div>{{ descriptions[n] }}</div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.services {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0;
  overflow: visible;
  width: min(96%, 1440px);
  margin: auto;
  position: relative;
  --box: min(375px, 94vw);
}
.benefit {
  position: relative;
  display: flex;
  justify-content: center;
}
.benefit a {
  justify-content: center;
}
.benefitTip {
  position: absolute;
  top: 100%;
  padding-top: 26px;
  width: var(--box);
  left: 50%;
  transform: translateX(-50%);
  z-index: 12;
  text-align: center;
  font:
    400 15px/1.4 Poppins,
    sans-serif;
  color: #111;
}
.benefitTip > div {
  background: white;
  border: 1px solid #eee;
  border-top: 3px solid #ed1b24;
  padding: 10px 14px;
}
.benefit:first-child .benefitTip {
  left: 0;
  transform: none;
}
.benefit:last-child .benefitTip {
  left: auto;
  right: 0;
  transform: none;
}
@media (max-width: 1100px) {
  .services {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 42px;
    padding: 48px 0 36px;
    font-size: 15px;
  }
  .benefit a {
    flex-direction: column;
    text-align: center;
    gap: 4px;
  }
  .benefit svg {
    width: 36px;
    height: 36px;
  }
  .benefit:nth-child(4) .benefitTip {
    left: 0;
    transform: none;
  }
  .benefit:nth-child(3) .benefitTip {
    left: auto;
    right: 0;
    transform: none;
  }
}
@media (max-width: 560px) {
  .services {
    font-size: 12px;
    row-gap: 28px;
    padding-top: 36px;
  }
  .benefitTip {
    font-size: 13px;
    padding-top: 14px;
  }
}
</style>
