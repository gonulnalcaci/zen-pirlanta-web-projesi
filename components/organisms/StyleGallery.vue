<script setup lang="ts">
import { ShoppingBag } from "lucide-vue-next";
const groups = [
  { image: "chains", title: "Renkli taşlı kolyeler", ids: [8, 2, 12] },
  { image: "editorial", title: "Gece ışıltısı", ids: [3, 12, 13] },
  { image: "style", title: "Zümrüt seçkisi", ids: [168, 180, 9, 4] },
  { image: "gold", title: "Altın ve pırlanta", ids: [177, 159] },
];
const { cat } = useShop();
const modal = ref<HTMLDialogElement>(),
  active = ref(groups[0]);
function show(group: (typeof groups)[number]) {
  active.value = group;
  modal.value?.showModal();
}
</script>
<template>
  <section class="socialShow">
    <h2>
      <NuxtLink to="/sosyal-medya"
        >Sosyal Medyada Öne Çıkan Pırlantalar</NuxtLink
      >
    </h2>
    <div class="socialRow">
      <button
        v-for="g in groups"
        :key="g.image"
        @click="show(g)"
        :aria-label="g.title + ' ürünlerini incele'"
      >
        <img
          loading="lazy"
          :src="'/' + g.image + '.webp'"
          :alt="g.title"
        /><span><ShoppingBag /> <b>Ürünleri İncele</b></span>
      </button>
    </div>
    <NuxtLink class="moreLink" to="/sosyal-medya">Tümünü incele</NuxtLink>
    <dialog ref="modal" @click.self="modal?.close()">
      <div class="lookDialog">
        <ZenClose @click="modal?.close()" />
        <h3>{{ active.title }}</h3>
        <NuxtLink
          class="row"
          v-for="id in active.ids"
          :key="id"
          :to="'/urun/' + id"
          ><ZenPhoto :image="cat.get(id).image" :name="cat.get(id).name" /><span
            >{{ cat.get(id).name }}<ProductPrice :p="cat.get(id)" /></span
          >›</NuxtLink
        >
      </div>
    </dialog>
  </section>
</template>
