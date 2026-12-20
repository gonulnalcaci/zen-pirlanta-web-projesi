<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ title: string; list: Product[] }>();
const ui = useUi(),
  { filter, result, reset } = useFilter(props.list);
filter.brand = String(useRoute().query.marka || "");
function topPage() {
  window.scrollTo(0, 0);
}
</script>
<template>
  <div class="listing">
    <img class="winter" src="/winter.webp" alt="Kış koleksiyonu" /><ZenTitle
      class="center"
      >{{ title }}</ZenTitle
    >
    <div class="row between bar">
      <button @click="ui.panel = 'filter'">▼　Filtrele</button>
      <select v-model="filter.sort" aria-label="Sıralama">
        <option value="">⇅　Sırala</option>
        <option value="asc">Artan Fiyat</option>
        <option value="desc">Azalan Fiyat</option>
      </select>
    </div>
    <ProductGrid
      promo
      :list="result.slice((filter.page - 1) * 12, filter.page * 12)"
    />
    <div class="center pad">
      <button
        v-for="n in Math.ceil(result.length / 12)"
        :key="n"
        :class="{ btn: n === filter.page }"
        @click="
          filter.page = n;
          topPage();
        "
      >
        {{ n }}
      </button>
    </div>
    <div class="veil" v-if="ui.panel === 'filter'" @click.self="ui.panel = ''">
      <aside>
        <ZenClose @click="ui.panel = ''" />
        <h2>Filtrele</h2>
        <label
          >Koleksiyon<select v-model="filter.brand">
            <option value="">Tümü</option>
            <option v-for="b in new Set(list.map((x) => x.brand))" :key="b">
              {{ b }}
            </option>
          </select></label
        ><label
          >En yüksek fiyat • <ZenPrice :value="filter.max" /><input
            type="range"
            min="9000"
            max="110000"
            v-model.number="filter.max" /></label
        ><ZenCheck v-model="filter.fast">Aynı gün kargo</ZenCheck
        ><button @click="reset">Temizle</button
        ><ZenButton @click="ui.panel = ''"
          >{{ result.length }} Ürün Göster</ZenButton
        >
      </aside>
    </div>
  </div>
</template>
