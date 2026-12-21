<script setup lang="ts">
import { Filter as Funnel, ArrowUpDown, Search } from "lucide-vue-next";
import type { Product } from "~/types";
const props = defineProps<{ title: string; list: Product[] }>();
const ui = useUi(),
  { filter, result, reset, draft, prepare, apply, preview, styles, ranges } =
    useFilter(props.list);
function launch() {
  prepare();
  ui.panel = "filter";
}
function commit() {
  apply();
  ui.panel = "";
}
function single(s: string) {
  prepare();
  draft.styles = filter.styles.includes(s) ? [] : [s];
  commit();
}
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
      <button @click="launch"><Funnel /> Filtrele</button>
      <select v-model="filter.sort" aria-label="Sıralama">
        <option value="">Sırala</option>
        <option value="asc">Artan Fiyat</option>
        <option value="desc">Azalan Fiyat</option></select
      ><ArrowUpDown />
    </div>
    <div class="subcats">
      <button
        v-for="s in styles"
        :key="s"
        :class="{ picked: filter.styles.includes(s) }"
        @click="single(s)"
      >
        {{ s }} {{ title }}
      </button>
    </div>
    <div
      class="activeFilter"
      v-if="
        filter.brand ||
        filter.fast ||
        filter.min !== '' ||
        filter.max !== '' ||
        filter.styles.length ||
        filter.carats.length
      "
    >
      {{ result.length }} ürün
      <button
        @click="
          reset();
          commit();
        "
      >
        Filtreleri temizle ×
      </button>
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
      <aside role="dialog" aria-label="Filtre" class="filters">
        <div class="row between">
          <h2>Filtre</h2>
          <ZenClose @click="ui.panel = ''" />
        </div>
        <form @submit.prevent="commit">
          <div class="scrollfilter">
            <label>Fiyat Aralığı</label>
            <div class="prices">
              <input
                v-model.number="draft.min"
                type="number"
                min="0"
                placeholder="En Az"
                aria-label="En az"
              />–<input
                v-model.number="draft.max"
                type="number"
                :min="draft.min || 0"
                placeholder="En Çok"
                aria-label="En çok"
              /><button aria-label="Ara"><Search /></button>
            </div>
            <div class="row between">
              Kategoriler<ZenCheck v-model="draft.fast">Hızlı Kargo</ZenCheck>
            </div>
            <div class="choices">
              <label v-for="s in styles" :key="s"
                ><input type="checkbox" v-model="draft.styles" :value="s" />{{
                  s
                }}
                {{ title }}</label
              >
            </div>
            <p>Karat</p>
            <div class="choices">
              <label v-for="(r, n) in ranges" :key="r"
                ><input type="checkbox" v-model="draft.carats" :value="n" />{{
                  r
                }}</label
              >
            </div>
            <label
              >Koleksiyon<select v-model="draft.brand">
                <option value="">Tümü</option>
                <option v-for="b in new Set(list.map((p) => p.brand))" :key="b">
                  {{ b }}
                </option>
              </select></label
            >
          </div>
          <div class="filterActions">
            <ZenButton>Uygula ({{ preview }})</ZenButton
            ><button type="button" @click="reset">Temizle</button>
          </div>
        </form>
      </aside>
    </div>
  </div>
</template>
