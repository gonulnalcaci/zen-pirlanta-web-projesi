<script setup lang="ts">
import {
  MapPin,
  Menu,
  X,
  UserRound,
  ShoppingBag,
  Heart,
  Truck,
} from "lucide-vue-next";
const { cart, ui, auth } = useShop(),
  { q, suggestions, submit } = useSearch();
const deals = [
  ["FIRSATLAR", "kampanya/firsatlar"],
  ["Aynı Gün Kargo", "kampanya/hizli"],
  ["Çok Satanlar", "kampanya/populer"],
  ["Hediye Önerileri", "kampanya/hediye"],
  ["Oval Tektaş Pırlanta Yüzük", "kategori/tektas?model=Oval"],
  ["Özel Koleksiyonlar", "koleksiyonlar"],
  ["ZEN HIGH JEWELRY", "marka/Zenith"],
  ["YENİ GELENLER", "kampanya/yeni"],
  ["ONLINE ÖZEL", "kampanya/online"],
];
const messages = [
  ["Diamond Card ile ilk online alışverişinize %5 indirim!", "kart"],
  ["Online alışverişlerde 14 gün içinde iade", "iade"],
  ["Yeni yıla pırlanta ışıltısıyla girin", "rehber"],
  ["Ücretsiz ve sigortalı kargo", "teslimat"],
];
const current = ref(0);
let timer: ReturnType<typeof setInterval>;
onMounted(() => {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    timer = setInterval(
      () => (current.value = (current.value + 1) % messages.length),
      6500,
    );
});
onUnmounted(() => clearInterval(timer));
const compact = ref(false);
function update() {
  compact.value = window.scrollY > 190;
}
onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", update));
</script>
<template>
  <header :class="{ compact }">
    <SeasonCountdown />
    <div class="announcement">
      <NuxtLink :to="'/bilgi/' + messages[current][1]">{{
        messages[current][0]
      }}</NuxtLink>
    </div>
    <div class="top">
      <button
        class="hamb"
        aria-label="Menü"
        :aria-expanded="ui.panel === 'menu'"
        @click="ui.panel = ui.panel === 'menu' ? '' : 'menu'"
      >
        <X v-if="ui.panel === 'menu'" /><Menu v-else />
      </button>
      <ZenLogo /><SearchBox v-model="q" :items="suggestions" @search="submit" />
      <NuxtLink class="pin" aria-label="Mağazalarımız" to="/magazalar"
        ><MapPin
      /></NuxtLink>
      <NuxtLink class="likes" aria-label="Favorilerim" to="/favoriler"
        ><Heart
      /></NuxtLink>
      <button
        class="user"
        aria-label="Hesabım"
        @click="auth.uid ? navigateTo('/hesap/profil') : (ui.panel = 'login')"
      >
        <UserRound />
      </button>
      <button class="bag" aria-label="Sepetim" @click="navigateTo('/sepet')">
        <ShoppingBag /><ClientOnly
          ><sup v-if="cart.count">{{ cart.count }}</sup></ClientOnly
        >
      </button>
      <div class="offers">
        <NuxtLink
          v-for="([name, path], i) in deals"
          :key="name"
          :to="'/' + path"
          ><Truck v-if="i === 1" />{{ name }}</NuxtLink
        >
      </div>
    </div>
    <MainNav class="desktop" />
  </header>
</template>
