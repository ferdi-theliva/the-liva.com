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

## Blog (yalnızca Türkçe)

- Yazılar `content/blog-tr.mjs` içinde. Yeni yazı için `POSTS` listesine bir nesne ekleyin, sonra `node tools/build.mjs`.
- Adresler: `/blog/` ve `/blog/<slug>/`. Yazılar sitemap'e, ilgili ürün sayfalarına ("İlgili yazılar") ve menüye otomatik eklenir; her yazıda BlogPosting (Article) yapısal verisi vardır.
- Kozmetik mevzuatı: "tedavi eder, iyileştirir" gibi tıbbi iddialar yerine "görünümünü destekler, yardımcı olur" kullanın.

## SEO

- Sayfa başlıkları ve meta açıklamaları: `content/seo.mjs` (başlık ~60, açıklama ~155 karakter). Burada olmayan sayfa otomatik başlık alır.
- Google Search Console: `content/shared.mjs` içindeki `GSC_VERIFICATION` değerine Search Console'un verdiği doğrulama kodunu yazın, sonra `node tools/build.mjs`.
- Yeni ürün görseli eklediğinizde önce `python3 tools/kucuk-gorseller.py` (mobil ve küçük boyutlar), sonra `node tools/build.mjs` çalıştırın.
- SSS sorularının ilgili ürün bağlantıları: `content/shared.mjs` içindeki `FAQ_PRODUCTS` (soru sırasıyla).

Önemli: `ai-yz-panel.the-liva.com` DNS kaydı başka bir sistem tarafından kullanılıyor, değiştirmeyin.

## E-posta bülteni (Brevo)

- Form her sayfanın altında, footer'ın üstünde yer alır. Metinler (6 dil, KVKK onay ve aydınlatma notu) `content/newsletter.mjs` içinde.
- Servis: Brevo ücretsiz plan. Brevo'da form oluşturup (Double opt-in açık) verilen `…sibforms.com/serve/…` adresini `NEWSLETTER.ACTION` alanına yazın ve `node tools/build.mjs` çalıştırın. Adres boşken form gösterilmez.
- Önizleme için: `NEWSLETTER_ACTION=https://ornek.sibforms.com/serve/TEST node tools/build.mjs` (commit etmeden önce normal üretimi tekrar çalıştırın).
