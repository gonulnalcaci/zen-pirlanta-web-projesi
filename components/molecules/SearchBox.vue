<script setup lang="ts">
import { Search } from "lucide-vue-next";
import type { Product } from "~/types";
defineProps<{ items: Product[] }>();
defineEmits(["search"]);
const dismissed = ref(false);
const model = defineModel<string>();
</script>
<template>
  <form
    class="search row"
    @keydown.esc="dismissed = true"
    @input="dismissed = false"
    @focusin="dismissed = false"
    @submit.prevent="$emit('search')"
  >
    <ZenInput
      placeholder="Aranacak ürün adı veya kodu"
      v-model="model"
    /><button aria-label="Ara">
      <Search />
    </button>
    <div class="drop searchResults" v-if="model?.trim() && !dismissed">
      <NuxtLink
        v-for="p in items"
        :key="p.id"
        :to="'/urun/' + p.id"
        @click="model = ''"
        ><ZenPhoto :image="p.image" name="" /><span
          >{{ p.name }}<small>Z{{ p.id }}</small></span
        ><ZenPrice :value="p.price"
      /></NuxtLink>
      <button type="submit">
        {{
          items.length ? "Tüm sonuçları gör" : "Sonuç bulunamadı • Aramayı aç"
        }}
      </button>
    </div>
  </form>
</template>
