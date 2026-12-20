<script setup lang="ts">
import {
  Menu,
  MapPin,
  Truck,
  UserRound,
  Heart,
  ShoppingBag,
} from "lucide-vue-next";
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { q, submit, suggestions } = useSearch();
</script>
<template>
  <header>
    <div class="announcement">
      <NuxtLink to="/bilgi/teslimat"
        >Ücretsiz ve Sigortalı Kargo　 |　 14 Gün İçinde İade</NuxtLink
      >
    </div>
    <div class="mast">
      <div class="row">
        <button class="mobile" @click="ui.panel = 'menu'" aria-label="Menü">
          <Menu /></button
        ><NuxtLink class="row desktop" to="/magazalar"
          ><MapPin /> Mağazalarımız</NuxtLink
        ><SearchBox v-model="q" :items="suggestions" @search="submit" />
      </div>
      <ZenLogo />
      <div class="row tools">
        <NuxtLink class="row desktop" to="/siparis-takip"
          ><Truck /> Sipariş Takibi</NuxtLink
        ><button
          @click="auth.uid ? navigateTo('/hesap/profil') : (ui.panel = 'login')"
          aria-label="Hesabım"
        >
          <UserRound /></button
        ><NuxtLink to="/favoriler" aria-label="Favorilerim"><Heart /></NuxtLink
        ><button aria-label="Sepetim" @click="ui.panel = 'cart'">
          <ShoppingBag /><sup
            ><ClientOnly fallback="0">{{ cart.count }}</ClientOnly></sup
          >
        </button>
      </div>
    </div>
    <MainNav class="desktop" />
  </header>
</template>
