<script setup lang="ts">
import type { Category } from "~/types";
defineProps<{ item: Category; image: number }>();
</script>
<template>
  <NuxtLink :to="'/kategori/' + item.id"
    ><div><ZenPhoto :name="item.name" :image="image" /></div>
    <span>{{ item.name }}</span></NuxtLink
  >
</template>
