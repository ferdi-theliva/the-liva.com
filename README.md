# the-liva.com

The Liva tanıtım sitesi. Saf HTML/CSS/JS, GitHub Pages ile yayınlanır.

## Diller ve adresler

| Dil | Ana sayfa | Ürün | SSS | Rutin |
|---|---|---|---|---|
| Türkçe | `/` | `/urun/<id>/` | `/sss/` | `/bakim-rutini/` |
| English | `/en/` | `/en/products/<id>/` | `/en/faq/` | `/en/routine/` |
| Deutsch | `/de/` | `/de/produkte/<id>/` | `/de/faq/` | `/de/pflegeroutine/` |
| Português | `/pt/` | `/pt/produtos/<id>/` | `/pt/perguntas-frequentes/` | `/pt/rotina/` |
| العربية | `/ar/` | `/ar/products/<id>/` | `/ar/faq/` | `/ar/routine/` |
| Русский | `/ru/` | `/ru/products/<id>/` | `/ru/faq/` | `/ru/routine/` |

## Metin veya ürün değiştirmek

1. Metinleri `content/` içinde düzenleyin:
   - `content/shared.mjs`: diller, ürün görselleri, bannerlar
   - `content/<dil>.mjs`: o dilin arayüz metinleri, ürün açıklamaları, SSS ve rutin
2. Sayfaları yeniden üretin: `node tools/build.mjs`
3. Üretilen dosyaları (HTML, `sitemap.xml`, `robots.txt`) commit edin.

Üretilen HTML dosyalarını elle düzenlemeyin; bir sonraki üretimde üzerine yazılır.

- Ürün görselleri: `assets/img/products/<ürün-id>/` (Türkçe), diğer diller `assets/img/products/<ürün-id>/<dil>/`
- Görsellerdeki yazıların çevirisi: `tools/urun-gorselleri/` içindeki ürün dosyalarında. Değiştirdikten sonra `python3 tools/urun-gorselleri/build.py` ve ardından `node tools/build.mjs` çalıştırın. Ambalaj üzerindeki yazılara dokunulmaz.
- Bannerlar: `assets/img/banners/` (TR) ve `assets/img/banners/en/` (diğer diller)
- Alan adı: `CNAME`

## Hikâyemiz sayfası

- Metinler `content/story.mjs` içinde (her dil için başlık, menü adı, SEO ve metin). `{p:<ürün-id>}Ad{/p}` yazımı ürün sayfasına bağlantı olur.
- Adresler: `/hikayemiz/`, `/en/our-story/`, `/de/unsere-geschichte/`, `/pt/nossa-historia/`, `/ar/our-story/`, `/ru/our-story/`. Üst menüde "Hakkımızda" yerine bu sayfa yer alır.

## İçerik sözlüğü

- Metinler `content/glossary.mjs` içinde. `TERMS` maddelerin sırasını, bulundukları ürünleri ve (Türkçe) ilgili blog yazısını; `PRODUCT_TERMS` ürün sayfasındaki "Öne çıkan içerikler" maddelerinin hangi sözlük maddesine bağlanacağını belirler.
- Adresler: `/icerik-sozlugu/`, `/en/ingredient-glossary/`, `/de/inhaltsstoff-lexikon/`, `/pt/glossario-de-ingredientes/`, `/ar/ingredient-glossary/`, `/ru/ingredient-glossary/`. Altbilgide ve ürün sayfalarında bağlantısı vardır; her madde `#pdrn` gibi bir çapayla açılabilir.
- Tıbbi iddia yazmayın ("görünümünü destekler, yardımcı olur" gibi ifadeler kullanın).

## Blog (Türkçe ve İngilizce)

- Türkçe yazılar `content/blog-tr.mjs`, İngilizce yazılar `content/blog-en.mjs` içinde. Yeni yazı için `POSTS` listesine bir nesne ekleyin, sonra `node tools/build.mjs`.
- İngilizce yazının `id` alanı, karşılığı olan Türkçe yazının slug'ıdır; iki sürüm hreflang ile bu kimlikle eşleşir. Diğer dillerde blog yoktur (`tools/build.mjs` içindeki `BLOGS`).
- Adresler: `/blog/<slug>/` ve `/en/blog/<slug>/`. Yazılar sitemap'e, ilgili ürün sayfalarına ("İlgili yazılar") ve menüye otomatik eklenir; her yazıda BlogPosting (Article) yapısal verisi vardır.
- Kozmetik mevzuatı: "tedavi eder, iyileştirir" gibi tıbbi iddialar yerine "görünümünü destekler, yardımcı olur" kullanın.

## SEO

- `llms.txt` (yapay zekâ asistanları için site özeti) `node tools/build.mjs` ile içerikten üretilir; elle düzenlemeyin.

- Sayfa başlıkları ve meta açıklamaları: `content/seo.mjs` (başlık ~60, açıklama ~155 karakter). Burada olmayan sayfa otomatik başlık alır.
- Google Search Console: `content/shared.mjs` içindeki `GSC_VERIFICATION` değerine Search Console'un verdiği doğrulama kodunu yazın, sonra `node tools/build.mjs`.
- Yeni ürün görseli eklediğinizde önce `python3 tools/kucuk-gorseller.py` (mobil ve küçük boyutlar), sonra `node tools/build.mjs` çalıştırın.
- SSS sorularının ilgili ürün bağlantıları: `content/shared.mjs` içindeki `FAQ_PRODUCTS` (soru sırasıyla).

Önemli: `ai-yz-panel.the-liva.com` DNS kaydı başka bir sistem tarafından kullanılıyor, değiştirmeyin.

## "Hangi ürün bana uygun?" testi

- 5 soruluk test; metinler ve puanlar `content/quiz.mjs` içinde (`SCORES`: her seçeneğin ürünlere verdiği puan, son soru kaç ürün önerileceğini belirler). Çalışan kod `assets/js/quiz.js`, stil `assets/css/quiz.css` (yalnızca test sayfasında yüklenir).
- Adresler: `/hangi-urun-bana-uygun/`, `/en/product-quiz/`, `/de/produkt-test/`, `/pt/qual-produto/`, `/ar/product-quiz/`, `/ru/product-quiz/`. Ana sayfadaki ürünler bölümünden ve her ürün sayfasından bağlantı verilir.
- Sonuçta Retinal Shot önerilirse kullanım/hamilelik notu, hassas cilt seçilirse deneme notu, her zaman "tıbbi değerlendirme değildir" notu gösterilir.

## Müşteri yorumları

- Yorumlar ve Trendyol puanları `content/reviews.mjs` içinde. Ana sayfada her ürünün ilk yorumu, ürün sayfasında o ürünün tüm yorumları ve Trendyol ortalama puanı görünür.
- Yalnızca gerçek alıcı yorumları eklenir; Türkçe metin Trendyol'daki yazımın aynısıdır, diğer diller çeviridir ("Türkçeden çevrildi" notuyla). Tıbbi iddia içeren yorumlar seçilmez.
- Puanları güncellerken `RATINGS` ve `RATINGS_DATE` birlikte değiştirilir. Trendyol'a bağlantı verilmez; yorumlar başka siteden alındığı için yapısal veri (Review) eklenmez.

## Instagram akışı (ana sayfa)

- Ana sayfada yorumlardan sonra son 6 Instagram gönderisi kare ızgarada görünür; her biri Instagram'daki gönderiye açılır. Metinler `content/instagram.mjs` içinde.
- Gönderiler [Behold](https://behold.so) ücretsiz planındaki JSON feed'den alınır. Feed adresini `content/instagram.mjs` içindeki `FEED` değerine yazın.
- `.github/workflows/instagram.yml` her gün gönderileri indirir (`node tools/instagram.mjs`), görselleri `assets/img/instagram/` altına kaydeder, siteyi yeniden üretir ve değişiklik varsa commit eder. GitHub'da Actions sekmesinden "Run workflow" ile elle de çalıştırılabilir.
- Görseller siteye kopyalandığı için ziyaretçiler Instagram'a veya Behold'a bağlanmaz (çerez yok, hızlı) ve Behold'un aylık görüntülenme sınırı yalnızca günlük indirme kadar kullanılır.
- `FEED` boşsa ya da gönderi yoksa bölüm görünmez.
