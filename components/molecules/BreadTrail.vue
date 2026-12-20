<script setup lang="ts">
defineProps<{ title: string }>();
</script>
<template>
  <div class="trail">
    <NuxtLink to="/">Ana Sayfa</NuxtLink>　/　<ZenNote>{{ title }}</ZenNote>
  </div>
</template>
