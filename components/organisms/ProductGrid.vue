<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ list: Product[] }>();
const { fav, ui } = useShop(),
  mounted = ref(false);
onMounted(() => (mounted.value = true));
</script>
<template>
  <div v-if="list.length" class="grid">
    <ProductTile
      v-for="p in list"
      :key="p.id"
      :p="p"
      :active="mounted && fav.ids.includes(p.id)"
      @like="fav.toggle(p.id)"
      @peek="
        ui.preview = p.id;
        ui.panel = 'quick';
      "
    />
  </div>
  <EmptyState v-else title="Gösterilecek ürün yok" />
</template>
