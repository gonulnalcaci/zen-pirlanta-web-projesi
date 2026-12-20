<script setup lang="ts">
defineProps<{ title: string }>();
</script>
<template>
  <div class="center pad">
    <ZenTitle>{{ title }}</ZenTitle><ZenLink to="/arama"
      >Tüm ürünleri gör</ZenLink
    >
  </div>
</template>
