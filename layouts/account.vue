<script setup lang="ts"></script>
<template>
  <div>
    <SiteHeader />
    <main class="wrap split">
      <AccountMenu />
      <section><slot /></section>
    </main>
    <SiteFooter />
  </div>
</template>
