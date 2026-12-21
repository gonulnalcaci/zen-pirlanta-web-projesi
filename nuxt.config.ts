import catalogData from "./server-api/data.json";
export default defineNuxtConfig({
  compatibilityDate: "2025-04-01",
  hooks: {
    "nitro:config"(config) {
      if (config.static && config.prerender) {
        config.prerender.routes = [
          ...(config.prerender.routes || []),
          ...catalogData.products.map((p) => "/urun/" + p.id),
        ];
      }
    },
  },
  devtools: { enabled: false },
  nitro: {
    prerender: {
      ignore: [/marka=/, /model=/],
      concurrency: 1,
      routes: [
        "hakkimizda",
        "sss",
        "iletisim",
        "gizlilik",
        "iade",
        "kosullar",
        "teslimat",
        "rehber",
        "bakim",
        "kart",
        "odeme",
      ].map((key) => "/bilgi/" + key),
    },
  },
  modules: ["@pinia/nuxt"],
  components: [{ path: "~/components", pathPrefix: false }],
  css: [
    "@fontsource/poppins/400.css",
    "@fontsource/poppins/600.css",
    "~/assets/main.css",
    "~/assets/store.css",
    "~/assets/detail.css",
    "~/assets/home.css",
  ],
  typescript: { strict: true },
  runtimeConfig: {
    public: {
      api: "http://127.0.0.1:3001",
      firebaseKey: "",
      firebaseEmulator: "0",
      firebaseProject: "",
      firebaseDomain: "",
    },
  },
  app: {
    head: { htmlAttrs: { lang: "tr" } },
    pageTransition: { name: "page", mode: "out-in" },
  },
  routeRules: {
    "/": { ssr: true },
    "/kategori/**": { ssr: true },
    "/urun/**": { ssr: true },
    "/arama": { ssr: true },
    "/marka/**": { ssr: true },
    "/kampanya/**": { ssr: true },
    "/bilgi/**": { prerender: true },
    "/hesap/**": { ssr: false },
    "/sepet": { ssr: false },
    "/odeme/**": { ssr: false },
    "/uyelik/**": { ssr: false },
  },
});

