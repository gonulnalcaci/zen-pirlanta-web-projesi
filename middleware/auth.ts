export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && !useAuth().uid) return navigateTo("/uyelik/giris");
});
