export function useSeo(title: string) {
  const description =
    title +
    " | Zen Pırlanta eğitim mağazası. Pırlanta ve altın koleksiyonlarını keşfedin.";
  useSeoMeta({
    title: title + " • Zen Pırlanta",
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: "/hero.webp",
    robots: "noindex,nofollow",
  });
}
