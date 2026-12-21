<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
const { fav, cat } = useShop();
const looks = [
  {
    img: "/style.webp",
    alt: "Zümrüt ve pırlanta takılar",
    points: [
      [168, 29, 58],
      [180, 30, 66],
      [9, 69, 68],
      [4, 77, 72],
    ],
  },
  {
    img: "/editorial.webp",
    alt: "Pırlanta kolye ve küpe",
    points: [
      [3, 40, 39],
      [12, 52, 65],
    ],
  },
];
const slide = ref(0),
  look = computed(() => looks[slide.value]),
  points = computed(() => look.value.points),
  n = ref(0),
  item = computed(() => cat.get(points.value[n.value][0]));
function change() {
  n.value = 0;
  slide.value = 1 - slide.value;
}
</script>
<template>
  <section class="lookbook">
    <button aria-label="Önceki mücevher" @click="change">
      <ChevronLeft />
    </button>
    <div class="model">
      <img :src="look.img" :alt="look.alt" /><button
        v-for="([id, x, y], i) in points"
        :key="id"
        :style="{ left: x + '%', top: y + '%' }"
        :aria-label="cat.get(id).name"
        :aria-pressed="n === i"
        @click="n = i"
      />
    </div>
    <div class="lookitem">
      <span v-if="item.sale" class="discount">%50 İNDİRİM</span
      ><ClientOnly
        ><ZenHeart
          :active="fav.ids.includes(item.id)"
          @click="fav.toggle(item.id)" /></ClientOnly
      ><NuxtLink :to="'/urun/' + item.id"
        ><ZenPhoto :image="item.image" :name="item.name" />
        <div>{{ item.name }}</div></NuxtLink
      ><ZenNote>{{ item.carat }} Karat | G | VS</ZenNote
      ><ProductPrice :p="item" /><ZenLink :to="'/urun/' + item.id"
        >ÜRÜNÜ İNCELE</ZenLink
      >
      <div class="paging">
        <button
          v-for="j in points.length"
          :key="j"
          :aria-label="'Takı ' + j"
          :class="{ selected: j === n + 1 }"
          @click="n = j - 1"
        />
      </div>
    </div>
    <button aria-label="Sonraki mücevher" @click="change">
      <ChevronRight />
    </button>
  </section>
</template>
