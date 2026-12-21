<script setup lang="ts">
import { Truck, ShieldCheck, Info, MessageCircle } from "lucide-vue-next";
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const item = cat.get(Number(useRoute().params.id));
if (!item) throw createError({ statusCode: 404, fatal: true });
useSeo(item.name);
const recent = useRecent();
onMounted(() => recent.remember(item.id));
const zoom = ref(false),
  ring = /Yüzük|Alyans/.test(item.name),
  options = ring
    ? Array.from({ length: 15 }, (_, i) => String(i + 8))
    : item.category === "parfum"
      ? ["50 ml", "100 ml"]
      : ["saat", "aksesuar"].includes(item.category) ||
          /Kalem|Broş|Kol Düğmesi/.test(item.name)
        ? ["Standart"]
        : item.name.includes("Kolye")
          ? ["42 cm", "45 cm"]
          : /Bileklik|Kelepçe/.test(item.name)
            ? ["18 cm", "20 cm"]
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
        <ZenTitle>{{ item.name }}</ZenTitle>
        <div class="row">
          <ZenBadge v-if="item.sale">Net İndirim<br />%50</ZenBadge
          ><ProductPrice :p="item" /><ZenNote style="margin-left: auto"
            >Ürün Kodu: Z{{ item.id }}</ZenNote
          >
        </div>
        <ZenButton @click="cart.add(item.id, size)">HEMEN SATIN AL</ZenButton>
        <div class="row">
          <Truck /><u>{{
            item.fast ? "Aynı Gün Kargo" : "2–4 İş Gününde Kargoda"
          }}</u
          ><ClientOnly
            ><ZenHeart
              style="margin-left: auto"
              :active="fav.ids.includes(item.id)"
              @click="fav.toggle(item.id)"
          /></ClientOnly>
        </div>
        <p class="row">
          <Info /><NuxtLink to="/bilgi/kart"
            ><u>Diamond Card</u> •
            {{ Math.round(item.price * 0.05) }} puan</NuxtLink
          >
        </p>
        <p class="row"><ShieldCheck />Ücretsiz ve Sigortalı Teslimat</p>
        <NuxtLink class="row" to="/bilgi/iletisim"
          ><MessageCircle color="#25bb55" /><u>İletişim ve destek</u></NuxtLink
        >
        <select v-model="size" aria-label="Seçenek">
          <option v-for="s in options" :key="s" :value="s">
            {{
              ring
                ? "Yüzük ölçüsü"
                : item.category === "parfum"
                  ? "Hacim"
                  : "Seçenek"
            }}: {{ s }}
          </option>
        </select>
        <details v-if="!['parfum', 'aksesuar', 'saat'].includes(item.category)">
          <summary>Sertifika Bilgileri</summary>
          <p>{{ item.brand }} • Örnek ürün sertifikası Z{{ item.id }}</p>
          <NuxtLink to="/bilgi/rehber">Pırlanta rehberi</NuxtLink>
        </details>
        <details>
          <summary>Taksit Seçenekleri</summary>
          3 taksit × <ZenPrice :value="Math.round(item.price / 3)" />
        </details>
        <details>
          <summary>Ürün Açıklaması</summary>
          {{ item.name }} •
          <NuxtLink :to="'/marka/' + item.brand"
            >{{ item.brand }} Koleksiyonu</NuxtLink
          >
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
