<script setup lang="ts">
import type { NuxtError } from "#app";
defineProps<{ error: NuxtError }>();
</script>
<template>
  <main class="center pad">
    <ZenLogo /><ZenTitle>{{
      error.statusCode === 404 ? "404 • Sayfa bulunamadı" : "Bir sorun oluştu"
    }}</ZenTitle
    ><ZenButton @click="clearError({ redirect: '/' })">Ana sayfa</ZenButton>
  </main>
</template>
