<script setup lang="ts">
import { UserRound } from "lucide-vue-next";
</script>
<template>
  <div>
    <div class="basketHeader">
      <ZenLogo /><NuxtLink aria-label="Hesabım" to="/uyelik/giris"
        ><UserRound
      /></NuxtLink>
    </div>
    <main><slot /></main>
    <SiteFooter />
  </div>
</template>
