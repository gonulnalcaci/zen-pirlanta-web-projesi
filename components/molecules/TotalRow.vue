<script setup lang="ts">
defineProps<{ label: string; value: number }>();
</script>
<template>
  <div class="row between">
    <ZenNote>{{ label }}</ZenNote
    ><ZenPrice :value="value" />
  </div>
</template>
