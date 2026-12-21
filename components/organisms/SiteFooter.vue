<script setup lang="ts">
import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  Pin,
} from "lucide-vue-next";
const channels = [Facebook, Instagram, Youtube, Twitter, Pin, Linkedin];
const labels = [
  "Facebook",
  "Instagram",
  "YouTube",
  "X",
  "Pinterest",
  "LinkedIn",
];
const channel = ref(-1);

const { ui, toast } = useShop();
const groups = [
  {
    title: "ZEN Pırlanta",
    links: [
      ["Kurumsal", "bilgi/hakkimizda"],
      ["Pırlanta Rehberi", "bilgi/rehber"],
      ["Kampanyalar", "kampanya/firsatlar"],
      ["İşlem Rehberi", "bilgi/odeme"],
      ["Garanti Kaydı", "garanti"],
      ["Sosyal Medya", "sosyal-medya"],
      ["Mağazalar", "magazalar"],
      ["Özel Koleksiyonlar", "koleksiyonlar"],
      ["Diamond Card", "bilgi/kart"],
      ["İletişim", "bilgi/iletisim"],
    ],
  },
  {
    title: "Müşteri Hizmetleri",
    links: [
      ["Ödeme Seçenekleri", "bilgi/odeme"],
      ["Gizlilik İlkeleri", "bilgi/gizlilik"],
      ["Kullanım Şartları", "bilgi/kosullar"],
      ["Sık Sorulan Sorular", "bilgi/sss"],
      ["İade ve Değişim", "bilgi/iade"],
      ["Kargo ve Teslimat", "bilgi/teslimat"],
      ["Bakım ve Onarım", "bilgi/bakim"],
    ],
  },
  {
    title: "Pırlanta Hakkında",
    links: [
      ["Pırlanta Rehberi", "bilgi/rehber"],
      ["Yüzük Ölçüsü", "rehber/olcu"],
      ["Baget Pırlanta", "rehber/baget"],
      ["Renklerin Dili", "rehber/renk"],
      ["Sertifika", "rehber/sertifika"],
      ["Elmas ve Pırlanta", "rehber/elmas"],
    ],
  },
  {
    title: "Popüler Kategoriler",
    links: [
      ["Pırlanta Yüzükler", "kategori/yuzuk"],
      ["Tektaş Pırlanta", "kategori/tektas"],
      ["Baget Yüzükler", "kategori/baget"],
      ["Pırlanta Kolyeler", "kategori/kolye"],
      ["Pırlanta Küpeler", "kategori/kupe"],
      ["Pırlanta Bileklikler", "kategori/bileklik"],
      ["Alyans", "kategori/alyans"],
      ["Altın", "kategori/altin"],
      ["Renkli Taşlar", "kategori/renkli"],
    ],
  },
  {
    title: "Özel Günler",
    links: [
      ["Anneler Günü", "hediye/anne"],
      ["Babalar Günü", "hediye/baba"],
      ["Sevgililer Günü", "hediye/sevgili"],
      ["Doğum Günü", "hediye/dogum"],
      ["Evlilik Yıldönümü", "hediye/yildonumu"],
      ["Yılbaşı", "hediye/yilbasi"],
      ["Mezuniyet", "hediye/mezuniyet"],
    ],
  },
  {
    title: "Bilgilerim",
    links: [
      ["Hesabım", "uyelik/giris"],
      ["Online Sipariş Takibi", "siparis-takip"],
      ["Alışveriş Sepetim", "sepet"],
      ["Beğendiklerim", "favoriler"],
      ["Siparişlerim", "hesap/siparisler"],
    ],
  },
];
function subscribe() {
  localStorage.setItem("zenNewsletter", "yes");
  toast("Örnek kayıt tamamlandı. E-posta gönderilmez.");
}
onMounted(() => {
  if (matchMedia("(max-width:820px)").matches)
    document
      .querySelectorAll("footer details")
      .forEach((el) => el.removeAttribute("open"));
});
</script>
<template>
  <footer>
    <form
      class="newsletter"
      @submit.prevent="
        subscribe();
        ($event.target as HTMLFormElement).reset();
      "
    >
      <div class="network">
        <button
          v-for="(icon, n) in channels"
          :key="n"
          type="button"
          :aria-label="labels[n]"
          @click="channel = channel === n ? -1 : n"
        >
          <component :is="icon" />
        </button>
        <div v-if="channel !== -1" class="networkMenu">
          <NuxtLink to="/sosyal-medya" @click="channel = -1"
            >{{ labels[channel] }} • Takıları incele ›</NuxtLink
          >
        </div>
      </div>
      <strong>E-Bülten</strong
      ><input
        aria-label="Ad Soyad"
        required
        placeholder="Adınız Soyadınız"
        minlength="3"
      /><input
        aria-label="E-posta"
        type="email"
        required
        placeholder="E-posta adresiniz"
      /><button>KAYDET</button>
    </form>
    <div class="footgrid">
      <details v-for="g in groups" :key="g.title" open>
        <summary>{{ g.title }}</summary>
        <NuxtLink v-for="[label, to] in g.links" :key="to" :to="'/' + to">{{
          label
        }}</NuxtLink>
      </details>
      <NuxtLink to="/koleksiyonlar"
        ><img src="/style.webp" alt="Koleksiyonları incele" /><b>Zen Style</b
        >Koleksiyonu incele ›</NuxtLink
      >
    </div>
    <div class="partnerStrip">
      <NuxtLink
        v-for="p in [
          'VISA',
          'Mastercard',
          'TROY',
          'Bonus',
          'World',
          'Maximum',
          'Axess',
          'Paraf',
        ]"
        :key="p"
        to="/bilgi/odeme"
        >{{ p }}</NuxtLink
      ><NuxtLink to="/bilgi/iletisim">Misafir İlişkileri ›</NuxtLink>
    </div>
    <div class="footline">
      <ZenLogo /><small>© 2026 • Eğitim projesi. Gerçek satış yapılmaz.</small
      ><NuxtLink to="/bilgi/kosullar">Kullanım Şartları</NuxtLink
      ><NuxtLink to="/bilgi/gizlilik">Gizlilik İlkeleri</NuxtLink
      ><button @click="ui.panel = 'cookies'">Çerez Tercihleri</button>
    </div>
  </footer>
</template>
