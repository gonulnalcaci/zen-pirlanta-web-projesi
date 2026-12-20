<script setup lang="ts">
import { Search } from "lucide-vue-next";
import type { Product } from "~/types";
defineProps<{ items: Product[] }>();
defineEmits(["search"]);
const model = defineModel<string>();
</script>
<template>
  <form class="search row" @submit.prevent="$emit('search')">
    <ZenInput
      placeholder="Aranacak ürün adı veya kodu"
      v-model="model"
    /><button aria-label="Ara">
      <Search />
    </button>
    <div class="drop" v-if="items.length">
      <NuxtLink
        v-for="p in items"
        :key="p.id"
        :to="'/urun/' + p.id"
        @click="model = ''"
        >{{ p.name }} <ZenPrice :value="p.price"
      /></NuxtLink>
    </div>
  </form>
</template>
