<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useSeo("Üyelik");
</script>
<template><AuthForm mode="register" /></template>
