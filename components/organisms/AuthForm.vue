<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { mode } = defineProps<{ mode: "login" | "register" | "reset" }>(),
  title = { login: "Giriş Yap", register: "Üye Ol", reset: "Şifre Sıfırla" }[
    mode
  ],
  email = ref(""),
  password = ref(""),
  name = ref(""),
  error = ref(""),
  busy = ref(false),
  cloud = useRuntimeConfig().public.firebaseKey,
  emulator = String(useRuntimeConfig().public.firebaseEmulator) === "1",
  app = useNuxtApp();
async function submit() {
  busy.value = true;
  try {
    await app.$login(
      mode,
      email.value.trim().toLowerCase(),
      password.value,
      name.value,
    );
    if (mode === "reset") {
      toast(
        emulator
          ? "Sıfırlama bağlantısı yerel emülatörde hazırlandı"
          : "E-posta kutunuzu kontrol edin",
      );
      return;
    }
    if (ui.panel) ui.panel = "";
    else await navigateTo("/hesap/profil");
    toast("Hoş geldiniz");
  } catch (e) {
    error.value = cloud
      ? "İşlem yapılamadı. Bilgilerinizi kontrol edin."
      : String(e);
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <form @submit.prevent="submit">
    <h2>{{ title }}</h2>
    <p v-if="!cloud">Yerel eğitim hesabı • Gerçek şifre kullanmayın.</p>
    <ZenField
      v-if="mode === 'register'"
      label="Ad Soyad"
      v-model="name"
      minlength="3"
    /><ZenField type="email" label="E-posta" v-model="email" /><ZenField
      v-if="mode !== 'reset'"
      label="Şifre"
      type="password"
      minlength="6"
      v-model="password"
    /><ZenAlert :text="error" /><ZenButton :disabled="busy">{{
      title
    }}</ZenButton>
    <div class="row between">
      <NuxtLink
        v-if="mode !== 'login'"
        to="/uyelik/giris"
        @click="ui.panel = ''"
        >Giriş Yap</NuxtLink
      ><NuxtLink
        v-if="mode !== 'register'"
        to="/uyelik/kayit"
        @click="ui.panel = ''"
        >Üye Ol</NuxtLink
      ><NuxtLink
        v-if="mode !== 'reset'"
        to="/uyelik/sifre"
        @click="ui.panel = ''"
        >Şifremi Unuttum</NuxtLink
      >
    </div>
    <button
      v-if="(!cloud || emulator) && mode === 'login'"
      type="button"
      @click="
        email = 'demo@example.test';
        password = 'Demo1234';
      "
    >
      Demo bilgilerini doldur
    </button>
  </form>
</template>
