// Müşteri yorumları. Kaynak: The Liva'nın Trendyol ürün sayfalarındaki gerçek alıcı yorumları.
// Kurallar:
//   - Yorum uydurmayın, kısaltmayın, anlamını değiştirmeyin. "tr" metni Trendyol'daki yazımın aynısıdır.
//   - Diğer diller çeviridir; sitede "Türkçeden çevrildi" notuyla gösterilir.
//   - Ad, Trendyol'da göründüğü gibi yalnızca baş harflerle yazılır (gizli adlar için name: "").
//   - "tedavi etti, lekeyi bitirdi" gibi tıbbi iddia içeren yorumları seçmeyin.
//   - Puan ve değerlendirme sayısı RATINGS_DATE tarihinde Trendyol'dan okunmuştur; güncellerken tarihi de değiştirin.
// Sitede Trendyol'a bağlantı verilmez, yalnızca kaynak adı yazılır.
// Not: Bu yorumlar başka bir siteden alındığı için yapısal veri (Review/AggregateRating) eklenmez; Google buna izin vermez.

export const RATINGS_DATE = "2026-12-07";

// Ürün başına Trendyol ortalama puanı ve değerlendirme sayısı.
export const RATINGS = {
  "retinal-shot": { rating: 4.2, count: 2462 },
  "pdrn-400": { rating: 4.3, count: 1502 },
  "pdrn-ball-serum": { rating: 4.2, count: 1093 },
  "pdrn-glow-mist": { rating: 4.4, count: 901 },
  "pdrn-glow-shot": { rating: 4.5, count: 318 }
};

// Ana sayfada her ürünün ilk yorumu gösterilir; ürün sayfasında o ürünün tüm yorumları.
export const REVIEWS = [
  {
    product: "retinal-shot", name: "D. M. K.", date: "2025-12-14",
    tr: "bu kreme bayılıyorum, resmen bir yenilenme yarattı, gece rutinimde haftada en az 3 kez kullanıyorum",
    en: "I love this cream, it truly brought a sense of renewal. I use it at least 3 times a week in my night routine.",
    de: "Ich liebe diese Creme, sie hat sich wirklich wie eine Erneuerung angefühlt. Ich verwende sie mindestens 3-mal pro Woche in meiner Abendroutine.",
    pt: "Eu amo este creme, trouxe mesmo uma sensação de renovação. Uso pelo menos 3 vezes por semana na minha rotina da noite.",
    ar: "أعشق هذا الكريم، لقد منحني إحساسًا حقيقيًا بالتجدد. أستخدمه 3 مرات أسبوعيًا على الأقل في روتيني الليلي.",
    ru: "Обожаю этот крем, он правда подарил ощущение обновления. Использую его в вечернем уходе минимум 3 раза в неделю."
  },
  {
    product: "retinal-shot", name: "", date: "2025-12-16",
    tr: "gece kullanıyorum cildimin daha sıkı gözükmesini sağladi , daha aydınlık genç ve pürüzsüz gözükmeye başladı",
    en: "I use it at night. It made my skin look firmer, and it started to look brighter, younger and smoother.",
    de: "Ich verwende sie abends. Meine Haut sieht straffer aus und wirkt seitdem strahlender, jünger und glatter.",
    pt: "Uso à noite. Deixou minha pele com aparência mais firme, e ela passou a parecer mais luminosa, jovem e lisinha.",
    ar: "أستخدمه ليلًا. جعل بشرتي تبدو أكثر شدًّا، وبدأت تبدو أكثر إشراقًا وشبابًا ونعومة.",
    ru: "Пользуюсь на ночь. Кожа стала выглядеть более подтянутой, сияющей, молодой и гладкой."
  },
  {
    product: "retinal-shot", name: "A. A.", date: "2025-12-14",
    tr: "Daha önce kullandığım bir Üründü Çok memnun kalmıştım tekrar aldım gönül rahatlığıyla tavsiye edebilirim",
    en: "I had used this product before and was very happy with it, so I bought it again. I can recommend it with peace of mind.",
    de: "Ich hatte das Produkt schon einmal benutzt und war sehr zufrieden, deshalb habe ich es wieder gekauft. Ich kann es guten Gewissens empfehlen.",
    pt: "Já tinha usado este produto e gostei muito, por isso comprei de novo. Recomendo de olhos fechados.",
    ar: "استخدمت هذا المنتج من قبل وأعجبني كثيرًا، فاشتريته مرة أخرى. أنصح به بكل ثقة.",
    ru: "Пользуюсь этим средством не впервые, оно очень нравится, поэтому покупаю его снова. Смело рекомендую."
  },
  {
    product: "pdrn-400", name: "B. T.", date: "2025-12-15",
    tr: "etkisi baya iyi cildimi ışıl ışıl yaptı nemlendirici olarak da beklentilerimi karşıladı",
    en: "It works really well, it made my skin glow. As a moisturizer it also met my expectations.",
    de: "Wirkt richtig gut, meine Haut strahlt. Auch als Feuchtigkeitscreme hat sie meine Erwartungen erfüllt.",
    pt: "Funciona muito bem, deixou minha pele radiante. Como hidratante também atendeu às minhas expectativas.",
    ar: "مفعوله رائع، جعل بشرتي متألقة. وكمرطّب أيضًا لبّى توقعاتي.",
    ru: "Работает отлично, кожа прямо сияет. Как увлажняющий крем тоже оправдал мои ожидания."
  },
  {
    product: "pdrn-400", name: "E. A.", date: "2026-01-22",
    tr: "Gece kremi olarak kullanıyorum. Özellikle sabah yüzüme getirdiği aydınlık çok hoşuma gidiyor ❤",
    en: "I use it as a night cream. I especially love the brightness it gives my face in the morning ❤",
    de: "Ich verwende sie als Nachtcreme. Besonders gefällt mir die Frische, die mein Gesicht am Morgen ausstrahlt ❤",
    pt: "Uso como creme noturno. Adoro principalmente a luminosidade que ele dá ao meu rosto pela manhã ❤",
    ar: "أستخدمه ككريم ليلي. وأحب بشكل خاص الإشراقة التي يمنحها لوجهي في الصباح ❤",
    ru: "Использую как ночной крем. Особенно нравится, каким свежим и сияющим выглядит лицо утром ❤"
  },
  {
    product: "pdrn-400", name: "H. E.", date: "2025-12-18",
    tr: "gerçekten ürün çok kaliteli. arkadas tavsiyesiyle üzerine almıştım. dediği gibi varmış. Ben bi süredir kullanıyorum çok da memnun kaldım",
    en: "The product is really high quality. I bought it on a friend’s recommendation and it’s just as she said. I’ve been using it for a while and I’m very happy.",
    de: "Das Produkt ist wirklich hochwertig. Ich habe es auf Empfehlung einer Freundin gekauft und es ist genau so, wie sie gesagt hat. Ich benutze es seit einiger Zeit und bin sehr zufrieden.",
    pt: "O produto tem muita qualidade mesmo. Comprei por indicação de uma amiga e é exatamente como ela disse. Estou usando há um tempo e estou adorando.",
    ar: "المنتج عالي الجودة فعلًا. اشتريته بناءً على نصيحة صديقة، وكان كما قالت تمامًا. أستخدمه منذ فترة وقد أعجبني كثيرًا.",
    ru: "Средство действительно качественное. Это покупка по совету подруги, и всё так, как она говорила. Пользуюсь уже какое-то время, очень нравится."
  },
  {
    product: "pdrn-ball-serum", name: "E. K.", date: "2026-04-04",
    tr: "Cildim çok kuruydu o kadar iyi geldi ki bu ürün yüzümde pürüzsüz hale getirdi yumaşak dokusuna bayıldım tavsiye ederim herkese",
    en: "My skin was very dry and this product did it so much good, it left my face smooth. I love its soft texture, I recommend it to everyone.",
    de: "Meine Haut war sehr trocken und das Produkt hat ihr so gutgetan, mein Gesicht fühlt sich glatt an. Ich liebe die weiche Textur und empfehle es allen.",
    pt: "Minha pele estava muito ressecada e este produto fez tão bem que deixou meu rosto lisinho. Amei a textura macia, recomendo a todos.",
    ar: "كانت بشرتي جافة جدًا، وقد ناسبها هذا المنتج كثيرًا وجعل وجهي ناعمًا. أعشق قوامه الناعم، وأنصح به الجميع.",
    ru: "У меня была очень сухая кожа, и это средство ей так подошло, что лицо стало гладким. Обожаю нежную текстуру, всем рекомендую."
  },
  {
    product: "pdrn-ball-serum", name: "", date: "2026-04-08",
    tr: "bir süredir düzenli olarak akşam bakım rutinimde kullanıyorum cildimin daha canlı görünmesini sağlıyor ve aydınlık bir görünüm veriyor",
    en: "I’ve been using it regularly in my evening routine for a while. It makes my skin look more vibrant and gives it a brighter look.",
    de: "Ich verwende es seit einiger Zeit regelmäßig in meiner Abendroutine. Meine Haut sieht lebendiger und strahlender aus.",
    pt: "Uso há um tempo, com regularidade, na minha rotina da noite. Deixa minha pele com aparência mais viçosa e luminosa.",
    ar: "أستخدمه بانتظام منذ فترة في روتيني المسائي. يجعل بشرتي تبدو أكثر حيوية ويمنحها مظهرًا مشرقًا.",
    ru: "Уже какое-то время регулярно использую в вечернем уходе. Кожа выглядит более свежей и сияющей."
  },
  {
    product: "pdrn-ball-serum", name: "", date: "2026-04-07",
    tr: "düzenli kullanımda etkisini gördüm cildim daha ışıltılı ve parlak görünüyor",
    en: "I saw the effect with regular use, my skin looks more radiant and glowing.",
    de: "Bei regelmäßiger Anwendung habe ich die Wirkung gesehen, meine Haut sieht strahlender und frischer aus.",
    pt: "Com o uso regular vi o efeito, minha pele parece mais iluminada e radiante.",
    ar: "لاحظت مفعوله مع الاستخدام المنتظم، بشرتي تبدو أكثر تألقًا ولمعانًا.",
    ru: "При регулярном использовании эффект заметен: кожа выглядит более сияющей."
  },
  {
    product: "pdrn-glow-mist", name: "", date: "2026-04-29",
    tr: "Gün içinde cildim kurudukça sıkıyorum, anında ferahlık veriyor. Makyaj üstüne de denedim, bozmadan güzel bir ışıltı kattı.",
    en: "I spray it during the day whenever my skin feels dry, it refreshes instantly. I also tried it over makeup, it added a lovely glow without ruining it.",
    de: "Ich sprühe es tagsüber, wenn sich meine Haut trocken anfühlt, und es erfrischt sofort. Auch über dem Make-up ausprobiert: Es gibt einen schönen Glow, ohne etwas zu verwischen.",
    pt: "Borrifo durante o dia sempre que minha pele resseca, refresca na hora. Também testei por cima da maquiagem: deu um brilho lindo sem estragar nada.",
    ar: "أرشّه خلال اليوم كلما شعرت بجفاف بشرتي، فيمنحها انتعاشًا فوريًا. جرّبته أيضًا فوق المكياج، فأضاف إشراقة جميلة دون أن يفسده.",
    ru: "Распыляю в течение дня, когда кожа становится сухой, — мгновенно освежает. Поверх макияжа тоже пробую: добавляет красивое сияние и ничего не портит."
  },
  {
    product: "pdrn-glow-mist", name: "", date: "2026-05-11",
    tr: "Kullanımı çok güzel, sprey formunda olması eşit dağılım sağlıyor. Yağlandirmadan yumuşacık cildim oldu.",
    en: "It’s lovely to use, the spray format spreads it evenly. My skin became so soft without feeling greasy.",
    de: "Sehr angenehm in der Anwendung, durch das Spray verteilt es sich gleichmäßig. Meine Haut ist ganz weich geworden, ohne zu fetten.",
    pt: "É ótimo de usar, o formato spray distribui por igual. Minha pele ficou macia sem ficar oleosa.",
    ar: "استخدامه رائع، وشكل البخاخ يوزّعه بالتساوي. أصبحت بشرتي ناعمة جدًا دون أي إحساس بالدهنية.",
    ru: "Очень приятно пользоваться: благодаря спрею ложится равномерно. Кожа стала мягкой, без жирного блеска."
  },
  {
    product: "pdrn-glow-mist", name: "İ. Ş.", date: "2026-04-30",
    tr: "bileşenleri çok güzel hem cilt bakım rutinime ekledim hem de çantama koyuyorum istediğim zaman tazeleniyorum",
    en: "The ingredients are great. I’ve added it to my skincare routine and I also keep it in my bag to freshen up whenever I want.",
    de: "Tolle Inhaltsstoffe. Ich habe es in meine Pflegeroutine aufgenommen und trage es auch in der Tasche, um mich jederzeit zu erfrischen.",
    pt: "Os ingredientes são ótimos. Coloquei na minha rotina de cuidados e também levo na bolsa para me refrescar quando quiser.",
    ar: "مكوناته رائعة. أضفته إلى روتين العناية ببشرتي، وأحمله أيضًا في حقيبتي لأنتعش متى أردت.",
    ru: "Отличный состав. Добавляю в свой уход и ношу в сумочке, чтобы освежиться в любой момент."
  },
  {
    product: "pdrn-glow-shot", name: "H. A.", date: "2026-04-30",
    tr: "Cildim kuru cildime çok iyi geldi hergün kullanıyorum oldukça pratik bir ürün cilde nem ve ışıltı veriyor",
    en: "I have dry skin and it suited it really well. I use it every day, it’s a very practical product that gives the skin moisture and glow.",
    de: "Ich habe trockene Haut und sie hat ihr sehr gutgetan. Ich verwende es täglich, ein sehr praktisches Produkt, das der Haut Feuchtigkeit und Glow schenkt.",
    pt: "Tenho pele seca e ele fez muito bem. Uso todos os dias, é um produto bem prático que dá hidratação e brilho à pele.",
    ar: "بشرتي جافة وقد ناسبها كثيرًا. أستخدمه كل يوم، منتج عملي جدًا يمنح البشرة الترطيب والإشراق.",
    ru: "У меня сухая кожа, и средство ей очень подошло. Пользуюсь каждый день — очень удобно, дарит коже увлажнение и сияние."
  },
  {
    product: "pdrn-glow-shot", name: "C. A.", date: "2026-05-02",
    tr: "çok beğendim düzenli kullanıyorum cam cilt etkisiine bayıldım",
    en: "I really like it, I use it regularly. I love the glass skin effect.",
    de: "Gefällt mir sehr, ich verwende es regelmäßig. Ich liebe den Glass-Skin-Effekt.",
    pt: "Gostei muito, uso com regularidade. Amei o efeito glass skin.",
    ar: "أعجبني كثيرًا، أستخدمه بانتظام. أعشق تأثير البشرة الزجاجية.",
    ru: "Очень понравилось, пользуюсь регулярно. Обожаю эффект «стеклянной кожи»."
  },
  {
    product: "pdrn-glow-shot", name: "G. E. Z.", date: "2026-04-29",
    tr: "Çok güzel ışıltı veriyor nemlendirmesi de başarılı",
    en: "It gives a beautiful glow and it moisturizes well too.",
    de: "Sorgt für einen wunderschönen Glow und spendet auch gut Feuchtigkeit.",
    pt: "Dá um brilho lindo e hidrata muito bem também.",
    ar: "يمنح إشراقة جميلة جدًا، وترطيبه ممتاز أيضًا.",
    ru: "Дарит красивое сияние и хорошо увлажняет."
  }
];

// Arayüz metinleri.
export const REVIEW_UI = {
  tr: { eyebrow: "Müşteri yorumları", title: "Kullananlar ne diyor?", lead: "Trendyol mağazamızda ürünlerimizi satın alan müşterilerimizin yorumlarından seçtiklerimiz.", productTitle: "Müşteri yorumları", anon: "Trendyol alıcısı", source: "Trendyol alıcısı", rating: (r, n) => `Trendyol’da ${r} / 5 · ${n} değerlendirme`, asOf: (d) => `${d} itibarıyla`, translated: "", note: "Yorumlar Trendyol’daki gerçek alıcı yorumlarıdır; yazımına dokunulmamıştır.", stars: (r) => `5 üzerinden ${r} yıldız`, seeProduct: "Ürünü incele" },
  en: { eyebrow: "Customer reviews", title: "What our customers say", lead: "A selection of reviews from customers who bought our products in our Trendyol store in Türkiye.", productTitle: "Customer reviews", anon: "Trendyol customer", source: "Trendyol customer", rating: (r, n) => `${r} / 5 on Trendyol · ${n} ratings`, asOf: (d) => `as of ${d}`, translated: "Translated from Turkish", note: "These are real reviews from Trendyol buyers, translated from Turkish.", stars: (r) => `${r} out of 5 stars`, seeProduct: "View product" },
  de: { eyebrow: "Kundenbewertungen", title: "Das sagen unsere Kunden", lead: "Eine Auswahl an Bewertungen von Kundinnen und Kunden, die unsere Produkte in unserem Trendyol-Shop in der Türkei gekauft haben.", productTitle: "Kundenbewertungen", anon: "Kauf über Trendyol", source: "Kauf über Trendyol", rating: (r, n) => `${r} / 5 auf Trendyol · ${n} Bewertungen`, asOf: (d) => `Stand: ${d}`, translated: "Aus dem Türkischen übersetzt", note: "Echte Bewertungen von Trendyol-Käuferinnen und -Käufern, aus dem Türkischen übersetzt.", stars: (r) => `${r} von 5 Sternen`, seeProduct: "Zum Produkt" },
  pt: { eyebrow: "Avaliações de clientes", title: "O que dizem nossos clientes", lead: "Uma seleção de avaliações de clientes que compraram nossos produtos na nossa loja da Trendyol, na Turquia.", productTitle: "Avaliações de clientes", anon: "Cliente Trendyol", source: "Cliente Trendyol", rating: (r, n) => `${r} / 5 na Trendyol · ${n} avaliações`, asOf: (d) => `em ${d}`, translated: "Traduzido do turco", note: "Avaliações reais de compradores da Trendyol, traduzidas do turco.", stars: (r) => `${r} de 5 estrelas`, seeProduct: "Ver produto" },
  ar: { eyebrow: "آراء العملاء", title: "ماذا يقول عملاؤنا؟", lead: "مختارات من آراء العملاء الذين اشتروا منتجاتنا من متجرنا على Trendyol في تركيا.", productTitle: "آراء العملاء", anon: "عميل Trendyol", source: "عميل Trendyol", rating: (r, n) => `${r} من 5 على Trendyol · ${n} تقييم`, asOf: (d) => `حتى ${d}`, translated: "مترجم من التركية", note: "آراء حقيقية لمشترين على Trendyol، مترجمة من التركية.", stars: (r) => `${r} من 5 نجوم`, seeProduct: "عرض المنتج" },
  ru: { eyebrow: "Отзывы покупателей", title: "Что говорят наши покупатели", lead: "Подборка отзывов покупателей, которые купили наши средства в нашем магазине на Trendyol в Турции.", productTitle: "Отзывы покупателей", anon: "Покупатель Trendyol", source: "Покупатель Trendyol", rating: (r, n) => `${r} из 5 на Trendyol · ${n} оценок`, asOf: (d) => `на ${d}`, translated: "Перевод с турецкого", note: "Настоящие отзывы покупателей Trendyol в переводе с турецкого.", stars: (r) => `${r} из 5 звёзд`, seeProduct: "Смотреть средство" }
};
