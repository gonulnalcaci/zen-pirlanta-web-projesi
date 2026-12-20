export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && useAuth().uid) return navigateTo("/hesap/profil");
});
