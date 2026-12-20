<script setup lang="ts">
defineProps<{ value: number }>();
</script>
<template>
  <strong>{{ value.toLocaleString("tr-TR") }} TL</strong>
</template>
