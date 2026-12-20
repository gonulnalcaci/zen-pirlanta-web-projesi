<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const props = defineProps<{ id: number }>(),
  rating = ref(5),
  body = ref(""),
  reviews = computed(() => auth.data.reviews.filter((r) => r.id === props.id));
function submit() {
  auth.data.reviews.unshift({
    id: props.id,
    body: body.value,
    rating: rating.value,
  });
  body.value = "";
  toast("Yorum kaydedildi");
}
</script>
<template>
  <section>
    <h2>Değerlendirmelerim</h2>
    <ReviewCard v-for="(r, i) in reviews" :key="i" :review="r" />
    <p v-if="!reviews.length">Bu ürün için henüz değerlendirme yazmadınız.</p>
    <form v-if="auth.uid" class="row" @submit.prevent="submit">
      <select v-model.number="rating">
        <option v-for="n in 5" :key="n" :value="n">{{ n }} ★</option></select
      ><ZenInput
        minlength="3"
        placeholder="Yorumunuz"
        v-model="body"
      /><ZenButton>Gönder</ZenButton>
    </form>
    <button v-else @click="ui.panel = 'login'">Yorum için giriş yap</button>
  </section>
</template>
