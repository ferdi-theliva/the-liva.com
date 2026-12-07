// Ana sayfadaki Instagram bölümü.
// Gönderiler Behold.so ücretsiz planındaki "JSON feed" üzerinden alınır:
//   1. behold.so'da ücretsiz hesap açın, Instagram hesabını (@thelivaturkiye) bağlayın.
//   2. "JSON" türünde bir feed oluşturun ve adresini (https://feeds.behold.so/...) FEED değerine yazın.
//   3. GitHub'daki "Instagram gönderilerini güncelle" işlemi her gün gönderileri indirir,
//      content/instagram.json ve assets/img/instagram/ dosyalarını yeniler ve siteyi yeniden üretir.
//      Elle çalıştırmak için: node tools/instagram.mjs && node tools/build.mjs
// FEED boşsa veya henüz gönderi indirilmediyse bölüm ana sayfada görünmez.

export const FEED = "https://feeds.behold.so/Df5Qv9dwfTmOTyPVVcl8";

// Gösterilecek en fazla gönderi sayısı (Behold ücretsiz planı 6 gönderi verir).
export const MAX_POSTS = 6;

export const INSTAGRAM_UI = {
  tr: {
    eyebrow: "Instagram",
    title: "Instagram'da The Liva",
    lead: "Yeni ürünler, kullanım ipuçları ve bakım rutinleri için bizi takip edin.",
    follow: "Instagram'da takip et",
    open: "Instagram'da aç",
    video: "Video"
  },
  en: {
    eyebrow: "Instagram",
    title: "The Liva on Instagram",
    lead: "Follow us for new products, how-to tips and skincare routines.",
    follow: "Follow on Instagram",
    open: "Open on Instagram",
    video: "Video"
  },
  de: {
    eyebrow: "Instagram",
    title: "The Liva auf Instagram",
    lead: "Folge uns für neue Produkte, Anwendungstipps und Pflegeroutinen.",
    follow: "Auf Instagram folgen",
    open: "Auf Instagram öffnen",
    video: "Video"
  },
  pt: {
    eyebrow: "Instagram",
    title: "The Liva no Instagram",
    lead: "Siga a gente para ver lançamentos, dicas de uso e rotinas de cuidados com a pele.",
    follow: "Seguir no Instagram",
    open: "Abrir no Instagram",
    video: "Vídeo"
  },
  ar: {
    eyebrow: "إنستغرام",
    title: "The Liva على إنستغرام",
    lead: "تابعونا لمعرفة أحدث المنتجات ونصائح الاستخدام وروتين العناية بالبشرة.",
    follow: "تابعونا على إنستغرام",
    open: "فتح على إنستغرام",
    video: "فيديو"
  },
  ru: {
    eyebrow: "Instagram",
    title: "The Liva в Instagram",
    lead: "Подписывайтесь, чтобы узнавать о новинках, советах по применению и уходе за кожей.",
    follow: "Подписаться в Instagram",
    open: "Открыть в Instagram",
    video: "Видео"
  }
};
