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
const menus = links.map(([name, id]) => ({
  name,
  id,
  items: db.products
    .filter(
      (p) =>
        p.category === id &&
        p.featured &&
        p.style &&
        (id !== "yuzuk" || p.style !== "Papatya"),
    )
    .map((p) => {
      const model = p.style!;
      const label =
        id !== "yuzuk"
          ? model
          : ["Safir", "Zümrüt", "Yakut", "Renkli Taşlı"].includes(model)
            ? "Pırlanta " + model + " Yüzükler"
            : model +
              " Pırlanta " +
              (model === "Serçe Parmak" ? "Yüzük" : "Yüzükler");
      return {
        image: p.image,
        label,
        to: { path: "/kategori/" + id, query: { model } },
      };
    }),
}));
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
    <details v-for="m in menus" :key="m.id">
      <summary>{{ m.name }}</summary>
      <NuxtLink :to="'/kategori/' + m.id" @click="ui.panel = ''"
        >Tüm {{ m.name }}</NuxtLink
      >
      <NuxtLink
        v-for="item in m.items"
        :key="item.image"
        :to="item.to"
        @click="ui.panel = ''"
        ><ZenPhoto :image="item.image" name="" />{{ item.label }}</NuxtLink
      >
    </details>
  </div>
  <nav v-else @click="ui.panel = ''">
    <div v-for="m in menus" :key="m.id">
      <NuxtLink :to="'/kategori/' + m.id">{{ m.name }}</NuxtLink>
      <div class="mega" :style="{ '--columns': Math.min(7, m.items.length) }">
        <NuxtLink v-for="item in m.items" :key="item.image" :to="item.to"
          ><ZenPhoto :image="item.image" name="" /><span>{{
            item.label
          }}</span></NuxtLink
        >
      </div>
    </div>
  </nav>
</template>
<style scoped>
header nav .mega {
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  width: min(98%, 1580px);
  padding: 12px 2vw 36px;
  row-gap: 20px;
  max-height: 75vh;
}
header nav .mega a {
  font-size: clamp(13px, 1.14vw, 18px);
  line-height: 1.14;
  justify-content: flex-start;
}
.mega span {
  max-width: 10em;
  text-wrap: balance;
}
.mega img {
  width: 100%;
  max-width: 160px;
  object-fit: contain;
  margin: 0 auto 5px;
}
header nav > div:hover > a {
  color: var(--red);
}
.drawerGroups img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}
</style>
