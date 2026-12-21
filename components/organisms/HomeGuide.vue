<script setup lang="ts">
import { Truck } from "lucide-vue-next";
const expanded = ref(false);
const guides = [
  ["hand", "Karat farkı elde nasıl görünür?", "/rehber/karat"],
  [
    "truck",
    "Bugün kargoya verilebilen mücevherler hangileri?",
    "/kampanya/hizli",
  ],
  ["bands", "Mücevherimin garanti kaydını nasıl yaparım?", "/garanti"],
];
const { db } = useShop();
</script>
<template>
  <section class="guideLinks">
    <NuxtLink v-for="[img, label, url] in guides" :to="url" :key="url">
      <div v-if="img === 'truck'" class="parcel">
        <Truck /><span>ONLINE ÖZEL</span><b>AYNI GÜN KARGO</b>
      </div>
      <img v-else loading="lazy" :src="'/' + img + '.webp'" alt="" />{{ label
      }}<span>Tıklayın</span></NuxtLink
    >
  </section>
  <section class="homeText">
    <h1>ZEN Pırlanta</h1>
    <p>
      Bir hediye ararken taşın kesiminden zincirin uzunluğuna kadar her ayrıntı
      seçiminizi etkiler. Tektaş yüzükleri, pırlanta kolyeleri ve günlük
      kullanıma uygun küpeleri birlikte inceleyin.
    </p>
    <h2>Yeni Sezon Pırlanta Modelleri</h2>
    <p>
      Bu sezon zarif halkalar, renkli taşlar ve farklı kesimler öne çıkıyor.
      Günlük bir kombin için ince bir zinciri küçük bir çift küpeyle
      eşleştirebilirsiniz. Özel bir gün içinse oval kesim bir yüzüğü veya zümrüt
      taşlı bir kolyeyi deneyin. Karat, fiyat ve model filtreleriyle
      seçeneklerinizi daraltabilirsiniz.
    </p>
    <div v-show="expanded" id="guideMore">
      <ul>
        <li v-for="c in db.categories.slice(0, 7)" :key="c.id">
          <NuxtLink :to="'/kategori/' + c.id">{{ c.name }}</NuxtLink>
        </li>
      </ul>
      <h2>Taşın kesimi ve ağırlığı</h2>
      <p>
        Karat ağırlık ölçüsüdür. Aynı ağırlıktaki iki taşın üstten görünen
        yüzeyleri farklı olabilir. Oval ve markiz kesimler uzun hatlarıyla öne
        çıkarken prenses kesim kare bir görünüm sunar.
      </p>
      <h2>Pırlanta seçiminde fiyatı etkileyen özellikler</h2>
      <p>
        Karatın yanında renk, berraklık ve işçilik de fiyatı etkiler. Benzer
        taşları karşılaştırırken önce kesim ve ağırlığı belirleyip ürün
        sayfasındaki sertifika bilgilerini inceleyin.
      </p>
      <details>
        <summary>Sertifika hangi bilgileri içerir?</summary>
        <p>
          Taşın ağırlığı, kesimi, rengi ve berraklığı gibi ayırt edici
          özellikleri bulunur.
          <NuxtLink to="/rehber/sertifika">Sertifika rehberini aç</NuxtLink>
        </p>
      </details>
      <details>
        <summary>Yüzük ölçümü nasıl bulabilirim?</summary>
        <p>
          Size uygun bir yüzüğün iç çapını ölçüp
          <NuxtLink to="/rehber/olcu">ölçü tablosuyla</NuxtLink> karşılaştırın.
        </p>
      </details>
      <details>
        <summary>Hızlı teslimatı nasıl seçerim?</summary>
        <p>
          Filtrelerde Hızlı Kargo seçeneğini işaretleyip Uygula düğmesine basın.
        </p>
      </details>
      <details>
        <summary>Mücevher bakımı nasıl yapılır?</summary>
        <p>
          Takıları ayrı kutularda saklayın. Kullanımdan sonra yumuşak bir bezle
          silin. <NuxtLink to="/bilgi/bakim">Bakım rehberi</NuxtLink>
        </p>
      </details>
    </div>
    <button
      :aria-expanded="expanded"
      aria-controls="guideMore"
      @click="expanded = !expanded"
    >
      {{ expanded ? "Daha Az Göster" : "Devamını Gör" }}
    </button>
  </section>
</template>
