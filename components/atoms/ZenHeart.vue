<script setup lang="ts">
import { Heart } from "lucide-vue-next";
defineProps<{ active: boolean }>();
</script>
<template>
  <button aria-label="Favoriler">
    <Heart :fill="active ? '#8b122b' : 'none'" />
  </button>
</template>
