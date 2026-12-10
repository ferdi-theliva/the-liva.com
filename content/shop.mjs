// Satış: iyzico Link ödeme bağlantıları, fiyat ve yasal sayfalar.
//
// Ödeme iyzico'nun kendi güvenli sayfasında alınır (iyzico Link). Sitede sunucu ve
// API anahtarı yoktur; buraya yalnızca herkese açık ödeme bağlantıları yazılır.
// iyzico üye iş yeri paneli > iyzico Link bölümünde her ürünün "Linki Kopyala" adresini
// aşağıya yapıştırın. Bağlantı boşsa o ürünün sayfasında "Satın al" düğmesi çıkmaz.

export const BUY_LINKS = {
  "retinal-shot": "",
  "pdrn-400": "",
  "pdrn-ball-serum": "",
  "pdrn-glow-mist": "",
  "pdrn-glow-shot": ""
};

// KDV dahil satış fiyatı (TL). Ürün sayfasında ve Google ürün bilgisinde gösterilir.
export const PRICES = {
  "retinal-shot": 499,
  "pdrn-400": 499,
  "pdrn-ball-serum": 499,
  "pdrn-glow-mist": 499,
  "pdrn-glow-shot": 499
};

// Satıcı bilgileri (yasal sayfalarda kullanılır).
export const SELLER = {
  name: "VİVASCO GIDA TİCARET A.Ş.",
  brand: "The Liva",
  address: "Oruç Reis Mah. Vadi Cad. İstanbul Ticaret Sarayı No:108 İç Kapı No:66 Esenler / İstanbul, Türkiye",
  taxNo: "9251250263",
  phone: "", // Boşsa yazılmaz.
  email: "info@the-liva.com"
};

// Kargoya veriliş süresi (iş günü). Boşsa yalnızca yasal üst sınır (30 gün) yazılır.
export const SHIP_DAYS = "";

export const LEGAL_DATE = "2026-12-10";

// Düğme ve kısa metinler (her dil).
export const SHOP_UI = {
  tr: { buy: "Satın al", price: "Fiyat", vat: "KDV dahil", ship: "Ücretsiz kargo", secure: "Ödeme iyzico güvencesiyle alınır.", legal: "Yasal bilgiler" },
  en: { buy: "Buy now", price: "Price", vat: "VAT included", ship: "Free shipping in Türkiye", secure: "Secure payment by iyzico.", legal: "Legal information" },
  de: { buy: "Jetzt kaufen", price: "Preis", vat: "inkl. MwSt.", ship: "Kostenloser Versand in der Türkei", secure: "Sichere Zahlung über iyzico.", legal: "Rechtliche Hinweise" },
  pt: { buy: "Comprar", price: "Preço", vat: "impostos incluídos", ship: "Frete grátis na Turquia", secure: "Pagamento seguro via iyzico.", legal: "Informações legais" },
  ar: { buy: "اشترِ الآن", price: "السعر", vat: "شامل الضريبة", ship: "شحن مجاني داخل تركيا", secure: "دفع آمن عبر iyzico.", legal: "معلومات قانونية" },
  ru: { buy: "Купить", price: "Цена", vat: "НДС включён", ship: "Бесплатная доставка по Турции", secure: "Безопасная оплата через iyzico.", legal: "Правовая информация" }
};

// Yasal sayfalar yalnızca Türkçe ve İngilizce yayınlanır; diğer diller İngilizce sürüme bağlanır.
// Metinlerde {seller}, {address}, {taxNo}, {email}, {contact}, {shipping} yer tutucuları doldurulur.
export const LEGAL_LANGS = ["tr", "en"];

export const LEGAL = {
  tr: {
    note: "Son güncelleme",
    pages: {
      sales: {
        slug: "mesafeli-satis-sozlesmesi",
        title: "Ön Bilgilendirme Formu ve Mesafeli Satış Sözleşmesi",
        nav: "Mesafeli satış sözleşmesi",
        description: "The Liva internet sitesinden yapılan alışverişler için ön bilgilendirme formu ve mesafeli satış sözleşmesi.",
        body: `
<h2>1. Taraflar</h2>
<p><strong>Satıcı:</strong> {seller}<br>Adres: {address}<br>Vergi no: {taxNo}<br>{contact}</p>
<p><strong>Alıcı:</strong> the-liva.com üzerinden sipariş veren ve ödeme sayfasında ad, soyad, adres ve iletişim bilgilerini bildiren kişi.</p>
<h2>2. Konu</h2>
<p>Bu sözleşme, Alıcının the-liva.com üzerinden sipariş verdiği ürünlerin satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerini, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümlerine göre düzenler. Alıcı, siparişi onaylamadan önce bu ön bilgilendirmeyi okuduğunu kabul eder.</p>
<h2>3. Ürün, fiyat ve ödeme</h2>
<p>Ürünün adı, temel özellikleri, adedi ve KDV dahil satış fiyatı ürün sayfasında ve ödeme sayfasında gösterilir. Kargo ücreti alınmaz. Ödeme, iyzico (iyzi Ödeme ve Elektronik Para Hizmetleri A.Ş.) güvenli ödeme sayfası üzerinden kredi kartı veya banka kartı ile tek çekim olarak yapılır. Kart bilgileri Satıcı tarafından görülmez ve saklanmaz.</p>
<h2>4. Teslimat</h2>
<p>Ürün, ödeme sayfasında bildirilen teslimat adresine kargo ile gönderilir. {shipping} Teslimatın gecikmesi hâlinde Alıcı bilgilendirilir. Ürünün stokta bulunmaması gibi nedenlerle siparişin yerine getirilememesi hâlinde ödenen tutar 14 gün içinde iade edilir.</p>
<h2>5. Cayma hakkı</h2>
<p>Alıcı, ürünü teslim aldığı günden itibaren 14 gün içinde herhangi bir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi {email} adresine yazılı olarak yapılır. Ürün, cayma bildiriminden itibaren 10 gün içinde Satıcıya geri gönderilir. Satıcı, cayma bildiriminin kendisine ulaştığı tarihten itibaren 14 gün içinde ödenen tutarı, ödemede kullanılan yönteme uygun şekilde iade eder.</p>
<p><strong>Cayma hakkının kullanılamayacağı durumlar:</strong> Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesi uyarınca, teslimden sonra ambalajı, bandı, mührü veya paketi açılmış olan ve sağlık ve hijyen açısından iadesi uygun olmayan kozmetik ürünlerde cayma hakkı kullanılamaz. Ambalajı açılmamış ve kullanılmamış ürünlerde cayma hakkı geçerlidir.</p>
<p>Ayrıntılar için <a href="{returnsUrl}">İade ve Cayma Koşulları</a> sayfasına bakabilirsiniz.</p>
<h2>6. Ayıplı ürün</h2>
<p>Teslim edilen ürün hasarlı, eksik veya ayıplı ise Alıcı, 6502 sayılı Kanun'un 11. maddesinde sayılan seçimlik haklarını kullanabilir. Bu durumda kargo masrafları Satıcıya aittir. Hasarlı teslimatlarda kargo görevlisine tutanak tutturulması önerilir.</p>
<h2>7. Şikâyet ve uyuşmazlık</h2>
<p>Talep ve şikâyetler için {email} adresine yazabilirsiniz. Uyuşmazlık hâlinde, Ticaret Bakanlığınca her yıl ilan edilen parasal sınırlar dahilinde Alıcının veya Satıcının yerleşim yerindeki Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.</p>
<h2>8. Yürürlük</h2>
<p>Alıcı, ödeme sayfasında siparişi onayladığında bu sözleşmenin tüm koşullarını kabul etmiş sayılır. Sözleşme, siparişin onaylandığı tarihte yürürlüğe girer.</p>`
      },
      returns: {
        slug: "iade-ve-cayma",
        title: "İade ve Cayma Koşulları",
        nav: "İade ve cayma",
        description: "The Liva siparişlerinde iade, cayma hakkı ve para iadesi koşulları.",
        body: `
<h2>14 gün içinde cayma hakkı</h2>
<p>Siparişinizi teslim aldığınız günden itibaren 14 gün içinde gerekçe göstermeden iade edebilirsiniz.</p>
<h2>Hangi ürünler iade edilebilir?</h2>
<p>Ambalajı, bandı veya koruma kapağı açılmamış, kullanılmamış ve yeniden satılabilir durumdaki ürünler iade edilebilir. Kozmetik ürünler sağlık ve hijyen açısından, ambalajı açıldıktan veya kullanıldıktan sonra iade alınamaz (Mesafeli Sözleşmeler Yönetmeliği md. 15).</p>
<h2>Nasıl iade ederim?</h2>
<p>1. {email} adresine sipariş bilgileriniz (ad, soyad, sipariş tarihi) ile birlikte iade talebinizi yazın.<br>2. Size iletilecek kargo bilgisiyle ürünü, bildiriminizden itibaren 10 gün içinde faturası ve orijinal ambalajıyla birlikte gönderin.<br>3. Ürün bize ulaşıp kontrol edildikten sonra ödemeniz, cayma bildiriminizden itibaren en geç 14 gün içinde kartınıza iade edilir. Tutarın hesabınıza yansıma süresi bankanıza bağlıdır.</p>
<h2>Hasarlı veya hatalı ürün</h2>
<p>Ürün size hasarlı, eksik ya da hatalı ulaştıysa, teslimattan sonra en kısa sürede fotoğrafla birlikte {email} adresine bildirin. Değişim veya iade masrafları bize aittir.</p>
<h2>Satıcı</h2>
<p>{seller}, {address}. Vergi no: {taxNo}. {contact}</p>`
      },
      privacy: {
        slug: "kvkk-aydinlatma-metni",
        title: "KVKK Aydınlatma Metni ve Gizlilik Politikası",
        nav: "KVKK ve gizlilik",
        description: "The Liva internet sitesi ve siparişler kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
        body: `
<h2>Veri sorumlusu</h2>
<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu {seller}'dir. Adres: {address}. {contact}</p>
<h2>Hangi verileri işliyoruz?</h2>
<p><strong>Sipariş verdiğinizde:</strong> ad, soyad, teslimat ve fatura adresi, telefon, e-posta, sipariş ve ödeme işlem bilgileri. Kart bilgileriniz iyzico tarafından işlenir; bu bilgiler bize iletilmez ve tarafımızca saklanmaz.<br><strong>Bize yazdığınızda:</strong> e-posta adresiniz ve mesajınızın içeriği.<br><strong>Siteyi gezerken:</strong> Site, çerez kullanmayan Cloudflare Web Analytics ile anonim ziyaret istatistikleri toplar; sizi tanımlayan bir bilgi kaydedilmez.</p>
<h2>Amaçlar ve hukuki sebepler</h2>
<p>Verileriniz; siparişinizin alınması, ödemenin tahsili, ürünün teslimi, fatura düzenlenmesi, iade ve şikâyet süreçlerinin yürütülmesi ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla, KVKK md. 5/2 (c) sözleşmenin kurulması ve ifası, (ç) hukuki yükümlülük ve (f) meşru menfaat hukuki sebeplerine dayanılarak işlenir.</p>
<h2>Kimlerle paylaşılır?</h2>
<p>Verileriniz yalnızca bu amaçlarla sınırlı olarak; ödeme kuruluşu iyzico, teslimatı yapan kargo şirketi, muhasebe ve e-fatura hizmet sağlayıcıları ve talep hâlinde yetkili kamu kurumlarıyla paylaşılır. Ödeme ve site altyapısı hizmet sağlayıcılarının sunucuları yurt dışında bulunabilir.</p>
<h2>Saklama süresi</h2>
<p>Sipariş ve fatura kayıtları ilgili mevzuatta öngörülen süreler (ör. Vergi Usul Kanunu ve Türk Ticaret Kanunu uyarınca 10 yıl) boyunca saklanır, süre sonunda silinir veya anonim hâle getirilir.</p>
<h2>Haklarınız</h2>
<p>KVKK md. 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı kişileri öğrenme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı {email} adresine iletebilirsiniz; en geç 30 gün içinde yanıtlanır.</p>`
      }
    }
  },
  en: {
    note: "Last updated",
    pages: {
      sales: {
        slug: "distance-sales-agreement",
        title: "Pre-Information Form and Distance Sales Agreement",
        nav: "Distance sales agreement",
        description: "Pre-information form and distance sales agreement for purchases on the The Liva website.",
        body: `
<p><em>This is a translation for information. The Turkish version is the binding text.</em></p>
<h2>1. Parties</h2>
<p><strong>Seller:</strong> {seller}<br>Address: {address}<br>Tax no: {taxNo}<br>{contact}</p>
<p><strong>Buyer:</strong> the person who places an order on the-liva.com and provides their name, address and contact details on the payment page.</p>
<h2>2. Subject</h2>
<p>This agreement sets out the rights and obligations of the parties for the sale and delivery of products ordered on the-liva.com, under Turkish Consumer Protection Law No. 6502 and the Distance Contracts Regulation. By confirming the order, the Buyer accepts having read this pre-information.</p>
<h2>3. Product, price and payment</h2>
<p>The product name, main features, quantity and price including VAT are shown on the product page and on the payment page. No shipping fee is charged. Payment is made in a single installment by credit or debit card on the secure payment page of iyzico (iyzi Ödeme ve Elektronik Para Hizmetleri A.Ş.). Card details are not seen or stored by the Seller.</p>
<h2>4. Delivery</h2>
<p>The product is shipped by courier to the delivery address given on the payment page. {shipping} If an order cannot be fulfilled, for example because the product is out of stock, the amount paid is refunded within 14 days.</p>
<h2>5. Right of withdrawal</h2>
<p>The Buyer may withdraw from the agreement within 14 days of receiving the product, without giving a reason and without penalty, by writing to {email}. The product must be sent back within 10 days of the withdrawal notice. The Seller refunds the amount paid within 14 days of receiving the notice, using the original payment method.</p>
<p><strong>Exceptions:</strong> Under Article 15 of the Distance Contracts Regulation, the right of withdrawal does not apply to cosmetic products whose packaging, seal or tape has been opened after delivery and which cannot be returned for health and hygiene reasons. Unopened, unused products may be returned.</p>
<p>See <a href="{returnsUrl}">Returns and Withdrawal</a> for details.</p>
<h2>6. Defective products</h2>
<p>If a delivered product is damaged, incomplete or defective, the Buyer may use the rights listed in Article 11 of Law No. 6502. Shipping costs are borne by the Seller.</p>
<h2>7. Complaints and disputes</h2>
<p>Requests and complaints can be sent to {email}. Disputes are handled by the Consumer Arbitration Committees and Consumer Courts in Türkiye within the monetary limits announced each year by the Ministry of Trade.</p>
<h2>8. Entry into force</h2>
<p>By confirming the order on the payment page, the Buyer accepts all terms of this agreement. It enters into force on the date the order is confirmed.</p>`
      },
      returns: {
        slug: "returns",
        title: "Returns and Withdrawal",
        nav: "Returns",
        description: "Returns, right of withdrawal and refunds for The Liva orders.",
        body: `
<p><em>This is a translation for information. The Turkish version is the binding text.</em></p>
<h2>14-day right of withdrawal</h2>
<p>You may return your order without giving a reason within 14 days of receiving it.</p>
<h2>Which products can be returned?</h2>
<p>Products whose packaging, seal or protective cap has not been opened, that are unused and in resalable condition. For health and hygiene reasons, cosmetic products cannot be returned once opened or used (Distance Contracts Regulation, Art. 15).</p>
<h2>How do I return?</h2>
<p>1. Email your return request with your order details (name, order date) to {email}.<br>2. Using the shipping details we send you, ship the product with its invoice and original packaging within 10 days of your notice.<br>3. Once the product arrives and is checked, your payment is refunded to your card within 14 days of your withdrawal notice. How long it takes to appear depends on your bank.</p>
<h2>Damaged or wrong product</h2>
<p>If your product arrives damaged, incomplete or wrong, email {email} with a photo as soon as possible after delivery. We cover the costs of exchange or return.</p>
<h2>Seller</h2>
<p>{seller}, {address}. Tax no: {taxNo}. {contact}</p>`
      },
      privacy: {
        slug: "privacy-policy",
        title: "Privacy Policy and Personal Data Notice",
        nav: "Privacy",
        description: "How personal data is processed on the The Liva website and for orders.",
        body: `
<p><em>This is a translation for information. The Turkish version is the binding text.</em></p>
<h2>Data controller</h2>
<p>Under Turkish Personal Data Protection Law No. 6698 (KVKK), the data controller is {seller}. Address: {address}. {contact}</p>
<h2>What data we process</h2>
<p><strong>When you order:</strong> name, delivery and billing address, phone, email, order and payment transaction details. Your card details are processed by iyzico; they are not passed to us and we do not store them.<br><strong>When you write to us:</strong> your email address and the content of your message.<br><strong>When you browse:</strong> the site collects anonymous visit statistics with Cloudflare Web Analytics, which uses no cookies and records nothing that identifies you.</p>
<h2>Purposes and legal grounds</h2>
<p>We process your data to take your order, collect payment, deliver the product, issue invoices, handle returns and complaints, and meet legal obligations, based on KVKK Art. 5/2 (c) performance of a contract, (ç) legal obligation and (f) legitimate interest.</p>
<h2>Who we share it with</h2>
<p>Only for these purposes: the payment institution iyzico, the courier company, accounting and e-invoice service providers, and public authorities when legally required. Servers of payment and site infrastructure providers may be located outside Türkiye.</p>
<h2>Retention</h2>
<p>Order and invoice records are kept for the periods required by law (e.g. 10 years under Turkish tax and commercial law), then deleted or anonymised.</p>
<h2>Your rights</h2>
<p>Under KVKK Art. 11 you may ask whether your data is processed, request information, correction or deletion, learn who it was shared with, object, and claim compensation for damage. Send requests to {email}; we reply within 30 days.</p>`
      }
    }
  }
};

// Diğer dillerde altbilgideki yasal bağlantıların adları (İngilizce sayfalara gider).
export const LEGAL_NAV = {
  de: { sales: "Fernabsatzvertrag", returns: "Rückgabe", privacy: "Datenschutz" },
  pt: { sales: "Contrato de venda à distância", returns: "Devoluções", privacy: "Privacidade" },
  ar: { sales: "عقد البيع عن بُعد", returns: "الإرجاع", privacy: "الخصوصية" },
  ru: { sales: "Договор дистанционной продажи", returns: "Возврат", privacy: "Конфиденциальность" }
};
