<script setup lang="ts">
defineProps<{ image: number; name: string }>();
</script>
<template><img :src="`/${image}.webp`" :alt="name" loading="lazy" /></template>
