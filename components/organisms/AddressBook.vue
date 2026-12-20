<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
defineProps<{ selectable?: boolean }>();
const { address } = useCheckout();
</script>
<template>
  <div>
    <div v-for="(a, i) in auth.data.addresses" :key="i">
      <label class="row" v-if="selectable"
        ><input type="radio" v-model="address" :value="a" />Bu adrese
        gönder</label
      ><AddressCard
        :a="a"
        @edit="
          ui.edit = i;
          ui.panel = 'address';
        "
        @remove="
          auth.data.addresses.splice(i, 1);
          address = undefined;
        "
      />
    </div>
    <button
      @click="
        ui.edit = -1;
        ui.panel = 'address';
      "
    >
      ＋ Yeni Adres Ekle
    </button>
  </div>
</template>
