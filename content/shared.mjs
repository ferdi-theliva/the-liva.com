// Dilden bağımsız ortak veriler: diller, adresler, ürün görselleri, bannerlar.

export const SITE = "https://the-liva.com";
export const EMAIL = "info@the-liva.com";
export const INSTAGRAM = "https://www.instagram.com/thelivaturkiye/";
// Yalnızca yapısal veride (Organization.sameAs) kullanılır; sayfada görünür link olarak gösterilmez.
export const TRENDYOL_STORE = "https://www.trendyol.com/magaza/the-liva-m-1016938";
// Markanın sahibi olan şirketin resmi unvanı (yapısal veride legalName).
export const LEGAL_NAME = "VİVASCO GIDA TİCARET A.Ş.";

// Dil sırası, dil menüsündeki sıradır. TR ana dildir (kök adres).
// Adres parçaları (slug) her dil için ayrı tanımlanır.
export const LANGS = {
  tr: { name: "Türkçe", short: "TR", dir: "ltr", locale: "tr_TR", prefix: "/", product: "urun", faq: "sss", routine: "bakim-rutini", anchors: { products: "urunler", about: "hakkimizda", contact: "iletisim" }, banners: "tr" },
  en: { name: "English", short: "EN", dir: "ltr", locale: "en_US", prefix: "/en/", product: "products", faq: "faq", routine: "routine", anchors: { products: "products", about: "about", contact: "contact" }, banners: "en" },
  de: { name: "Deutsch", short: "DE", dir: "ltr", locale: "de_DE", prefix: "/de/", product: "produkte", faq: "faq", routine: "pflegeroutine", anchors: { products: "produkte", about: "ueber-uns", contact: "kontakt" }, banners: "en" },
  pt: { name: "Português", short: "PT", dir: "ltr", locale: "pt_BR", prefix: "/pt/", product: "produtos", faq: "perguntas-frequentes", routine: "rotina", anchors: { products: "produtos", about: "sobre", contact: "contato" }, banners: "en" },
  ar: { name: "العربية", short: "AR", dir: "rtl", locale: "ar_AR", prefix: "/ar/", product: "products", faq: "faq", routine: "routine", anchors: { products: "products", about: "about", contact: "contact" }, banners: "en" },
  ru: { name: "Русский", short: "RU", dir: "ltr", locale: "ru_RU", prefix: "/ru/", product: "products", faq: "faq", routine: "routine", anchors: { products: "products", about: "about", contact: "contact" }, banners: "en" }
};

// Ürünler (en fazla 5). Görsel sırası: ilk görsel kart ve paylaşım görselidir.
const img = (id, order) => order.map((n) => `/assets/img/products/${id}/${n}.webp`);
export const PRODUCTS = [
  { id: "retinal-shot", name: "Retinal Shot", images: img("retinal-shot", [1, 7, 4, 5, 6, 3, 8]) },
  { id: "pdrn-400", name: "PDRN 400", images: img("pdrn-400", [1, 7, 4, 5, 6, 3, 8]) },
  { id: "pdrn-ball-serum", name: "PDRN Dual Bounce Ball Serum", images: img("pdrn-ball-serum", [2, 6, 8, 4, 1, 5, 7, 3]) },
  { id: "pdrn-glow-mist", name: "PDRN Glow Face Mist", images: img("pdrn-glow-mist", [1, 7, 4, 5, 6, 3, 8]) },
  { id: "pdrn-glow-shot", name: "PDRN 99% Glow Shot", images: img("pdrn-glow-shot", [1, 7, 4, 5, 6, 2, 3, 8]) }
];

// Ana sayfa bannerları. TR sayfası Türkçe, diğer diller İngilizce banner kullanır.
export const BANNERS = [
  { file: "retinal-shot", product: "retinal-shot" },
  { file: "pdrn-400", product: "pdrn-400" },
  { file: "pdrn-ball-serum-1", product: "pdrn-ball-serum" },
  { file: "pdrn-ball-serum-2", product: "pdrn-ball-serum" },
  { file: "pdrn-glow-shot", product: "pdrn-glow-shot" },
  { file: "pdrn-glow-mist-1", product: "pdrn-glow-mist" },
  { file: "pdrn-glow-mist-2", product: "pdrn-glow-mist" }
];

// SSS sorularının ilgili ürünü (her dilde aynı sırada). SSS sayfasında ürüne bağlantı verir.
export const FAQ_PRODUCTS = [null, "pdrn-400", "retinal-shot", "retinal-shot", "retinal-shot", null, "pdrn-glow-shot", "pdrn-glow-mist", "pdrn-ball-serum", null];

// Google Search Console doğrulama kodu: Search Console'daki "HTML etiketi" yöntemindeki
// <meta name="google-site-verification" content="..."> etiketinin content değeri.
// Boş bırakılırsa etiket eklenmez.
export const GSC_VERIFICATION = "";

// Cloudflare Web Analytics (ücretsiz, çerezsiz ziyaretçi istatistiği) site jetonu (token).
// Cloudflare panelinde Analytics & Logs > Web Analytics > Add a site adımında verilen
// kod parçasındaki {"token": "..."} değeri. Boş bırakılırsa istatistik kodu eklenmez.
export const CF_ANALYTICS_TOKEN = "0bf94de35c1e477eb1458bf0f9879b80";
