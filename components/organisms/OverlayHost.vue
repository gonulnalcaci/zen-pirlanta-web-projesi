<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const item = computed(() => cat.get(ui.preview));
</script>
<template>
  <div
    v-if="ui.panel && ui.panel !== 'filter'"
    class="veil"
    @click.self="ui.panel = ''"
  >
    <aside
      :class="{ modal: ['login', 'quick', 'address'].includes(ui.panel) }"
      role="dialog"
      aria-modal="true"
    >
      <ZenClose @click="ui.panel = ''" /><template v-if="ui.panel === 'menu'"
        ><ZenLogo /><MainNav /><NuxtLink to="/magazalar"
          >Mağazalarımız</NuxtLink
        ></template
      ><template v-if="ui.panel === 'cart'"
        ><h2>Sepetim ({{ cart.count }})</h2>
        <CartList /><template v-if="cart.count"
          ><TotalRow label="Toplam" :value="cart.total" /><ZenLink
            to="/sepet"
            @click="ui.panel = ''"
            >Sepete Git</ZenLink
          ></template
        ></template
      ><AuthForm v-if="ui.panel === 'login'" mode="login" /><AddressForm
        v-if="ui.panel === 'address'"
      /><template v-if="ui.panel === 'quick'"
        ><ZenPhoto :image="item.image" :name="item.name" />
        <h2>{{ item.name }}</h2>
        <ProductPrice :p="item" /><ZenLink :to="'/urun/' + item.id"
          >Ürünü İncele</ZenLink
        ></template
      >
    </aside>
  </div>
</template>
