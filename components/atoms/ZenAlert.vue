<script setup lang="ts">
defineProps<{ text: string }>();
</script>
<template>
  <p v-if="text" role="alert">{{ text }}</p>
</template>
