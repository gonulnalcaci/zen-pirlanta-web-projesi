<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ p: Product; active: boolean }>();
defineEmits(["like", "peek"]);
</script>
<template>
  <article>
    <NuxtLink :to="'/urun/' + p.id"
      ><ZenPhoto v-bind="{ image: p.image, name: p.name }" />
      <div>{{ p.name }}</div>
      <ProductPrice :p="p" /></NuxtLink
    ><ZenBadge v-if="p.sale">ÖZEL FİYAT</ZenBadge
    ><ZenHeart :active="active" @click="$emit('like')" /><button
      class="quick"
      @click="$emit('peek')"
    >
      Hızlı İncele
    </button>
  </article>
</template>
