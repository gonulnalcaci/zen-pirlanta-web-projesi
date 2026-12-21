<script setup lang="ts">
import type { Catalog } from "~/types";
const catalog = useCatalog(),
  ui = useUi(),
  route = useRoute();
const { data, status, error } = await useFetch<Catalog>(
  useRuntimeConfig().public.api + "/catalog",
);
if (data.value) catalog.db = data.value;
watch(
  () => route.fullPath,
  () => (ui.panel = ""),
);
onMounted(() =>
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") ui.panel = "";
  }),
);
</script>
<template>
  <div>
    <NuxtLoadingIndicator color="#991833" /><ZenSpinner
      v-if="status === 'pending'"
    /><EmptyState
      v-else-if="error || !catalog.db.products.length"
      title="Katalog açılamadı. API bağlantısını kontrol edin."
    /><template v-else
      ><NuxtLayout><NuxtPage :page-key="(r) => r.fullPath" /></NuxtLayout
      ><ClientOnly
        ><OverlayHost /><StoreTools />
        <div role="status" class="notice" v-if="ui.notice">
          {{ ui.notice }}
        </div></ClientOnly
      ></template
    >
  </div>
</template>
