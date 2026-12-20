<script setup lang="ts">
const model = defineModel<boolean>();
</script>
<template>
  <label class="row"><input type="checkbox" v-model="model" /><slot /></label>
</template>
