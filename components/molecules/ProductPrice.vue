<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ p: Product }>();
</script>
<template>
  <div class="price">
    <del v-if="p.sale"
      >{{ Math.round(p.price * 2).toLocaleString("tr") }} TL</del
    >
    <ZenPrice :value="p.price" />
  </div>
</template>
