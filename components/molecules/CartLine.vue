<script setup lang="ts">
import type { Product, Line } from "~/types";
defineProps<{ p: Product; line: Line }>();
defineEmits<{ change: [n: number] }>();
</script>
<template>
  <div class="row line">
    <ZenPhoto :image="p.image" :name="p.name" />
    <div>
      <NuxtLink :to="'/urun/' + p.id">{{ p.name }}</NuxtLink>
      <p>{{ line.size }}</p>
      <QuantityPicker :qty="line.qty" @change="$emit('change', $event)" />
    </div>
    <ZenPrice :value="p.price * line.qty" /><ZenClose
      @click="$emit('change', 0)"
    />
  </div>
</template>
