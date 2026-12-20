<script setup lang="ts">
defineProps<{ qty: number }>();
defineEmits<{ change: [n: number] }>();
</script>
<template>
  <div class="row">
    <button @click="$emit('change', qty - 1)" aria-label="Azalt">−</button
    ><ZenNote>{{ qty }}</ZenNote
    ><button @click="$emit('change', qty + 1)" aria-label="Artır">＋</button>
  </div>
</template>
