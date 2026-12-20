<script setup lang="ts">
import type { Order } from "~/types";
defineProps<{ order: Order }>();
</script>
<template>
  <NuxtLink class="box row" :to="'/hesap/siparis/' + order.id"
    ><ZenBadge>{{ order.id }}</ZenBadge
    >{{ order.date }} <ZenPrice :value="order.total" /> Detay ›</NuxtLink
  >
</template>
