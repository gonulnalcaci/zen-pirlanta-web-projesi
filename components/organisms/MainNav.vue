<script setup lang="ts">
defineProps<{ mobile?: boolean }>();
const { db, ui } = useShop();
const links = [
  ["Pırlanta Yüzükler", "yuzuk"],
  ["Pırlanta Kolyeler", "kolye"],
  ["Pırlanta Küpeler", "kupe"],
  ["Pırlanta Bileklikler", "bileklik"],
  ["Baget Pırlantalar", "baget"],
  ["Zen Alyans", "alyans"],
  ["Erkek", "erkek"],
  ["Forevermark", "forevermark"],
  ["Saat", "saat"],
  ["Parfüm", "parfum"],
  ["Çocuk", "cocuk"],
  ["Aksesuar", "aksesuar"],
];
const rings = db.products.filter(
  (p) => p.image >= 20 && p.image <= 32 && p.fast,
);
function brands(id: string) {
  return [
    ...new Set(
      db.products.filter((p) => p.category === id).map((p) => p.brand),
    ),
  ].slice(0, 5);
}
</script>
<template>
  <div class="drawerGroups" v-if="mobile">
    <details>
      <summary>Özel Koleksiyonlar</summary>
      <NuxtLink to="/koleksiyonlar">Tümü</NuxtLink
      ><NuxtLink v-for="b in db.brands" :key="b" :to="'/marka/' + b">{{
        b
      }}</NuxtLink>
    </details>
    <details v-for="[name, id] in links" :key="id">
      <summary>{{ name }}</summary>
      <NuxtLink :to="'/kategori/' + id" @click="ui.panel = ''"
        >Tüm {{ name }}</NuxtLink
      >
      <template v-if="id === 'yuzuk'"
        ><NuxtLink
          v-for="r in rings"
          :key="r.id"
          @click="ui.panel = ''"
          :to="{ path: '/kategori/yuzuk', query: { model: r.style } }"
          ><ZenPhoto :image="r.image" :name="r.name" />{{ r.style }} Pırlanta
          Yüzükler</NuxtLink
        ></template
      >
      <template v-else
        ><NuxtLink
          v-for="b in brands(id)"
          :key="b"
          :to="'/kategori/' + id + '?marka=' + b"
          @click="ui.panel = ''"
          >{{ b }} {{ name }}</NuxtLink
        ></template
      >
    </details>
  </div>
  <nav v-else @click="ui.panel = ''">
    <div v-for="[name, id] in links" :key="id">
      <NuxtLink :to="'/kategori/' + id">{{ name }}</NuxtLink>
      <div v-if="id === 'yuzuk'" class="mega">
        <NuxtLink
          v-for="ring in rings"
          :key="ring.id"
          :to="{ path: '/kategori/yuzuk', query: { model: ring.style } }"
          ><ZenPhoto :image="ring.image" :name="ring.name" />{{
            ring.style
          }}
          Pırlanta Yüzükler</NuxtLink
        >
      </div>
      <div class="drop other" v-else-if="brands(id).length">
        <NuxtLink :to="'/kategori/' + id">Tüm modeller</NuxtLink
        ><NuxtLink
          v-for="b in brands(id)"
          :key="b"
          :to="'/kategori/' + id + '?marka=' + b"
          ><ZenPhoto
            :image="
              db.products.find((p) => p.category === id && p.brand === b)!.image
            "
            :name="b"
          />{{ b }} {{ name }}</NuxtLink
        >
      </div>
    </div>
  </nav>
</template>
