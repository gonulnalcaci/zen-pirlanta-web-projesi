<script setup lang="ts">
useSeo("Garanti Kaydı");
const { db } = useShop(),
  code = ref(""),
  message = ref("");
function register() {
  const item = db.products.find(
    (p) => "Z" + p.id === code.value.trim().toUpperCase(),
  );
  if (!item) {
    message.value = "Ürün bulunamadı. Örnek kod Z168";
    return;
  }
  const key = "demo-warranty-" + item.id;
  message.value =
    item.name +
    (localStorage.getItem(key)
      ? " için zaten kayıt var."
      : " için deneme kaydı oluşturuldu.");
  localStorage.setItem(key, "1");
}
</script>
<template>
  <div class="narrow">
    <BreadTrail title="Garanti Kaydı" /><ZenTitle>Garanti Kaydı</ZenTitle>
    <form class="box" @submit.prevent="register">
      <p>
        Bu eğitim kaydı yalnızca bu tarayıcıda saklanır. Örnek ürün kodu Z168
      </p>
      <label
        >Ürün kodu
        <input
          v-model="code"
          required
          placeholder="Z168"
          maxlength="6" /></label
      ><button class="btn">Kaydet</button>
      <p role="status">{{ message }}</p>
    </form>
  </div>
</template>
