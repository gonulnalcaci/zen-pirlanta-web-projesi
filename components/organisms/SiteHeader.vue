<script setup lang="ts">
import {
  MapPin,
  Menu,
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
  ["Oval Tektaş Pırlanta Yüzük", "kategori/tektas"],
  ["Özel Koleksiyonlar", "koleksiyonlar"],
  ["ZEN HIGH JEWELRY", "marka/Zenith"],
  ["YENİ GELENLER", "kampanya/yeni"],
  ["ONLINE ÖZEL", "kampanya/online"],
];
</script>
<template>
  <header>
    <div class="announcement">
      <NuxtLink to="/bilgi/kart"
        >Diamond Card ile ilk online alışverişinize %5 indirim!</NuxtLink
      >
    </div>
    <div class="top">
      <button class="hamb" aria-label="Menü" @click="ui.panel = 'menu'">
        <Menu />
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
      <button class="bag" aria-label="Sepetim" @click="ui.panel = 'cart'">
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
