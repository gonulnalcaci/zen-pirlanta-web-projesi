<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const item = cat.get(Number(useRoute().params.id));
if (!item) throw createError({ statusCode: 404, fatal: true });
useSeo(item.name);
const zoom = ref(false),
  ring = item.image < 4,
  options = ring
    ? Array.from({ length: 15 }, (_, i) => String(i + 8))
    : ["Beyaz Altın", "Sarı Altın", "Rose Altın"],
  size = ref(options[0]);
</script>
<template>
  <div class="wrap">
    <BreadTrail :title="item.name" />
    <div class="detail">
      <div class="center">
        <div class="gallery" @click="zoom = !zoom">
          <ZenPhoto :class="{ zoom }" :image="item.image" :name="item.name" />
        </div>
        <button @click="zoom = false">Tam görünüm</button> ·
        <button @click="zoom = true">Yakın plan</button>
      </div>
      <section>
        <NuxtLink class="accent" :to="'/marka/' + item.brand"
          >{{ item.brand }} Koleksiyonu</NuxtLink
        ><ZenTitle>{{ item.name }}</ZenTitle
        ><ZenNote>Ürün Kodu Z{{ item.id }}</ZenNote
        ><ProductPrice :p="item" />
        <p>3 taksit × <ZenPrice :value="Math.round(item.price / 3)" /></p>
        <ZenRule /><label
          >{{ ring ? "Yüzük ölçüsü" : "Metal rengi"
          }}<select v-model="size">
            <option v-for="s in options" :key="s">{{ s }}</option>
          </select></label
        ><NuxtLink to="/bilgi/rehber">Pırlanta ve ölçü rehberi ›</NuxtLink>
        <div class="row">
          <ZenButton @click="cart.add(item.id, size)">Sepete Ekle</ZenButton
          ><ClientOnly
            ><ZenHeart
              :active="fav.ids.includes(item.id)"
              @click="fav.toggle(item.id)"
          /></ClientOnly>
        </div>
        <p>
          {{ item.fast ? "Aynı gün kargo" : "2–4 iş gününde teslim" }} •
          Ücretsiz gönderim
        </p>
        <details>
          <summary>Ürün Özellikleri</summary>
          <p>
            14 ayar altın • {{ item.carat }} karat • Sertifikalı örnek model
          </p>
        </details>
        <details>
          <summary>İade ve değişim</summary>
          <NuxtLink to="/bilgi/iade">14 günlük iade koşullarını oku</NuxtLink>
        </details>
      </section>
    </div>
    <ClientOnly><ReviewForm :id="item.id" /></ClientOnly>
    <h2>Benzer Ürünler</h2>
    <ProductGrid
      :list="
        db.products
          .filter((x) => x.category === item.category && x.id !== item.id)
          .slice(0, 4)
      "
    />
  </div>
</template>
