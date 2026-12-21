<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
const item = computed(() => cat.get(ui.preview));
</script>
<template>
  <div
    v-if="ui.panel && ui.panel !== 'filter'"
    :class="['veil', { mobileNav: ui.panel === 'menu' }]"
    @click.self="ui.panel = ''"
  >
    <aside
      :class="{ modal: ['login', 'quick', 'address'].includes(ui.panel) }"
      role="dialog"
      aria-modal="true"
    >
      <ZenClose v-if="ui.panel !== 'menu'" @click="ui.panel = ''" /><template
        v-if="ui.panel === 'menu'"
      >
        <ZenClose aria-label="Menüyü kapat" @click="ui.panel = ''" />
        <div class="menuLinks">
          <NuxtLink
            v-for="entry in [
              ['FIRSATLAR', '/kampanya/firsatlar'],
              ['AYNI GÜN KARGO', '/kampanya/hizli'],
              ['ÇOK SATANLAR', '/kampanya/populer'],
              ['OVAL TEKTAŞ PIRLANTA YÜZÜK', '/kategori/tektas?model=Oval'],
              ['ZEN HIGH JEWELRY', '/marka/Zenith'],
              ['YENİ GELENLER', '/kampanya/yeni'],
              ['ONLINE ÖZEL', '/kampanya/online'],
            ]"
            :key="entry[1]"
            :to="entry[1]"
            @click="ui.panel = ''"
            >{{ entry[0] }}</NuxtLink
          >
        </div>
        <MainNav mobile />
        <div class="menuBottom">
          <NuxtLink to="/bilgi/iletisim">İletişim</NuxtLink
          ><NuxtLink to="/hesap/siparisler">Siparişlerim</NuxtLink>
        </div>
        <NuxtLink to="/magazalar">Mağazalarımız</NuxtLink></template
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
