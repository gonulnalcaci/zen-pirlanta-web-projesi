<script setup lang="ts">
defineOptions({ inheritAttrs: false });
defineProps<{ label: string }>();
const model = defineModel<string>();
</script>
<template>
  <label>{{ label }}<ZenInput v-bind="$attrs" v-model="model" /></label>
</template>
