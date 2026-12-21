<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ p: Product; active: boolean }>();
defineEmits(["like", "peek"]);
</script>
<template>
  <article>
    <NuxtLink :to="'/urun/' + p.id"
      ><ZenPhoto v-bind="{ image: p.image, name: p.name }" />
      <span v-if="p.sale" class="discount">Net %50 İNDİRİM</span><div class="itemName">{{ p.name }}</div>
      <ProductPrice :p="p" /><ZenNote
        >{{ Math.round(p.price / 3).toLocaleString("tr") }} TL x 3
        taksit</ZenNote
      ></NuxtLink
    >
    <div class="tags">
      <span v-if="p.id <= 24">ÇOK<br />SATAN</span
      ><span v-if="p.fast" class="black">AYNI GÜN<br />KARGO</span>
    </div>
    <ZenHeart :active="active" @click="$emit('like')" /><button
      class="quick"
      @click="$emit('peek')"
    >
      Hızlı İncele
    </button>
  </article>
</template>

