<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { address } = useCheckout(),
  a = reactive({
    ...(auth.data.addresses[ui.edit] || {
      name: "",
      phone: "",
      city: "",
      street: "",
    }),
  });
function submit() {
  auth.data.addresses.splice(
    ui.edit < 0 ? auth.data.addresses.length : ui.edit,
    ui.edit < 0 ? 0 : 1,
    a,
  );
  address.value = a;
  ui.panel = "";
  toast("Adres kaydedildi");
}
</script>
<template>
  <form @submit.prevent="submit">
    <h2>Teslimat Adresi</h2>
    <ZenField v-model="a.name" label="Ad Soyad" minlength="3" /><ZenField
      v-model="a.phone"
      label="Telefon (11 rakam)"
      pattern="[0-9]{11}"
    /><ZenField v-model="a.city" label="Şehir" minlength="2" /><ZenField
      v-model="a.street"
      label="Açık adres"
      minlength="8"
    /><ZenButton>Adresi Kaydet</ZenButton>
  </form>
</template>
