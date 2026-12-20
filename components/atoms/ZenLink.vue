<script setup lang="ts">
defineProps<{ to: string }>();
</script>
<template>
  <NuxtLink class="btn" :to="to"><slot /></NuxtLink>
</template>
