// Blog yazıları (yalnızca Türkçe). Adres: /blog/<slug>/
// Yeni yazı eklemek için listeye bir nesne ekleyin ve `node tools/build.mjs` çalıştırın.
// - title: sayfadaki başlık (H1)
// - seoTitle: arama sonucunda görünen başlık (~60 karakter)
// - description: arama sonucundaki açıklama (~155 karakter), blog listesinde özet olarak da kullanılır
// - date / updated: YYYY-AA-GG
// - products: yazının sonunda gösterilecek ürünler (shared.mjs içindeki ürün id'leri)
// - image: paylaşım ve liste görseli (/assets/img/... yolu)
// - body: yazının HTML içeriği. Ürün bağlantıları /urun/<id>/ biçimindedir.
// Kozmetik mevzuatı: tedavi eder / iyileştirir gibi tıbbi iddialar kullanmayın;
// "görünümünü destekler, yardımcı olur" gibi ifadeler tercih edin.

export const BLOG = {
  title: "Blog",
  eyebrow: "Cilt bakım rehberi",
  h1: "Cilt bakımı blogu",
  lead: "Retinal, PDRN ve günlük bakım rutini hakkında sade ve anlaşılır rehberler.",
  seoTitle: "Cilt Bakımı Blogu: Retinal ve PDRN Rehberleri | The Liva",
  description: "Retinal nedir, PDRN ne işe yarar, retinal ile retinol farkı nedir? The Liva cilt bakım rehberlerinde içerikleri ve doğru kullanımı öğrenin.",
  readMore: "Yazıyı oku",
  published: "Yayın tarihi",
  minRead: "dk okuma",
  related: "Yazıda geçen ürünler",
  allPosts: "Tüm yazılar",
  relatedPosts: "İlgili yazılar",
  morePosts: "Diğer yazılar",
  disclaimer: "Bu yazı genel bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. Cilt rahatsızlığınız varsa, hamilelik veya emzirme dönemindeyseniz ürün kullanmadan önce doktorunuza danışın."
};

export const POSTS = [
  {
    slug: "retinal-nedir-nasil-kullanilir",
    title: "Retinal nedir, nasıl kullanılır?",
    seoTitle: "Retinal Nedir, Nasıl Kullanılır? Başlangıç Rehberi | The Liva",
    description: "Retinal (retinaldehit) nedir, cilt bakımında ne işe yarar, retinal krem nasıl ve ne sıklıkla kullanılır? Yeni başlayanlar için adım adım rehber.",
    date: "2026-12-04",
    products: ["retinal-shot", "pdrn-400"],
    image: "/assets/img/products/retinal-shot/1.webp",
    body: `
<p>Retinal, A vitamini ailesinden (retinoidler) bir cilt bakım içeriğidir. Son yıllarda gece kremlerinde ve serumlarda sıkça görülmeye başlandı. Bu yazıda retinalin ne olduğunu, cilt bakımında hangi amaçla kullanıldığını ve rutininize nasıl ekleyebileceğinizi anlatıyoruz.</p>

<h2>Retinal nedir?</h2>
<p>Retinalin tam adı <strong>retinaldehit</strong>tir. Cilt bakım ürünlerinde kullanılan retinoidler, ciltte birkaç adımda <em>retinoik asit</em> adı verilen forma dönüşür. Bu dönüşüm zincirinde retinol bir basamak geride, retinal ise retinoik asite bir adım uzaklıktadır. Bu nedenle retinal, retinol ailesinin "bir adım ileride" olan üyesi olarak tanımlanır.</p>
<p>Ambalaj üzerindeki içerik listesinde (INCI) genellikle <strong>Retinal</strong> veya <strong>Retinaldehyde</strong> olarak yazılır.</p>

<h2>Retinal cilt bakımında ne işe yarar?</h2>
<p>Retinal içeren bakım ürünleri, düzenli kullanıldığında şu konularda destek olmak için tercih edilir:</p>
<ul>
  <li>Cilt yüzeyinin daha pürüzsüz görünmesine yardımcı olmak</li>
  <li>İnce çizgilerin görünümünü azaltmaya yardımcı olmak</li>
  <li>Daha sıkı ve dengeli bir cilt görünümünü desteklemek</li>
  <li>Ton eşitsizliklerinin görünümünü dengelemeye katkı sağlamak</li>
</ul>
<p>Sonuçlar cilt tipine, kullanım sıklığına ve süresine göre kişiden kişiye değişir. Retinoidlerde düzenlilik, yüksek sıklıktan daha önemlidir.</p>

<h2>Retinal nasıl kullanılır?</h2>
<ol>
  <li><strong>Akşam kullanın.</strong> Retinoidler ışığa duyarlı içeriklerdir, bu yüzden gece bakımında kullanılır.</li>
  <li><strong>Temiz ve kuru cilde uygulayın.</strong> Yüzünüzü yıkayıp kuruladıktan sonra nohut büyüklüğünde bir miktar yeterlidir.</li>
  <li><strong>Yavaş başlayın.</strong> İlk haftalarda haftada 2-3 akşam kullanın. Cildiniz alıştıkça sıklığı artırabilirsiniz.</li>
  <li><strong>Hassas bölgelerden uzak durun.</strong> Göz çevresine, dudak kenarlarına ve burun kanatlarına sürmeyin.</li>
  <li><strong>Nemlendirmeyi ihmal etmeyin.</strong> Retinal kullanmadığınız akşamlarda nem odaklı bir krem tercih edebilirsiniz.</li>
  <li><strong>Gündüz güneş koruyucu kullanın.</strong> Retinal kullandığınız dönemde her sabah güneş koruyucu sürmek rutinin vazgeçilmez adımıdır.</li>
</ol>

<h2>İlk haftalarda nelere dikkat etmeli?</h2>
<p>Retinoidlere yeni başlayan bazı kişilerde ilk haftalarda hafif kuruluk, gerginlik veya pullanma görülebilir. Bu durumda kullanım sıklığını azaltın ve nemlendirmeyi artırın. Belirgin kızarıklık, yanma veya tahriş olursa kullanımı bırakın.</p>
<p>Yeni bir ürünü ilk kez kullanmadan önce bilek iç kısmı gibi küçük bir alanda denemeniz önerilir. Hamilelik ve emzirme döneminde retinal içeren ürünlerin kullanılması genellikle önerilmez; bu dönemde doktorunuza danışın.</p>

<h2>Retinal başka ürünlerle birlikte kullanılır mı?</h2>
<p>Nem odaklı içerikler (hyaluronik asit, panthenol, PDRN gibi) retinal ile aynı rutinde rahatlıkla kullanılabilir ve cildin daha konforlu hissetmesine yardımcı olur. Aynı akşam AHA/BHA gibi asitlerle veya başka bir retinoidle birlikte kullanmak ise cildi zorlayabilir; bunları farklı akşamlara ayırmak daha uygundur.</p>
<p>Örnek bir akşam sıralaması: temizleme, nem veren bir serum veya ampul, ardından retinal krem. Ayrıntılı sıralama için <a href="/bakim-rutini/">bakım rutini</a> sayfamıza bakabilirsiniz.</p>

<h2>The Liva Retinal Shot</h2>
<p><a href="/urun/retinal-shot/">Retinal Shot</a>, %0.1 retinal, peptit kompleksi, %1 panthenol (B5) ve E vitamini içeren sıkılaştırıcı bir gece kremidir. Daha pürüzsüz, sıkı ve dengeli bir cilt görünümünü desteklemek için akşam rutininde kullanılır. Retinal kullanmadığınız akşamlarda nem odaklı <a href="/urun/pdrn-400/">PDRN 400</a> kremi tercih edebilirsiniz.</p>
`
  },
  {
    slug: "pdrn-nedir",
    title: "PDRN nedir? Cilt bakımında PDRN ne işe yarar?",
    seoTitle: "PDRN Nedir? Cilt Bakımında PDRN Ne İşe Yarar? | The Liva",
    description: "PDRN (polideoksiribonükleotid) nedir, nereden elde edilir, Sodium DNA ne demek? PDRN serum, krem ve ampullerin nasıl kullanıldığını öğrenin.",
    date: "2026-12-04",
    products: ["pdrn-ball-serum", "pdrn-400", "pdrn-glow-shot", "pdrn-glow-mist"],
    image: "/assets/img/products/pdrn-ball-serum/2.webp",
    body: `
<p>PDRN, özellikle Kore cilt bakımıyla birlikte popüler hale gelen ve artık serumlardan kremlere, yüz spreylerinden ampullere kadar birçok üründe görülen bir içerik. Peki PDRN tam olarak nedir ve cilt bakımında neden tercih ediliyor?</p>

<h2>PDRN nedir?</h2>
<p>PDRN, <strong>polideoksiribonükleotid</strong> kelimesinin kısaltmasıdır. DNA parçacıklarından oluşan bir moleküldür. Kozmetikte kullanılan PDRN geleneksel olarak somon gibi balıklardan elde edilir; son yıllarda bitkisel kaynaklı alternatifler de kullanılmaktadır.</p>
<p>Ürünlerin içerik listesinde (INCI) PDRN çoğunlukla <strong>Sodium DNA</strong> adıyla yer alır. Bitkisel kaynaklı olanlar ise "Phyto PDRN" olarak tanıtılabilir.</p>

<h2>Cilt bakımında PDRN ne işe yarar?</h2>
<p>PDRN içeren kozmetik ürünler genel olarak şu amaçlarla kullanılır:</p>
<ul>
  <li>Cildin nem dengesini desteklemek</li>
  <li>Daha dolgun, esnek ve canlı bir görünüme katkı sağlamak</li>
  <li>Cilt bariyerini desteklemek</li>
  <li>Yorgun ve ışıltısını kaybetmiş görünen ciltlerde daha aydınlık bir görünüm sunmak</li>
</ul>
<p>PDRN genellikle hyaluronik asit ve panthenol gibi nem veren içeriklerle birlikte formüle edilir. Bu sayede ürünler hem nem hem de "yenilenmiş görünüm" odaklı bir bakım sunar.</p>

<h2>Kozmetik PDRN ile klinik uygulamalar aynı şey mi?</h2>
<p>Hayır. PDRN'nin adını sıkça klinik uygulamalarda da duyabilirsiniz; ancak serum, krem veya sprey gibi kozmetik ürünler cilde sürülerek kullanılır ve amaçları cildin bakımı ve görünümüdür. Kozmetik bir PDRN ürününden klinik bir işlemin sonucunu beklemek doğru olmaz.</p>

<h2>PDRN kimler için uygundur?</h2>
<p>PDRN nem odaklı ve nazik bir içerik olarak bilinir; bu yüzden çoğu cilt tipinin rutinine kolayca eklenebilir. Özellikle kuru, nem ihtiyacı olan veya yorgun görünen ciltler için tercih edilir. Her yeni üründe olduğu gibi önce küçük bir alanda denemeniz önerilir. Balık kaynaklı içeriklere hassasiyetiniz varsa içerik listesini kontrol edin.</p>

<h2>PDRN nasıl kullanılır?</h2>
<p>PDRN ürünleri sabah ve akşam rutininde kullanılabilir. Genel kural, en hafif dokudan en yoğuna doğru uygulamaktır:</p>
<ol>
  <li>Yüz spreyi veya tonik</li>
  <li>Serum ya da ampul</li>
  <li>Krem</li>
  <li>Sabahları güneş koruyucu</li>
</ol>
<p>PDRN, retinal gibi aktif içeriklerle aynı rutinde kullanılabilir. Bu konuyu <a href="/blog/pdrn-ve-retinal-birlikte-kullanimi/">PDRN ve retinal birlikte nasıl kullanılır?</a> yazımızda ayrıntılı anlattık.</p>

<h2>The Liva PDRN ürünleri</h2>
<ul>
  <li><a href="/urun/pdrn-ball-serum/">PDRN Dual Bounce Ball Serum</a>: PDRN (Sodium DNA) ve somon yumurtası özü içeren çift fazlı, kapsüllü serum.</li>
  <li><a href="/urun/pdrn-400/">PDRN 400</a>: Phyto PDRN Panax 400.000 ppm, hyaluronik asit ve panthenol içeren yoğun nemlendirici krem.</li>
  <li><a href="/urun/pdrn-glow-shot/">PDRN 99% Glow Shot</a>: Tek kullanımlık, hijyenik ampullerde yoğun bakım serumu.</li>
  <li><a href="/urun/pdrn-glow-mist/">PDRN Glow Face Mist</a>: Gün içinde makyaj üzerine de uygulanabilen çift fazlı yüz spreyi.</li>
</ul>
`
  },
  {
    slug: "retinal-ve-retinol-farki",
    title: "Retinal ile retinol arasındaki fark nedir?",
    seoTitle: "Retinal ve Retinol Farkı: Hangisini Seçmeli? | The Liva",
    description: "Retinal ile retinol arasındaki fark nedir, hangisi daha güçlü, hangisi kime uygun? Retinoidlerin dönüşüm basamakları ve doğru seçim için rehber.",
    date: "2026-12-04",
    products: ["retinal-shot"],
    image: "/assets/img/products/retinal-shot/7.webp",
    body: `
<p>Retinol ve retinal isimleri birbirine çok benzer ve sık karıştırılır. İkisi de A vitamini ailesinden (retinoidler) gelir ve gece bakımında kullanılır. Aralarındaki temel fark, ciltte etkin forma ulaşmak için kaç adım gerektirdikleridir.</p>

<h2>Retinoidlerin dönüşüm basamakları</h2>
<p>Kozmetikte kullanılan retinoidler ciltte <em>retinoik asit</em> formuna dönüşerek etki gösterir. Bu dönüşüm basamak basamak gerçekleşir:</p>
<p class="post-steps"><span>Retinil esterler</span><span>Retinol</span><span>Retinal</span><span>Retinoik asit</span></p>
<p>Retinol, retinoik asite ulaşmak için iki dönüşüm adımına ihtiyaç duyar: önce retinale, sonra retinoik asite. Retinal ise zaten bu zincirin bir adım ilerisindedir ve tek adımda dönüşür.</p>

<h2>Retinal ile retinol karşılaştırması</h2>
<div class="table-wrap">
<table>
  <thead><tr><th></th><th>Retinol</th><th>Retinal</th></tr></thead>
  <tbody>
    <tr><th scope="row">INCI adı</th><td>Retinol</td><td>Retinal / Retinaldehyde</td></tr>
    <tr><th scope="row">Retinoik asite dönüşüm</th><td>İki adım</td><td>Tek adım</td></tr>
    <tr><th scope="row">Kullanım zamanı</th><td>Akşam</td><td>Akşam</td></tr>
    <tr><th scope="row">Başlangıç sıklığı</th><td>Haftada 2-3 akşam</td><td>Haftada 2-3 akşam</td></tr>
    <tr><th scope="row">Gündüz güneş koruyucu</th><td>Gerekli</td><td>Gerekli</td></tr>
  </tbody>
</table>
</div>

<h2>Retinal retinolden daha mı güçlü?</h2>
<p>Retinal, dönüşüm zincirinde bir adım ileride olduğu için retinole göre daha düşük oranlarda kullanılabilen bir içerik olarak değerlendirilir. Ancak "daha güçlü" olması herkes için daha iyi olduğu anlamına gelmez. Bir ürünün cildinize nasıl geleceği; içeriğin oranına, formülün geri kalanına ve cildinizin toleransına bağlıdır.</p>

<h2>Hangisini seçmeliyim?</h2>
<ul>
  <li><strong>Retinoidlere tamamen yeniyseniz:</strong> Hangisini seçerseniz seçin düşük sıklıkla başlayın. Nem destekleyici içeriklerle (panthenol, hyaluronik asit, peptitler) formüle edilmiş ürünler alışma sürecini daha konforlu hale getirebilir.</li>
  <li><strong>Bir süredir retinol kullanıyorsanız:</strong> Retinal, bir sonraki adım olarak düşünülebilir. Geçişte yine birkaç hafta düşük sıklıkla başlamanız önerilir.</li>
  <li><strong>Hassas bir cildiniz varsa:</strong> Ürünü önce küçük bir alanda deneyin ve kullanım sıklığını cildinizin tepkisine göre ayarlayın.</li>
</ul>

<h2>İkisi için de geçerli kurallar</h2>
<ul>
  <li>Akşam, temiz ve kuru cilde uygulayın.</li>
  <li>Aynı akşam birden fazla retinoid veya AHA/BHA asitleriyle birlikte kullanmayın.</li>
  <li>Gündüz mutlaka güneş koruyucu kullanın.</li>
  <li>Hamilelik ve emzirme döneminde retinoid kullanımı genellikle önerilmez; doktorunuza danışın.</li>
</ul>
<p>Retinal kullanımına dair adım adım rehber için <a href="/blog/retinal-nedir-nasil-kullanilir/">Retinal nedir, nasıl kullanılır?</a> yazımızı okuyabilirsiniz.</p>

<h2>The Liva Retinal Shot</h2>
<p><a href="/urun/retinal-shot/">Retinal Shot</a>, %0.1 retinalin yanında peptit kompleksi, %1 panthenol (B5) ve E vitamini içeren sıkılaştırıcı bir gece kremidir. Nem destekleyici içerikleri sayesinde retinal rutinine konforlu bir başlangıç yapmak isteyenler için tasarlanmıştır.</p>
`
  },
  {
    slug: "pdrn-ve-retinal-birlikte-kullanimi",
    title: "PDRN ve retinal birlikte nasıl kullanılır?",
    seoTitle: "PDRN ve Retinal Birlikte Kullanılır mı? Rutin Sırası | The Liva",
    description: "PDRN ve retinal aynı rutinde kullanılabilir mi, hangi sırayla sürülür? Sabah ve akşam için örnek cilt bakım rutini ve dikkat edilmesi gerekenler.",
    date: "2026-12-04",
    products: ["retinal-shot", "pdrn-glow-shot", "pdrn-ball-serum", "pdrn-glow-mist", "pdrn-400"],
    image: "/assets/img/products/pdrn-glow-shot/1.webp",
    body: `
<p>Retinal ve PDRN, son dönemin en çok konuşulan iki cilt bakım içeriği. Biri gece bakımının yenileyici yıldızı, diğeri nem ve canlı görünüm odaklı bir içerik. Peki ikisi aynı rutinde kullanılabilir mi?</p>

<h2>Kısa cevap: evet</h2>
<p>PDRN nem odaklı ve nazik bir içeriktir; retinal ise retinoid ailesinden aktif bir içeriktir. Bu iki içerik birbirini tamamlayacak şekilde aynı rutinde kullanılabilir. PDRN ürünlerinin sağladığı nem desteği, retinal kullanımında cildin daha konforlu hissetmesine yardımcı olabilir.</p>
<p>İçeriklerin ayrıntıları için <a href="/blog/pdrn-nedir/">PDRN nedir?</a> ve <a href="/blog/retinal-nedir-nasil-kullanilir/">Retinal nedir, nasıl kullanılır?</a> yazılarımıza göz atabilirsiniz.</p>

<h2>Uygulama sırası nasıl olmalı?</h2>
<p>Genel kural, en hafif ve sulu dokudan en yoğun dokuya doğru ilerlemektir. Retinal içeren krem, akşam rutininin son adımlarından biri olarak uygulanır.</p>

<h3>Sabah rutini</h3>
<ol>
  <li>Nazik bir temizleyiciyle yüzünüzü yıkayın.</li>
  <li><a href="/urun/pdrn-glow-mist/">PDRN Glow Face Mist</a>'i çalkalayıp 20-30 cm mesafeden püskürtün.</li>
  <li><a href="/urun/pdrn-ball-serum/">PDRN Dual Bounce Ball Serum</a>'dan birkaç damlayı masaj yaparak yedirin.</li>
  <li><a href="/urun/pdrn-400/">PDRN 400</a> kremi ince bir katman halinde uygulayın.</li>
  <li>Güneş koruyucu ile bitirin. Retinal kullandığınız dönemde bu adım zorunludur.</li>
</ol>

<h3>Akşam rutini (retinal akşamı)</h3>
<ol>
  <li>Makyajı ve günün kirini nazikçe temizleyin.</li>
  <li>Glow Face Mist ile cildinizi bir sonraki adıma hazırlayın.</li>
  <li><a href="/urun/pdrn-glow-shot/">PDRN 99% Glow Shot</a> ampulünün tamamını yüz ve boynunuza uygulayın ve emilmesini bekleyin.</li>
  <li><a href="/urun/retinal-shot/">Retinal Shot</a>'ı nohut büyüklüğünde bir miktarla uygulayın.</li>
</ol>

<h3>Akşam rutini (retinal olmayan akşamlar)</h3>
<p>Retinal kullanmadığınız akşamlarda son adımda Retinal Shot yerine PDRN 400 kremi kullanın. Böylece cildiniz retinal akşamları arasında nem odaklı bir bakım alır.</p>

<h2>Haftalık örnek plan</h2>
<p>Retinale yeni başlıyorsanız şöyle bir plan izleyebilirsiniz:</p>
<ul>
  <li><strong>1-2. hafta:</strong> Haftada 2 akşam Retinal Shot, diğer akşamlar PDRN 400.</li>
  <li><strong>3-4. hafta:</strong> Cildiniz rahatsa haftada 3 akşam Retinal Shot.</li>
  <li><strong>Sonrası:</strong> Cildinizin toleransına göre gün aşırı veya daha sık.</li>
</ul>
<p>Kuruluk veya gerginlik hissederseniz sıklığı azaltın; belirgin kızarıklık veya tahriş olursa kullanımı bırakın.</p>

<h2>Dikkat edilmesi gerekenler</h2>
<ul>
  <li>Retinal kullandığınız akşam AHA/BHA gibi asitleri veya başka bir retinoidi kullanmayın.</li>
  <li>Göz çevresi ve dudak kenarlarına retinal sürmeyin.</li>
  <li>Yeni bir ürünü önce küçük bir alanda deneyin.</li>
  <li>Hamilelik ve emzirme döneminde retinal kullanmadan önce doktorunuza danışın.</li>
</ul>
<p>Tüm adımları görsellerle görmek için <a href="/bakim-rutini/">The Liva bakım rutini</a> sayfasına göz atabilirsiniz.</p>
`
  }
];
