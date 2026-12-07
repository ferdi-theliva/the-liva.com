// "İçerik sözlüğü" sayfası (her dilde): ürünlerdeki öne çıkan içerikler ve formül terimleri.
// Kozmetik mevzuatı: "tedavi eder, iyileştirir" gibi tıbbi iddialar kullanmayın;
// "görünümünü destekler, yardımcı olur, katkı sağlar" gibi ifadeler kullanın.
//
// TERMS: dilden bağımsız liste (sıra sayfadaki sıradır).
//   id: sayfadaki bağlantı çapası (#pdrn gibi), her dilde aynıdır.
//   group: "ing" (içerik) veya "format" (formül terimi)
//   products: bu içeriğin bulunduğu ürünler (content/shared.mjs PRODUCTS id'leri)
//   post: (yalnızca Türkçe) ilgili blog yazısının slug'ı
// PRODUCT_TERMS: ürün sayfasındaki "Öne çıkan içerikler" listesinin her maddesi hangi
//   sözlük maddesine bağlanacak (liste sırasıyla; null = bağlantı yok).

export const GLOSSARY_DATE = "2026-12-07";

export const TERMS = [
  { id: "pdrn", group: "ing", products: ["pdrn-400", "pdrn-ball-serum", "pdrn-glow-mist", "pdrn-glow-shot"], post: "pdrn-nedir" },
  { id: "phyto-pdrn", group: "ing", products: ["pdrn-400"] },
  { id: "salmon-egg-extract", group: "ing", products: ["pdrn-ball-serum"] },
  { id: "retinal", group: "ing", products: ["retinal-shot"], post: "retinal-nedir-nasil-kullanilir" },
  { id: "peptides", group: "ing", products: ["retinal-shot"] },
  { id: "panthenol", group: "ing", products: ["retinal-shot", "pdrn-400"] },
  { id: "vitamin-e", group: "ing", products: ["retinal-shot"] },
  { id: "hyaluronic-acid", group: "ing", products: ["pdrn-400"] },
  { id: "bi-phase", group: "format", products: ["pdrn-ball-serum", "pdrn-glow-mist"] },
  { id: "ampoule", group: "format", products: ["pdrn-glow-shot"] }
];

export const PRODUCT_TERMS = {
  "retinal-shot": ["retinal", "peptides", "panthenol", "vitamin-e"],
  "pdrn-400": ["pdrn", "hyaluronic-acid", "panthenol"],
  "pdrn-ball-serum": ["pdrn", null],
  "pdrn-glow-mist": ["pdrn", "bi-phase"],
  "pdrn-glow-shot": ["pdrn", "ampoule"]
};

export default {
  tr: {
    slug: "icerik-sozlugu",
    nav: "İçerik sözlüğü",
    pdLink: "İçerik sözlüğü",
    eyebrow: "Bakım rehberi",
    title: "İçerik sözlüğü",
    seoTitle: "İçerik Sözlüğü: PDRN, Retinal, Panthenol Nedir? | The Liva",
    description: "PDRN, retinal, peptit, panthenol, hyaluronik asit ve daha fazlası: The Liva ürünlerindeki içeriklerin ne olduğunu ve bakımdaki yerini sade bir dille öğrenin.",
    lead: "The Liva ürünlerinde yer alan öne çıkan içerikleri ve formül terimlerini sade bir dille anlattık: ne olduklarını, bakımdaki yerlerini ve hangi ürünlerimizde bulunduklarını.",
    jump: "Hızlı geçiş",
    groups: { ing: "İçerikler", format: "Formül terimleri" },
    what: "Nedir?",
    role: "Bakımdaki yeri",
    tip: "İpucu",
    inProducts: "Bulunduğu ürünler",
    readMore: "Ayrıntılı yazı",
    disclaimer: "Bu sözlük genel bilgilendirme amaçlıdır ve tıbbi tavsiye yerine geçmez. Cilt rahatsızlığınız varsa, hamilelik veya emzirme dönemindeyseniz ürün kullanmadan önce doktorunuza danışın. Ürünlerin tam içerik listesi ambalajlarında yer alır.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "Polideoksiribonükleotid · içerik listesinde: Sodium DNA",
        what: "PDRN, polideoksiribonükleotid kelimesinin kısaltmasıdır ve DNA parçacıklarından oluşan bir moleküldür. Kozmetikte kullanılan PDRN geleneksel olarak somon gibi balıklardan elde edilir. Ürünlerin içerik listesinde çoğunlukla Sodium DNA adıyla yer alır.",
        role: "Cildin nem dengesini destekler; daha dolgun, canlı ve bakımlı bir görünüme katkı sağlar. Nazik yapısı sayesinde çoğu cilt tipinin rutinine kolayca eklenebilir. Kozmetik PDRN cilde sürülerek kullanılır ve klinik uygulamalarla aynı şey değildir.",
        tip: "Sabah ve akşam kullanılabilir. Retinal gibi aktif içeriklerle aynı rutinde yer alabilir."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "Bitkisel kaynaklı PDRN",
        what: "PDRN'nin bitkisel kaynaklı alternatifidir. PDRN 400'de, ginseng ailesinden Panax bitkisinden elde edilen Phyto PDRN, ambalajında belirtildiği gibi 400.000 ppm olarak yer alır.",
        role: "PDRN gibi nem odaklı bakımı destekler; cildin daha yumuşak, dolgun ve dengeli görünmesine katkı sağlar.",
        tip: "Krem dokusundaki ürünleri rutinin sonunda, serum veya ampulden sonra uygulayın."
      },
      "salmon-egg-extract": {
        name: "Somon yumurtası özü",
        aka: "Salmon Egg Extract",
        what: "Somon yumurtasından elde edilen bir bakım özüdür. Doğal olarak protein, lipit ve vitaminler içerir.",
        role: "Cilde besleyici bir his verir ve PDRN ile birlikte cildin daha bakımlı ve dengeli görünmesine destek olur.",
        tip: "Balık kaynaklı içeriklere hassasiyetiniz varsa kullanmadan önce içerik listesini kontrol edin."
      },
      "retinal": {
        name: "Retinal (retinaldehit)",
        aka: "A vitamini türevi · içerik listesinde: Retinal",
        what: "Retinal, A vitamini ailesinden (retinoidler) bir içeriktir. Ciltte kullanılan forma dönüşme sürecinde retinolden bir adım ileridedir; bu yüzden retinole göre daha doğrudan çalışan bir alternatif olarak bilinir.",
        role: "Cilt yüzeyinin yenilenmesine yardımcı olur. Daha pürüzsüz, sıkı ve eşit tonlu bir görünümü destekler, ince çizgilerin görünümünü azaltmaya katkı sağlar.",
        tip: "Akşamları kullanın. Haftada 2-3 akşamla başlayın, cildiniz alıştıkça sıklığı artırın ve gündüz mutlaka güneş koruyucu sürün. Hamilelik ve emzirme döneminde kullanmadan önce doktorunuza danışın."
      },
      "peptides": {
        name: "Peptit kompleksi",
        aka: "Peptides",
        what: "Peptitler, amino asitlerden oluşan kısa zincirlerdir. Kozmetik formüllerde farklı peptitler bir arada, kompleks olarak kullanılabilir.",
        role: "Cildin daha esnek ve sıkı görünmesini destekler. Retinal Shot'ta retinali tamamlayan bir bakım içeriği olarak yer alır."
      },
      "panthenol": {
        name: "Panthenol (B5 vitamini)",
        aka: "Pro-vitamin B5 · içerik listesinde: Panthenol",
        what: "Panthenol, B5 vitamininin (pantotenik asit) ön formudur. Suyu kendine çeken, nemlendirici bir içeriktir ve cilt bakımında yaygın olarak kullanılır.",
        role: "Cildin nemini korumasına yardımcı olur, cilt bariyerini destekler ve rahatlatıcı bir his verir. Retinal Shot'ta %1 oranında yer alır ve cildin konforlu hissetmesine katkı sağlar."
      },
      "vitamin-e": {
        name: "E vitamini",
        aka: "Tokoferol",
        what: "E vitamini, yağda çözünen ve antioksidan özelliğiyle bilinen bir vitamindir.",
        role: "Cildi çevresel etkilere karşı korumaya yardımcı olur, yumuşak bir his ve ışıltılı bir görünüm kazandırır."
      },
      "hyaluronic-acid": {
        name: "Hyaluronik asit kompleksi",
        aka: "Hyaluronic Acid",
        what: "Hyaluronik asit, ciltte doğal olarak da bulunan ve suyu güçlü şekilde tutabilen bir moleküldür. Kompleks ifadesi genellikle farklı molekül büyüklüklerindeki hyaluronik asitlerin bir arada kullanıldığını anlatır.",
        role: "Cildi yoğun şekilde nemlendirir, nemin korunmasına katkı sağlar ve daha dolgun, esnek bir görünümü destekler."
      },
      "bi-phase": {
        name: "Çift fazlı (bi-phase) formül",
        aka: "Bi-phase",
        what: "Birbirine karışmayan iki katmandan oluşan formüldür. Şişede iki ayrı katman olarak görünür.",
        role: "Katmanlar farklı dokuları bir araya getirir: biri ferahlık ve nem, diğeri yumuşak ve ipeksi bir his sunar. Çalkalandığında fazlar karışır ve her uygulamada formülün tamamından yararlanılır.",
        tip: "Her kullanımdan önce şişeyi nazikçe çalkalayın."
      },
      "ampoule": {
        name: "Ampul",
        aka: "Ampoule",
        what: "Tek kullanımlık, kapalı küçük şişelerde sunulan yoğun bakım serumudur.",
        role: "Her ampul bir uygulamalıktır; içerik açılana kadar kapalı kalır. Böylece hijyenik ve pratik bir kullanım sunar.",
        tip: "Açtığınız ampulün tamamını aynı uygulamada yüz ve boyun bölgesine kullanın; açılan ampul saklanmaz."
      }
    }
  },

  en: {
    slug: "ingredient-glossary",
    nav: "Ingredient glossary",
    pdLink: "Ingredient glossary",
    eyebrow: "Skincare guide",
    title: "Ingredient glossary",
    seoTitle: "Ingredient Glossary: What Are PDRN and Retinal? | The Liva",
    description: "PDRN, retinal, peptides, panthenol, hyaluronic acid and more: learn in plain words what the ingredients in The Liva products are and what they do in your routine.",
    lead: "The key ingredients and formula terms in The Liva products, explained in plain words: what they are, their role in your skincare and which of our products contain them.",
    jump: "Jump to",
    groups: { ing: "Ingredients", format: "Formula terms" },
    what: "What is it?",
    role: "Role in skincare",
    tip: "Tip",
    inProducts: "Found in",
    readMore: "Read more",
    disclaimer: "This glossary is for general information only and is not medical advice. If you have a skin condition, or are pregnant or breastfeeding, talk to your doctor before using a product. The full ingredient list of each product is printed on its packaging.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "Polydeoxyribonucleotide · on ingredient lists: Sodium DNA",
        what: "PDRN stands for polydeoxyribonucleotide, a molecule made of DNA fragments. PDRN used in cosmetics is traditionally obtained from fish such as salmon. On ingredient lists it usually appears as Sodium DNA.",
        role: "Supports the skin's moisture balance and helps skin look plumper, more radiant and cared-for. Being gentle, it fits easily into most skin types' routines. Cosmetic PDRN is applied to the skin and is not the same as clinical treatments.",
        tip: "Can be used morning and evening, and in the same routine as actives such as retinal."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "Plant-derived PDRN",
        what: "A plant-derived alternative to PDRN. In PDRN 400, Phyto PDRN obtained from Panax, a plant of the ginseng family, is listed on the packaging at 400,000 ppm.",
        role: "Like PDRN, it supports moisture-focused care and helps skin look softer, plumper and more balanced.",
        tip: "Apply cream-textured products last, after your serum or ampoule."
      },
      "salmon-egg-extract": {
        name: "Salmon egg extract",
        aka: "Salmon Egg Extract",
        what: "A care extract obtained from salmon roe. It naturally contains proteins, lipids and vitamins.",
        role: "Gives skin a nourished feel and, together with PDRN, helps it look more cared-for and balanced.",
        tip: "If you are sensitive to fish-derived ingredients, check the ingredient list before use."
      },
      "retinal": {
        name: "Retinal (retinaldehyde)",
        aka: "A vitamin A derivative · on ingredient lists: Retinal",
        what: "Retinal belongs to the vitamin A family (retinoids). It is one step ahead of retinol in the process of converting into the form the skin uses, which is why it is known as a more direct alternative to retinol.",
        role: "Helps renew the skin surface. Supports a smoother, firmer and more even-toned look and helps reduce the appearance of fine lines.",
        tip: "Use in the evening. Start with 2-3 evenings a week, increase as your skin gets used to it, and always wear sunscreen during the day. If you are pregnant or breastfeeding, talk to your doctor before use."
      },
      "peptides": {
        name: "Peptide complex",
        aka: "Peptides",
        what: "Peptides are short chains of amino acids. Cosmetic formulas may combine several peptides as a complex.",
        role: "Helps skin look more elastic and firm. In Retinal Shot it complements retinal as a care ingredient."
      },
      "panthenol": {
        name: "Panthenol (vitamin B5)",
        aka: "Pro-vitamin B5 · on ingredient lists: Panthenol",
        what: "Panthenol is the precursor of vitamin B5 (pantothenic acid). It attracts water, making it a moisturizing ingredient widely used in skincare.",
        role: "Helps skin retain moisture, supports the skin barrier and gives a soothing feel. Retinal Shot contains 1% panthenol to help skin feel comfortable."
      },
      "vitamin-e": {
        name: "Vitamin E",
        aka: "Tocopherol",
        what: "Vitamin E is a fat-soluble vitamin known for its antioxidant properties.",
        role: "Helps protect skin from environmental stressors and leaves it feeling soft and looking radiant."
      },
      "hyaluronic-acid": {
        name: "Hyaluronic acid complex",
        aka: "Hyaluronic Acid",
        what: "Hyaluronic acid is a molecule also found naturally in the skin, known for holding on to water. A complex usually means hyaluronic acids of different molecular sizes are combined.",
        role: "Deeply hydrates, helps lock in moisture and supports a plumper, more supple look."
      },
      "bi-phase": {
        name: "Bi-phase formula",
        aka: "Bi-phase",
        what: "A formula made of two layers that do not mix. You can see them as two separate layers in the bottle.",
        role: "The layers combine different textures: one brings freshness and hydration, the other a soft, silky feel. Shaking mixes the phases so every application delivers the whole formula.",
        tip: "Shake the bottle gently before each use."
      },
      "ampoule": {
        name: "Ampoule",
        aka: "Ampoule",
        what: "A concentrated serum supplied in small, sealed single-use vials.",
        role: "Each ampoule holds one application and stays sealed until opened, for hygienic and convenient use.",
        tip: "Use the whole ampoule on your face and neck in one application; an opened ampoule should not be kept."
      }
    }
  },

  de: {
    slug: "inhaltsstoff-lexikon",
    nav: "Inhaltsstoff-Lexikon",
    pdLink: "Inhaltsstoff-Lexikon",
    eyebrow: "Pflegeratgeber",
    title: "Inhaltsstoff-Lexikon",
    seoTitle: "Inhaltsstoff-Lexikon: Was sind PDRN und Retinal? | The Liva",
    description: "PDRN, Retinal, Peptide, Panthenol, Hyaluronsäure und mehr: Erfahren Sie einfach erklärt, was in den Produkten von The Liva steckt und welche Rolle es spielt.",
    lead: "Die wichtigsten Inhaltsstoffe und Formelbegriffe der Produkte von The Liva, einfach erklärt: was sie sind, welche Rolle sie in der Pflege spielen und in welchen Produkten sie stecken.",
    jump: "Direkt zu",
    groups: { ing: "Inhaltsstoffe", format: "Formelbegriffe" },
    what: "Was ist das?",
    role: "Rolle in der Pflege",
    tip: "Tipp",
    inProducts: "Enthalten in",
    readMore: "Mehr lesen",
    disclaimer: "Dieses Lexikon dient nur der allgemeinen Information und ersetzt keinen ärztlichen Rat. Wenn Sie eine Hauterkrankung haben, schwanger sind oder stillen, sprechen Sie vor der Anwendung mit Ihrer Ärztin oder Ihrem Arzt. Die vollständige Liste der Inhaltsstoffe steht auf der Verpackung.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "Polydesoxyribonukleotid · in der INCI-Liste: Sodium DNA",
        what: "PDRN steht für Polydesoxyribonukleotid, ein Molekül aus DNA-Fragmenten. In der Kosmetik wird PDRN traditionell aus Fischen wie Lachs gewonnen. In der Liste der Inhaltsstoffe erscheint es meist als Sodium DNA.",
        role: "Unterstützt das Feuchtigkeitsgleichgewicht der Haut und lässt sie praller, frischer und gepflegter aussehen. Da es sanft ist, passt es in die Routine der meisten Hauttypen. Kosmetisches PDRN wird auf die Haut aufgetragen und ist nicht dasselbe wie klinische Behandlungen.",
        tip: "Morgens und abends anwendbar, auch in derselben Routine wie Wirkstoffe wie Retinal."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "PDRN pflanzlichen Ursprungs",
        what: "Eine pflanzliche Alternative zu PDRN. In PDRN 400 ist Phyto PDRN aus Panax, einer Pflanze aus der Ginseng-Familie, laut Verpackung mit 400.000 ppm enthalten.",
        role: "Unterstützt wie PDRN eine feuchtigkeitsbetonte Pflege und lässt die Haut weicher, praller und ausgeglichener aussehen.",
        tip: "Cremige Produkte zuletzt auftragen, nach Serum oder Ampulle."
      },
      "salmon-egg-extract": {
        name: "Lachsrogen-Extrakt",
        aka: "Salmon Egg Extract",
        what: "Ein Pflegeextrakt aus Lachsrogen. Er enthält von Natur aus Proteine, Lipide und Vitamine.",
        role: "Gibt der Haut ein genährtes Gefühl und lässt sie zusammen mit PDRN gepflegter und ausgeglichener aussehen.",
        tip: "Wenn Sie auf Inhaltsstoffe aus Fisch empfindlich reagieren, prüfen Sie vor der Anwendung die Liste der Inhaltsstoffe."
      },
      "retinal": {
        name: "Retinal (Retinaldehyd)",
        aka: "Vitamin-A-Derivat · in der INCI-Liste: Retinal",
        what: "Retinal gehört zur Vitamin-A-Familie (Retinoide). Bei der Umwandlung in die Form, die die Haut nutzt, ist es dem Retinol einen Schritt voraus und gilt daher als direktere Alternative zu Retinol.",
        role: "Unterstützt die Erneuerung der Hautoberfläche. Fördert ein glatteres, strafferes und ebenmäßigeres Hautbild und hilft, das Erscheinungsbild feiner Linien zu mindern.",
        tip: "Abends anwenden. Mit 2–3 Abenden pro Woche beginnen, die Häufigkeit steigern, sobald sich die Haut gewöhnt hat, und tagsüber immer Sonnenschutz verwenden. In Schwangerschaft und Stillzeit vorher ärztlichen Rat einholen."
      },
      "peptides": {
        name: "Peptidkomplex",
        aka: "Peptides",
        what: "Peptide sind kurze Ketten aus Aminosäuren. In kosmetischen Formeln können mehrere Peptide als Komplex kombiniert werden.",
        role: "Lässt die Haut elastischer und straffer aussehen. In Retinal Shot ergänzt er Retinal als Pflegestoff."
      },
      "panthenol": {
        name: "Panthenol (Vitamin B5)",
        aka: "Provitamin B5 · in der INCI-Liste: Panthenol",
        what: "Panthenol ist die Vorstufe von Vitamin B5 (Pantothensäure). Es bindet Wasser und ist daher ein feuchtigkeitsspendender, in der Hautpflege weit verbreiteter Inhaltsstoff.",
        role: "Hilft der Haut, Feuchtigkeit zu bewahren, unterstützt die Hautbarriere und wirkt angenehm beruhigend. Retinal Shot enthält 1 % Panthenol für ein komfortables Hautgefühl."
      },
      "vitamin-e": {
        name: "Vitamin E",
        aka: "Tocopherol",
        what: "Vitamin E ist ein fettlösliches Vitamin, das für seine antioxidativen Eigenschaften bekannt ist.",
        role: "Hilft, die Haut vor Umwelteinflüssen zu schützen, und sorgt für ein weiches Hautgefühl und einen strahlenden Look."
      },
      "hyaluronic-acid": {
        name: "Hyaluronsäure-Komplex",
        aka: "Hyaluronic Acid",
        what: "Hyaluronsäure ist ein Molekül, das auch natürlich in der Haut vorkommt und Wasser gut binden kann. Ein Komplex bedeutet meist, dass Hyaluronsäuren unterschiedlicher Molekülgröße kombiniert werden.",
        role: "Spendet intensive Feuchtigkeit, hilft, sie zu bewahren, und unterstützt ein pralleres, geschmeidigeres Hautbild."
      },
      "bi-phase": {
        name: "Zweiphasige Formel",
        aka: "Bi-phase",
        what: "Eine Formel aus zwei Schichten, die sich nicht vermischen. In der Flasche sind sie als zwei getrennte Schichten zu sehen.",
        role: "Die Schichten verbinden unterschiedliche Texturen: Die eine bringt Frische und Feuchtigkeit, die andere ein weiches, seidiges Gefühl. Beim Schütteln vermischen sich die Phasen, sodass jede Anwendung die ganze Formel enthält.",
        tip: "Die Flasche vor jeder Anwendung sanft schütteln."
      },
      "ampoule": {
        name: "Ampulle",
        aka: "Ampoule",
        what: "Ein konzentriertes Serum in kleinen, verschlossenen Einzelfläschchen.",
        role: "Jede Ampulle reicht für eine Anwendung und bleibt bis zum Öffnen verschlossen. Das ist hygienisch und praktisch.",
        tip: "Den gesamten Inhalt der Ampulle in einer Anwendung auf Gesicht und Hals verwenden; geöffnete Ampullen nicht aufbewahren."
      }
    }
  },

  pt: {
    slug: "glossario-de-ingredientes",
    nav: "Glossário de ingredientes",
    pdLink: "Glossário de ingredientes",
    eyebrow: "Guia de cuidados",
    title: "Glossário de ingredientes",
    seoTitle: "Glossário de Ingredientes: O que são PDRN e Retinal? | The Liva",
    description: "PDRN, retinal, peptídeos, pantenol, ácido hialurônico e mais: entenda de forma simples o que são os ingredientes dos produtos The Liva e o papel de cada um.",
    lead: "Os principais ingredientes e termos de fórmula dos produtos The Liva, explicados de forma simples: o que são, qual o papel deles nos cuidados com a pele e em quais produtos estão.",
    jump: "Ir para",
    groups: { ing: "Ingredientes", format: "Termos de fórmula" },
    what: "O que é?",
    role: "Papel nos cuidados",
    tip: "Dica",
    inProducts: "Presente em",
    readMore: "Saiba mais",
    disclaimer: "Este glossário tem caráter apenas informativo e não substitui orientação médica. Se você tem alguma condição de pele, está grávida ou amamentando, consulte seu médico antes de usar um produto. A lista completa de ingredientes está na embalagem de cada produto.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "Polidesoxirribonucleotídeo · na lista de ingredientes: Sodium DNA",
        what: "PDRN é a sigla de polidesoxirribonucleotídeo, uma molécula formada por fragmentos de DNA. O PDRN usado em cosméticos é tradicionalmente obtido de peixes como o salmão. Na lista de ingredientes, costuma aparecer como Sodium DNA.",
        role: "Ajuda no equilíbrio de hidratação da pele e contribui para uma aparência mais preenchida, viçosa e cuidada. Por ser suave, combina com a rotina da maioria dos tipos de pele. O PDRN cosmético é aplicado sobre a pele e não é o mesmo que tratamentos clínicos.",
        tip: "Pode ser usado de manhã e à noite, inclusive na mesma rotina que ativos como o retinal."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "PDRN de origem vegetal",
        what: "Uma alternativa de origem vegetal ao PDRN. No PDRN 400, o Phyto PDRN obtido do Panax, planta da família do ginseng, aparece na embalagem com 400.000 ppm.",
        role: "Assim como o PDRN, ajuda nos cuidados focados em hidratação e contribui para uma pele com aparência mais macia, preenchida e equilibrada.",
        tip: "Aplique os produtos em creme por último, depois do sérum ou da ampola."
      },
      "salmon-egg-extract": {
        name: "Extrato de ovas de salmão",
        aka: "Salmon Egg Extract",
        what: "Um extrato de cuidado obtido das ovas de salmão. Contém naturalmente proteínas, lipídios e vitaminas.",
        role: "Dá à pele uma sensação de nutrição e, junto com o PDRN, ajuda a pele a parecer mais cuidada e equilibrada.",
        tip: "Se você tem sensibilidade a ingredientes de origem marinha, confira a lista de ingredientes antes de usar."
      },
      "retinal": {
        name: "Retinal (retinaldeído)",
        aka: "Derivado da vitamina A · na lista de ingredientes: Retinal",
        what: "O retinal pertence à família da vitamina A (retinoides). Ele está um passo à frente do retinol no processo de conversão para a forma que a pele utiliza, por isso é conhecido como uma alternativa mais direta ao retinol.",
        role: "Ajuda a renovar a superfície da pele. Contribui para uma aparência mais lisa, firme e uniforme e ajuda a reduzir a aparência de linhas finas.",
        tip: "Use à noite. Comece com 2 a 3 noites por semana, aumente conforme a pele se acostuma e use sempre protetor solar durante o dia. Se estiver grávida ou amamentando, consulte seu médico antes de usar."
      },
      "peptides": {
        name: "Complexo de peptídeos",
        aka: "Peptides",
        what: "Peptídeos são cadeias curtas de aminoácidos. Fórmulas cosméticas podem combinar vários peptídeos em um complexo.",
        role: "Ajuda a pele a parecer mais elástica e firme. No Retinal Shot, complementa o retinal como ingrediente de cuidado."
      },
      "panthenol": {
        name: "Pantenol (vitamina B5)",
        aka: "Pró-vitamina B5 · na lista de ingredientes: Panthenol",
        what: "O pantenol é o precursor da vitamina B5 (ácido pantotênico). Ele atrai água, por isso é um ingrediente hidratante muito usado em cuidados com a pele.",
        role: "Ajuda a pele a reter a hidratação, fortalece a barreira cutânea e traz uma sensação calmante. O Retinal Shot contém 1% de pantenol para deixar a pele mais confortável."
      },
      "vitamin-e": {
        name: "Vitamina E",
        aka: "Tocoferol",
        what: "A vitamina E é uma vitamina lipossolúvel conhecida por sua ação antioxidante.",
        role: "Ajuda a proteger a pele das agressões do ambiente e deixa uma sensação macia e uma aparência luminosa."
      },
      "hyaluronic-acid": {
        name: "Complexo de ácido hialurônico",
        aka: "Hyaluronic Acid",
        what: "O ácido hialurônico é uma molécula também presente naturalmente na pele, conhecida por reter água. Complexo geralmente indica a combinação de ácidos hialurônicos de diferentes tamanhos moleculares.",
        role: "Hidrata profundamente, ajuda a reter a umidade e contribui para uma aparência mais preenchida e flexível."
      },
      "bi-phase": {
        name: "Fórmula bifásica",
        aka: "Bi-phase",
        what: "Uma fórmula com duas camadas que não se misturam. No frasco, elas aparecem como duas camadas separadas.",
        role: "As camadas unem texturas diferentes: uma traz frescor e hidratação, a outra uma sensação macia e sedosa. Ao agitar, as fases se misturam e cada aplicação leva a fórmula completa.",
        tip: "Agite o frasco suavemente antes de cada uso."
      },
      "ampoule": {
        name: "Ampola",
        aka: "Ampoule",
        what: "Um sérum concentrado em pequenos frascos lacrados de uso único.",
        role: "Cada ampola equivale a uma aplicação e fica lacrada até ser aberta, para um uso higiênico e prático.",
        tip: "Use todo o conteúdo da ampola no rosto e no pescoço na mesma aplicação; não guarde uma ampola aberta."
      }
    }
  },

  ar: {
    slug: "ingredient-glossary",
    nav: "قاموس المكوّنات",
    pdLink: "قاموس المكوّنات",
    eyebrow: "دليل العناية",
    title: "قاموس المكوّنات",
    seoTitle: "قاموس المكوّنات: ما هو PDRN وما هو الريتينال؟ | The Liva",
    description: "PDRN والريتينال والببتيدات والبانثينول وحمض الهيالورونيك وغيرها: تعرّفي ببساطة على مكوّنات منتجات The Liva ودور كل منها في روتين العناية.",
    lead: "شرح مبسّط لأبرز المكوّنات ومصطلحات التركيبات في منتجات The Liva: ما هي، وما دورها في العناية بالبشرة، وفي أي من منتجاتنا توجد.",
    jump: "انتقال سريع",
    groups: { ing: "المكوّنات", format: "مصطلحات التركيبة" },
    what: "ما هو؟",
    role: "دوره في العناية",
    tip: "نصيحة",
    inProducts: "يوجد في",
    readMore: "اقرأ المزيد",
    disclaimer: "هذا القاموس لأغراض المعلومات العامة فقط ولا يُغني عن الاستشارة الطبية. إذا كنتِ تعانين من مشكلة جلدية أو كنتِ حاملًا أو مرضعة، فاستشيري طبيبك قبل استخدام أي منتج. القائمة الكاملة للمكوّنات مطبوعة على عبوة كل منتج.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "بولي ديوكسي ريبونيوكليوتيد · في قائمة المكوّنات: Sodium DNA",
        what: "PDRN هو اختصار بولي ديوكسي ريبونيوكليوتيد، وهو جزيء يتكوّن من أجزاء من الحمض النووي. يُستخلص PDRN المستخدم في مستحضرات التجميل تقليديًا من الأسماك مثل السلمون، ويظهر في قائمة المكوّنات غالبًا باسم Sodium DNA.",
        role: "يدعم توازن رطوبة البشرة ويساعدها على أن تبدو أكثر امتلاءً وحيوية وعناية. وبفضل لطفه يناسب روتين معظم أنواع البشرة. يُستخدم PDRN التجميلي على سطح البشرة وهو ليس مثل الإجراءات العلاجية في العيادات.",
        tip: "يمكن استخدامه صباحًا ومساءً، وفي الروتين نفسه مع مكوّنات فعّالة مثل الريتينال."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "PDRN من مصدر نباتي",
        what: "بديل نباتي لـ PDRN. في منتج PDRN 400 يوجد Phyto PDRN المستخلص من نبات Panax من عائلة الجينسنغ، بتركيز 400,000 جزء في المليون كما هو مذكور على العبوة.",
        role: "مثل PDRN، يدعم العناية المركّزة على الترطيب ويساعد البشرة على أن تبدو أنعم وأكثر امتلاءً وتوازنًا.",
        tip: "ضعي المنتجات ذات القوام الكريمي في الخطوة الأخيرة بعد السيروم أو الأمبولة."
      },
      "salmon-egg-extract": {
        name: "خلاصة بيض السلمون",
        aka: "Salmon Egg Extract",
        what: "خلاصة للعناية تُستخلص من بيض السلمون، وتحتوي بشكل طبيعي على البروتينات والدهون والفيتامينات.",
        role: "تمنح البشرة إحساسًا بالتغذية، وتساعدها مع PDRN على أن تبدو أكثر عناية وتوازنًا.",
        tip: "إذا كانت لديكِ حساسية من المكوّنات المستخلصة من الأسماك، فراجعي قائمة المكوّنات قبل الاستخدام."
      },
      "retinal": {
        name: "الريتينال (ريتينالديهيد)",
        aka: "مشتق من فيتامين A · في قائمة المكوّنات: Retinal",
        what: "ينتمي الريتينال إلى عائلة فيتامين A (الريتينويدات). وهو متقدّم بخطوة على الريتينول في عملية التحوّل إلى الشكل الذي تستخدمه البشرة، لذلك يُعرف بأنه بديل أكثر مباشرة للريتينول.",
        role: "يساعد على تجديد سطح البشرة، ويدعم مظهرًا أكثر نعومة وتماسكًا وتوحّدًا في اللون، ويساعد على تقليل مظهر الخطوط الدقيقة.",
        tip: "استخدميه مساءً. ابدئي بـ 2 إلى 3 أمسيات في الأسبوع وزيدي المرات تدريجيًا مع اعتياد البشرة، واستخدمي واقي الشمس نهارًا دائمًا. استشيري طبيبك قبل الاستخدام أثناء الحمل أو الرضاعة."
      },
      "peptides": {
        name: "مركّب الببتيدات",
        aka: "Peptides",
        what: "الببتيدات سلاسل قصيرة من الأحماض الأمينية، ويمكن أن تجمع التركيبات التجميلية عدة ببتيدات معًا في مركّب واحد.",
        role: "يساعد البشرة على أن تبدو أكثر مرونة وتماسكًا. وفي Retinal Shot يكمّل الريتينال كمكوّن للعناية."
      },
      "panthenol": {
        name: "البانثينول (فيتامين B5)",
        aka: "طليعة فيتامين B5 · في قائمة المكوّنات: Panthenol",
        what: "البانثينول هو الصورة الأولية لفيتامين B5 (حمض البانتوثينيك). يجذب الماء، لذا فهو مكوّن مرطّب شائع الاستخدام في العناية بالبشرة.",
        role: "يساعد البشرة على الاحتفاظ بالرطوبة، ويدعم حاجز البشرة ويمنح إحساسًا بالراحة. يحتوي Retinal Shot على 1% من البانثينول لتشعر البشرة بالراحة."
      },
      "vitamin-e": {
        name: "فيتامين E",
        aka: "توكوفيرول",
        what: "فيتامين E فيتامين يذوب في الدهون ومعروف بخصائصه المضادة للأكسدة.",
        role: "يساعد على حماية البشرة من العوامل البيئية، ويمنحها ملمسًا ناعمًا ومظهرًا مشرقًا."
      },
      "hyaluronic-acid": {
        name: "مركّب حمض الهيالورونيك",
        aka: "Hyaluronic Acid",
        what: "حمض الهيالورونيك جزيء موجود طبيعيًا في البشرة أيضًا، ومعروف بقدرته على الاحتفاظ بالماء. وتعني كلمة مركّب عادةً الجمع بين أنواع من حمض الهيالورونيك بأحجام جزيئية مختلفة.",
        role: "يرطّب البشرة بعمق، ويساعد على الاحتفاظ بالرطوبة، ويدعم مظهرًا أكثر امتلاءً ومرونة."
      },
      "bi-phase": {
        name: "تركيبة ثنائية الطور",
        aka: "Bi-phase",
        what: "تركيبة من طبقتين لا تمتزجان، تظهران في العبوة كطبقتين منفصلتين.",
        role: "تجمع الطبقتان بين قوامين مختلفين: إحداهما تمنح الانتعاش والترطيب، والأخرى ملمسًا ناعمًا كالحرير. وعند الرجّ تمتزج الطبقتان لتحصلي على التركيبة كاملة في كل استخدام.",
        tip: "رجّي العبوة برفق قبل كل استخدام."
      },
      "ampoule": {
        name: "الأمبولة",
        aka: "Ampoule",
        what: "سيروم مركّز يأتي في قوارير صغيرة مغلقة للاستخدام مرة واحدة.",
        role: "كل أمبولة تكفي لاستخدام واحد وتبقى مغلقة حتى فتحها، لاستخدام صحي وعملي.",
        tip: "استخدمي محتوى الأمبولة كاملًا على الوجه والرقبة في المرة نفسها، ولا تحتفظي بأمبولة مفتوحة."
      }
    }
  },

  ru: {
    slug: "ingredient-glossary",
    nav: "Словарь ингредиентов",
    pdLink: "Словарь ингредиентов",
    eyebrow: "Гид по уходу",
    title: "Словарь ингредиентов",
    seoTitle: "Словарь ингредиентов: что такое PDRN и ретиналь | The Liva",
    description: "PDRN, ретиналь, пептиды, пантенол, гиалуроновая кислота и другие: простыми словами о том, что входит в средства The Liva и какую роль это играет в уходе.",
    lead: "Ключевые ингредиенты и термины, связанные с формулами средств The Liva, простыми словами: что это такое, какую роль они играют в уходе и в каких наших средствах содержатся.",
    jump: "Перейти к",
    groups: { ing: "Ингредиенты", format: "Термины формул" },
    what: "Что это?",
    role: "Роль в уходе",
    tip: "Совет",
    inProducts: "Содержится в",
    readMore: "Подробнее",
    disclaimer: "Этот словарь носит общий информационный характер и не заменяет консультацию врача. Если у вас есть заболевания кожи, вы беременны или кормите грудью, перед использованием средства проконсультируйтесь с врачом. Полный состав указан на упаковке каждого средства.",
    terms: {
      "pdrn": {
        name: "PDRN (Sodium DNA)",
        aka: "Полидезоксирибонуклеотид · в составе: Sodium DNA",
        what: "PDRN — это полидезоксирибонуклеотид, молекула из фрагментов ДНК. PDRN для косметики традиционно получают из рыбы, например из лосося. В составе средства он обычно указан как Sodium DNA.",
        role: "Поддерживает баланс увлажнённости кожи и помогает ей выглядеть более упругой, сияющей и ухоженной. Благодаря мягкости подходит для ухода за большинством типов кожи. Косметический PDRN наносится на кожу и не равнозначен клиническим процедурам.",
        tip: "Можно использовать утром и вечером, в том числе в одном уходе с активами, например с ретиналем."
      },
      "phyto-pdrn": {
        name: "Phyto PDRN (Panax)",
        aka: "PDRN растительного происхождения",
        what: "Растительная альтернатива PDRN. В PDRN 400 содержится Phyto PDRN из растения Panax семейства женьшеня — 400 000 ppm, как указано на упаковке.",
        role: "Как и PDRN, поддерживает увлажняющий уход и помогает коже выглядеть более мягкой, упругой и сбалансированной.",
        tip: "Кремовые текстуры наносите последними, после сыворотки или ампулы."
      },
      "salmon-egg-extract": {
        name: "Экстракт икры лосося",
        aka: "Salmon Egg Extract",
        what: "Ухаживающий экстракт, получаемый из икры лосося. Естественным образом содержит белки, липиды и витамины.",
        role: "Дарит коже ощущение питания и вместе с PDRN помогает ей выглядеть более ухоженной и сбалансированной.",
        tip: "Если вы чувствительны к ингредиентам рыбного происхождения, перед использованием проверьте состав."
      },
      "retinal": {
        name: "Ретиналь (ретинальдегид)",
        aka: "Производное витамина A · в составе: Retinal",
        what: "Ретиналь относится к семейству витамина A (ретиноидам). В процессе превращения в форму, которую использует кожа, он на шаг опережает ретинол, поэтому его считают более прямой альтернативой ретинолу.",
        role: "Помогает обновлять поверхность кожи. Способствует более гладкому, подтянутому и ровному виду и помогает уменьшить видимость мелких морщин.",
        tip: "Используйте вечером. Начните с 2–3 вечеров в неделю, постепенно увеличивайте частоту по мере привыкания кожи и днём обязательно наносите солнцезащитное средство. Во время беременности и кормления грудью перед использованием проконсультируйтесь с врачом."
      },
      "peptides": {
        name: "Пептидный комплекс",
        aka: "Peptides",
        what: "Пептиды — это короткие цепочки аминокислот. В косметических формулах несколько пептидов могут сочетаться в комплекс.",
        role: "Помогает коже выглядеть более эластичной и подтянутой. В Retinal Shot дополняет ретиналь как ухаживающий ингредиент."
      },
      "panthenol": {
        name: "Пантенол (витамин B5)",
        aka: "Провитамин B5 · в составе: Panthenol",
        what: "Пантенол — предшественник витамина B5 (пантотеновой кислоты). Он притягивает воду, поэтому это увлажняющий ингредиент, широко используемый в уходе за кожей.",
        role: "Помогает коже удерживать влагу, поддерживает защитный барьер и дарит успокаивающее ощущение. Retinal Shot содержит 1% пантенола для комфорта кожи."
      },
      "vitamin-e": {
        name: "Витамин E",
        aka: "Токоферол",
        what: "Витамин E — жирорастворимый витамин, известный своими антиоксидантными свойствами.",
        role: "Помогает защищать кожу от воздействия окружающей среды, делает её мягкой на ощупь и сияющей на вид."
      },
      "hyaluronic-acid": {
        name: "Комплекс гиалуроновой кислоты",
        aka: "Hyaluronic Acid",
        what: "Гиалуроновая кислота — молекула, которая естественным образом есть и в коже и известна способностью удерживать воду. Слово «комплекс» обычно означает сочетание гиалуроновых кислот с разным размером молекул.",
        role: "Глубоко увлажняет, помогает удерживать влагу и придаёт коже более упругий и эластичный вид."
      },
      "bi-phase": {
        name: "Двухфазная формула",
        aka: "Bi-phase",
        what: "Формула из двух несмешивающихся слоёв. Во флаконе они видны как два отдельных слоя.",
        role: "Слои сочетают разные текстуры: один дарит свежесть и увлажнение, другой — мягкость и шелковистость. При встряхивании фазы смешиваются, и каждое нанесение содержит всю формулу.",
        tip: "Аккуратно встряхивайте флакон перед каждым использованием."
      },
      "ampoule": {
        name: "Ампула",
        aka: "Ampoule",
        what: "Концентрированная сыворотка в маленьких запаянных флаконах для однократного применения.",
        role: "Одной ампулы хватает на одно нанесение, и до вскрытия она остаётся закрытой — это гигиенично и удобно.",
        tip: "Используйте всё содержимое ампулы на лицо и шею за одно нанесение; вскрытую ампулу не храните."
      }
    }
  }
};
