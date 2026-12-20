<script setup lang="ts">
const { db, ui, cat, auth, fav, cart, toast } = useShop();
</script>
<template>
  <div>
    <CartLine
      v-for="(line, i) in cart.items"
      :key="i"
      :line="line"
      :p="cat.get(line.id)"
      @change="(n) => (n ? (line.qty = n) : cart.items.splice(i, 1))"
    /><EmptyState v-if="!cart.count" title="Sepetiniz boş" />
  </div>
</template>
