<script setup lang="ts">
import { MessageCircle, Settings, Gem } from "lucide-vue-next";
const { ui } = useShop(),
  { ids } = useRecent();
const banner = ref(!localStorage.getItem("zenPreference")),
  settings = ref(false),
  historyAllowed = ref(localStorage.getItem("zenPreference") === "all");
function save(allow: boolean) {
  localStorage.setItem("zenPreference", allow ? "all" : "essential");
  historyAllowed.value = allow;
  if (!allow) {
    localStorage.removeItem("zenHistory");
    ids.value = [];
  }
  banner.value = settings.value = false;
}
watch(
  () => ui.panel,
  (p) => {
    if (p === "cookies") {
      banner.value = settings.value = true;
      ui.panel = "";
    }
  },
);
const help = ref(false);
</script>
<template>
  <div v-if="!ui.panel" class="toolsBox">
    <NuxtLink to="/bilgi/iletisim" class="contactDot" aria-label="İletişim"
      ><MessageCircle
    /></NuxtLink>
    <button
      class="assist"
      aria-label="Alışveriş asistanı"
      @click="help = !help"
    >
      <Gem />ZEN<small>AI</small>
    </button>
    <div class="helpPanel" v-if="help">
      <ZenClose @click="help = false" />
      <h3>Alışveriş rehberi</h3>
      <p>Nasıl yardımcı olalım?</p>
      <NuxtLink
        v-for="a in [
          ['Hediye önerileri', '/kampanya/hediye'],
          ['Yüzük ölçümü nasıl seçerim?', '/bilgi/rehber'],
          ['Hızlı gönderilen ürünler', '/kampanya/hizli'],
          ['Siparişimi takip et', '/siparis-takip'],
        ]"
        :key="a[1]"
        :to="a[1]"
        @click="help = false"
        >{{ a[0] }} ›</NuxtLink
      >
    </div>
    <section v-if="banner" class="privacy" aria-label="Çerez tercihleri">
      <h3>
        {{ settings ? "Çerez tercihleri" : "Bu sitede çerezler kullanılıyor." }}
      </h3>
      <template v-if="!settings"
        ><p>
          Sepetinizi saklamak ve baktığınız mücevherleri tekrar göstermek için
          tarayıcı depolaması kullanıyoruz.
          <NuxtLink to="/bilgi/gizlilik"><u>Detayları inceleyin.</u></NuxtLink>
        </p>
        <button class="allow" @click="save(true)">TÜM ÇEREZLERİ KABUL ET</button
        ><button @click="settings = true">
          <Settings /> KİŞİSELLEŞTİR
        </button></template
      >
      <template v-else
        ><p>Oturum ve sepet için gereken kayıtlar açık kalır.</p>
        <ZenCheck v-model="historyAllowed">İncelenen ürünleri hatırla</ZenCheck
        ><button class="allow" @click="save(historyAllowed)">
          TERCİHLERİ KAYDET</button
        ><button @click="save(false)">YALNIZCA ZORUNLU</button></template
      >
    </section>
  </div>
</template>
