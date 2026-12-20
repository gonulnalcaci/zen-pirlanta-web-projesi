<script setup lang="ts">
import type { Address } from "~/types";
defineProps<{ a: Address }>();
defineEmits(["edit", "remove"]);
</script>
<template>
  <div class="box">
    <b>{{ a.name }}</b>
    <p>{{ a.street }}, {{ a.city }}</p>
    <ZenNote>{{ a.phone }}</ZenNote><ZenRule /><button @click="$emit('edit')">
      Düzenle
    </button>
    ·
    <button @click="$emit('remove')">Sil</button>
  </div>
</template>
