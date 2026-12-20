<script setup lang="ts">
import type { Review } from "~/types";
defineProps<{ review: Review }>();
</script>
<template>
  <div class="box">
    <ZenRating :value="review.rating" />
    <NuxtLink :to="'/urun/' + review.id"
      ><ZenNote>Ürün #{{ review.id }}</ZenNote></NuxtLink
    >
    <p>{{ review.body }}</p>
  </div>
</template>
