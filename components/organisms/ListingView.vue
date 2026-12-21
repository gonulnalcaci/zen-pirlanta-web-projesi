<script setup lang="ts">
import {
  ChevronLeft,
  ChevronRight,
  Filter as Funnel,
  ArrowUpDown,
  Search,
} from "lucide-vue-next";
import type { Product } from "~/types";
const props = defineProps<{ title: string; list: Product[] }>();
const ui = useUi(),
  { filter, result, reset, draft, prepare, apply, preview, styles, ranges } =
    useFilter(props.list);
const strip = ref<HTMLDivElement>();
const route = useRoute(),
  category = String(route.params.slug || "");
const labels = (s: string) =>
  category === "yuzuk" && !s.includes("Yüzük")
    ? ["Safir", "Zümrüt", "Yakut", "Renkli Taşlı"].includes(s)
      ? "Pırlanta " + s + " Yüzükler"
      : s + " Pırlanta Yüzükler"
    : s;
function slide(direction: number) {
  const el = strip.value;
  if (el)
    el.scrollBy({ left: direction * (el.clientWidth + 8), behavior: "smooth" });
}
onMounted(() => {
  const el = strip.value;
  const picked = el?.querySelector<HTMLElement>(".picked");
  if (el && picked)
    el.scrollLeft =
      picked.offsetLeft - el.clientWidth / 2 + picked.offsetWidth / 2;
});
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
        <option value="desc">Azalan Fiyat</option>
        <option value="new">En Yeniler</option>
        <option value="fast">Hızlı Kargo</option></select
      ><ArrowUpDown />
    </div>
    <div v-if="styles.length" class="modelBar">
      <button aria-label="Önceki modeller" @click="slide(-1)">
        <ChevronLeft />
      </button>
      <div ref="strip" class="subcats">
        <button
          :class="{ picked: !filter.styles.length }"
          @click="
            prepare();
            draft.styles = [];
            commit();
          "
        >
          {{ route.name === "kategori-slug" ? "Tüm " + title : "Tümü" }}
        </button>
        <button
          v-for="s in styles"
          :key="s"
          :class="{ picked: filter.styles.includes(s) }"
          @click="single(s)"
        >
          {{ labels(s) }}
        </button>
      </div>
      <button aria-label="Sonraki modeller" @click="slide(1)">
        <ChevronRight />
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
                  labels(s)
                }}</label
              >
            </div>
            <template
              v-if="list.some((p) => parseFloat(p.carat.replace(',', '.')) > 0)"
              ><p>Karat</p>
              <div class="choices">
                <label v-for="(r, n) in ranges" :key="r"
                  ><input type="checkbox" v-model="draft.carats" :value="n" />{{
                    r
                  }}</label
                >
              </div> </template
            ><label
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
