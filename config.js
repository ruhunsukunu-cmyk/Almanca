// İsteğe bağlı ayarlar.
// youtubeApiKey boşsa sayfa sadece videos.js listesini kullanır.
// Bir YouTube Data API v3 anahtarı yazarsan, aşağıdaki kanalların en yeni Shorts videoları
// (3 dakikadan kısa olanlar) listeye kendiliğinden eklenir ve 12 saatte bir yenilenir.
window.ALMANCA_CONFIG = {
  youtubeApiKey: "",
  channels: ["@EasyGerman", "@DeutschmitBenjamin", "@DeutschmitMarija"],
  maxShortSeconds: 180
};
