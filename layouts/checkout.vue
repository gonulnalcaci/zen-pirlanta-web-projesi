<script setup lang="ts"></script>
<template>
  <div>
    <CheckoutHeader />
    <main class="wrap split checkout">
      <section><slot /></section>
      <OrderSummary />
    </main>
  </div>
</template>
