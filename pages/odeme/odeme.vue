<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: "cart" });
useSeo("Ödeme");
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const { address, shipping } = useCheckout();
if (!address.value) await navigateTo("/odeme/adres");
const code = ref("");
async function confirm() {
  if (!address.value || !cart.count) return;
  const id = "Z" + Date.now();
  auth.data.orders.unshift({
    id,
    shipping: shipping.value,
    items: cart.items.slice(),
    address: address.value,
    total: cart.total,
    date: new Date().toLocaleDateString("tr"),
  });
  cart.items.splice(0);
  address.value = undefined;
  await navigateTo("/odeme/onay?id=" + id);
}
</script>
<template>
  <div>
    <ZenTitle>Ödeme</ZenTitle>
    <form @submit.prevent="confirm">
      <p>{{ shipping }} kargo • {{ address?.city }}</p>
      <p>Demo kart •••• 4242. Gerçek ücret alınmaz.</p>
      <ZenField
        label="Test onay kodu (1234)"
        pattern="1234"
        v-model="code"
      /><label class="row"
        ><input required type="checkbox" />Simülasyon koşullarını kabul
        ediyorum.</label
      ><ZenButton>Siparişi Onayla</ZenButton>
    </form>
  </div>
</template>
