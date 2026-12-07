// "Hangi ürün bana uygun?" testi (her dilde).
// SCORES: her sorunun her seçeneği, ürünlere puan verir. Son soru (rutin uzunluğu)
// puan vermez; kaç ürün önerileceğini belirler (STEPS). Eşit puanda TIE_ORDER sırası kullanılır.
// Metinlerde tıbbi iddia olmamalı: "tedavi eder" yerine "görünümüne yardımcı olur".

export const SCORES = [
  // 1. Cilt ihtiyacı
  [
    { "retinal-shot": 3, "pdrn-ball-serum": 1 },
    { "pdrn-400": 3, "pdrn-glow-shot": 1, "pdrn-glow-mist": 1 },
    { "pdrn-glow-shot": 3, "pdrn-glow-mist": 1 },
    { "pdrn-ball-serum": 3, "pdrn-400": 1 }
  ],
  // 2. Cilt tipi (son seçenek "hassas": sonuçta deneme notu gösterilir)
  [
    { "pdrn-400": 2, "pdrn-glow-shot": 1 },
    { "pdrn-ball-serum": 1, "pdrn-glow-shot": 1 },
    { "pdrn-ball-serum": 1, "pdrn-glow-mist": 1 },
    { "pdrn-400": 1, "pdrn-glow-mist": 1, "retinal-shot": -1 }
  ],
  // 3. Bakım zamanı
  [
    { "pdrn-ball-serum": 1, "pdrn-glow-shot": 1, "pdrn-glow-mist": 1 },
    { "retinal-shot": 2, "pdrn-400": 1 },
    { "pdrn-glow-mist": 3 },
    {}
  ],
  // 4. Doku tercihi
  [
    { "pdrn-400": 2, "retinal-shot": 1 },
    { "pdrn-ball-serum": 2 },
    { "pdrn-glow-shot": 2 },
    { "pdrn-glow-mist": 2 }
  ]
];
export const STEPS = [1, 2, 3]; // 5. soru: önerilecek ürün sayısı
export const SENSITIVE = [1, 3]; // [soru, seçenek]: hassas cilt
export const TIE_ORDER = ["pdrn-400", "pdrn-ball-serum", "pdrn-glow-shot", "pdrn-glow-mist", "retinal-shot"];

export default {
  tr: {
    slug: "hangi-urun-bana-uygun",
    nav: "Ürün testi",
    cta: "Hangi ürün bana uygun?",
    title: "Hangi ürün bana uygun?",
    seoTitle: "Hangi Ürün Bana Uygun? 5 Soruluk Cilt Bakım Testi | The Liva",
    description: "5 kısa soruyu yanıtlayın, cildinizin ihtiyacına ve rutininize uygun The Liva ürününü bulun: Retinal Shot, PDRN 400, Bounce Ball Serum, Glow Face Mist veya Glow Shot.",
    eyebrow: "Ürün testi",
    lead: "Beş kısa soru, bir dakikadan kısa sürer. Yanıtlarınıza göre size en uygun ürünü ve rutininizi tamamlayabilecek ürünleri gösteririz.",
    progress: "Soru {n} / {t}",
    back: "Geri",
    questions: [
      { q: "Cildinizde en çok neye bakım yapmak istiyorsunuz?", a: ["İnce çizgiler ve sıkılık kaybı görünümü", "Kuruluk ve gerginlik hissi", "Mat, ışıltısız bir görünüm", "Dolgunluk ve esneklik kaybı, pürüzlü doku"] },
      { q: "Cilt tipiniz hangisine daha yakın?", a: ["Kuru", "Normal", "Karma veya yağlı", "Hassas"] },
      { q: "Bakımınıza en çok ne zaman vakit ayırıyorsunuz?", a: ["Sabah, güne başlarken", "Akşam, yatmadan önce", "Gün içinde, kısa bir tazelenme için", "Fark etmez"] },
      { q: "Hangi dokuyu seversiniz?", a: ["Zengin, besleyici bir krem", "Hafif, hızlı emilen bir serum", "Tek kullanımlık ampulde yoğun bakım", "Yüze sıkılan ferah bir sprey"] },
      { q: "Rutininiz kaç adımdan oluşsun?", a: ["Tek bir ürün yeter", "İki ürün", "Birkaç adımlı tam bir rutin"] }
    ],
    resultEyebrow: "Sonucunuz",
    match: "Size en uygun ürün",
    also: "Rutininizi tamamlayabilir",
    details: "Ürünü incele",
    routine: "Bakım rutinini gör",
    retake: "Testi yeniden çöz",
    why: {
      "retinal-shot": "Akşam rutininde, retinal desteğiyle daha pürüzsüz ve sıkı bir cilt görünümüne yardımcı olur.",
      "pdrn-400": "Zengin dokusuyla yoğun nem kazandırmaya yardımcı olur ve cilt bariyerini destekler.",
      "pdrn-ball-serum": "Hafif, çift fazlı yapısıyla daha dolgun, esnek ve pürüzsüz bir görünüme yardımcı olur.",
      "pdrn-glow-mist": "Gün içinde saniyeler içinde uygulanır; ferah bir nem hissi ve doğal ışıltı verir.",
      "pdrn-glow-shot": "Tek kullanımlık ampullerde yoğun nem desteği ve canlı, ışıltılı bir görünüm sunar."
    },
    retinalNote: "Retinal Shot’a yeni başlıyorsanız haftada 2-3 akşamla başlayın ve gündüz güneş koruyucu kullanın. Hamilelik veya emzirme döneminde kullanmadan önce doktorunuza danışın.",
    sensitiveNote: "Hassas ciltlerde yeni bir ürünü önce küçük bir alanda denemenizi öneririz.",
    note: "Bu test, yanıtlarınıza göre genel bir ürün önerisi sunar; tıbbi bir değerlendirme değildir. Cildinizle ilgili bir sorun için dermatoloğa danışın.",
    noscript: "Testi kullanmak için tarayıcınızda JavaScript’i açın. Tüm ürünlerimizi aşağıda görebilirsiniz.",
    pdLink: "Hangi ürünün size uygun olduğunu bulun"
  },
  en: {
    slug: "product-quiz",
    nav: "Product quiz",
    cta: "Which product is right for me?",
    title: "Which product is right for me?",
    seoTitle: "Which Product Is Right for Me? 5-Question Skincare Quiz | The Liva",
    description: "Answer 5 short questions to find the The Liva product that suits your skin’s needs and your routine: Retinal Shot, PDRN 400, Bounce Ball Serum, Glow Face Mist or Glow Shot.",
    eyebrow: "Product quiz",
    lead: "Five short questions, less than a minute. Based on your answers, we show the product that suits you best and the ones that can complete your routine.",
    progress: "Question {n} of {t}",
    back: "Back",
    questions: [
      { q: "What would you most like to care for in your skin?", a: ["The look of fine lines and loss of firmness", "A dry, tight feeling", "A dull, lacklustre look", "Loss of plumpness and bounce, uneven texture"] },
      { q: "Which is closest to your skin type?", a: ["Dry", "Normal", "Combination or oily", "Sensitive"] },
      { q: "When do you usually make time for skincare?", a: ["In the morning, to start the day", "In the evening, before bed", "During the day, for a quick refresh", "Any time"] },
      { q: "Which texture do you prefer?", a: ["A rich, nourishing cream", "A light, fast-absorbing serum", "Intensive care in single-use ampoules", "A refreshing face mist"] },
      { q: "How many steps should your routine have?", a: ["One product is enough", "Two products", "A full routine with several steps"] }
    ],
    resultEyebrow: "Your result",
    match: "Your best match",
    also: "To complete your routine",
    details: "View product",
    routine: "See the skincare routine",
    retake: "Take the quiz again",
    why: {
      "retinal-shot": "For your evening routine: retinal helps skin look smoother and firmer.",
      "pdrn-400": "Its rich texture helps deliver intense moisture and supports the skin barrier.",
      "pdrn-ball-serum": "Its light, two-phase texture helps skin look plumper, bouncier and smoother.",
      "pdrn-glow-mist": "Applied in seconds during the day for a fresh feel of moisture and a natural glow.",
      "pdrn-glow-shot": "Single-use ampoules with intense moisture for a radiant, fresh-looking complexion."
    },
    retinalNote: "If you are new to Retinal Shot, start with 2–3 evenings a week and use sunscreen during the day. If you are pregnant or breastfeeding, ask your doctor before use.",
    sensitiveNote: "For sensitive skin, we recommend trying a new product on a small area first.",
    note: "This quiz gives a general product suggestion based on your answers; it is not a medical assessment. For any skin concern, please see a dermatologist.",
    noscript: "Please enable JavaScript to use the quiz. You can see all our products below.",
    pdLink: "Find the product that suits you"
  },
  de: {
    slug: "produkt-test",
    nav: "Produkttest",
    cta: "Welches Produkt passt zu mir?",
    title: "Welches Produkt passt zu mir?",
    seoTitle: "Welches Produkt passt zu mir? Hautpflege-Test in 5 Fragen | The Liva",
    description: "Beantworten Sie 5 kurze Fragen und finden Sie das The Liva Produkt, das zu Ihrer Haut und Routine passt: Retinal Shot, PDRN 400, Bounce Ball Serum, Glow Face Mist oder Glow Shot.",
    eyebrow: "Produkttest",
    lead: "Fünf kurze Fragen, weniger als eine Minute. Anhand Ihrer Antworten zeigen wir das Produkt, das am besten zu Ihnen passt, und Produkte, die Ihre Routine ergänzen.",
    progress: "Frage {n} von {t}",
    back: "Zurück",
    questions: [
      { q: "Worauf möchten Sie bei Ihrer Hautpflege am meisten achten?", a: ["Feine Linien und nachlassende Festigkeit", "Trockenheits- und Spannungsgefühl", "Ein fahler, glanzloser Teint", "Weniger Fülle und Elastizität, unebene Hautstruktur"] },
      { q: "Welcher Hauttyp trifft am ehesten auf Sie zu?", a: ["Trocken", "Normal", "Mischhaut oder fettig", "Empfindlich"] },
      { q: "Wann nehmen Sie sich meist Zeit für die Pflege?", a: ["Morgens, zum Start in den Tag", "Abends, vor dem Schlafengehen", "Tagsüber, für eine kurze Erfrischung", "Egal wann"] },
      { q: "Welche Textur mögen Sie?", a: ["Eine reichhaltige, pflegende Creme", "Ein leichtes, schnell einziehendes Serum", "Intensivpflege in Einzelampullen", "Ein erfrischendes Gesichtsspray"] },
      { q: "Wie viele Schritte soll Ihre Routine haben?", a: ["Ein Produkt reicht", "Zwei Produkte", "Eine vollständige Routine mit mehreren Schritten"] }
    ],
    resultEyebrow: "Ihr Ergebnis",
    match: "Passt am besten zu Ihnen",
    also: "Ergänzt Ihre Routine",
    details: "Zum Produkt",
    routine: "Zur Pflegeroutine",
    retake: "Test wiederholen",
    why: {
      "retinal-shot": "Für die Abendroutine: Retinal hilft, die Haut glatter und straffer aussehen zu lassen.",
      "pdrn-400": "Die reichhaltige Textur spendet intensive Feuchtigkeit und unterstützt die Hautbarriere.",
      "pdrn-ball-serum": "Die leichte, zweiphasige Textur hilft, die Haut praller, elastischer und glatter aussehen zu lassen.",
      "pdrn-glow-mist": "In Sekunden aufgetragen, auch unterwegs: frisches Feuchtigkeitsgefühl und natürlicher Glow.",
      "pdrn-glow-shot": "Einzelampullen mit intensiver Feuchtigkeit für einen strahlenden, frischen Teint."
    },
    retinalNote: "Wenn Sie mit Retinal Shot beginnen, verwenden Sie es zunächst an 2–3 Abenden pro Woche und tragen Sie tagsüber Sonnenschutz. In Schwangerschaft und Stillzeit fragen Sie vor der Anwendung Ihre Ärztin oder Ihren Arzt.",
    sensitiveNote: "Bei empfindlicher Haut empfehlen wir, ein neues Produkt zuerst an einer kleinen Stelle zu testen.",
    note: "Dieser Test gibt eine allgemeine Produktempfehlung anhand Ihrer Antworten; er ist keine medizinische Beurteilung. Bei Hautproblemen wenden Sie sich bitte an eine Dermatologin oder einen Dermatologen.",
    noscript: "Bitte aktivieren Sie JavaScript, um den Test zu nutzen. Alle Produkte finden Sie unten.",
    pdLink: "Finden Sie das passende Produkt"
  },
  pt: {
    slug: "qual-produto",
    nav: "Teste de produto",
    cta: "Qual produto é ideal para mim?",
    title: "Qual produto é ideal para mim?",
    seoTitle: "Qual Produto É Ideal para Mim? Teste de Skincare em 5 Perguntas | The Liva",
    description: "Responda 5 perguntas rápidas e descubra o produto The Liva ideal para a sua pele e a sua rotina: Retinal Shot, PDRN 400, Bounce Ball Serum, Glow Face Mist ou Glow Shot.",
    eyebrow: "Teste de produto",
    lead: "Cinco perguntas rápidas, menos de um minuto. Com base nas suas respostas, mostramos o produto ideal para você e os que podem completar a sua rotina.",
    progress: "Pergunta {n} de {t}",
    back: "Voltar",
    questions: [
      { q: "Com o que você mais quer cuidar na sua pele?", a: ["Aparência de linhas finas e perda de firmeza", "Sensação de ressecamento e repuxamento", "Aparência opaca, sem viço", "Perda de volume e elasticidade, textura irregular"] },
      { q: "Qual tipo de pele é mais parecido com o seu?", a: ["Seca", "Normal", "Mista ou oleosa", "Sensível"] },
      { q: "Quando você costuma reservar tempo para a sua pele?", a: ["De manhã, para começar o dia", "À noite, antes de dormir", "Durante o dia, para refrescar", "Tanto faz"] },
      { q: "Qual textura você prefere?", a: ["Um creme rico e nutritivo", "Um sérum leve, de rápida absorção", "Cuidado intensivo em ampolas de uso único", "Uma bruma facial refrescante"] },
      { q: "Quantos passos sua rotina deve ter?", a: ["Um produto basta", "Dois produtos", "Uma rotina completa com vários passos"] }
    ],
    resultEyebrow: "Seu resultado",
    match: "O produto ideal para você",
    also: "Para completar sua rotina",
    details: "Ver produto",
    routine: "Ver a rotina de cuidados",
    retake: "Refazer o teste",
    why: {
      "retinal-shot": "Para a rotina da noite: o retinal ajuda a pele a parecer mais lisa e firme.",
      "pdrn-400": "Sua textura rica ajuda a hidratar intensamente e apoia a barreira da pele.",
      "pdrn-ball-serum": "Sua textura leve e bifásica ajuda a pele a parecer mais volumosa, elástica e lisa.",
      "pdrn-glow-mist": "Aplicada em segundos durante o dia, traz sensação de frescor, hidratação e brilho natural.",
      "pdrn-glow-shot": "Ampolas de uso único com hidratação intensa para uma pele com aparência viçosa e luminosa."
    },
    retinalNote: "Se você está começando com o Retinal Shot, use 2–3 noites por semana no início e aplique protetor solar durante o dia. Na gravidez ou amamentação, consulte seu médico antes de usar.",
    sensitiveNote: "Para pele sensível, recomendamos testar um produto novo primeiro em uma pequena área.",
    note: "Este teste dá uma sugestão geral de produto com base nas suas respostas; não é uma avaliação médica. Para qualquer problema de pele, consulte um dermatologista.",
    noscript: "Ative o JavaScript para usar o teste. Você pode ver todos os nossos produtos abaixo.",
    pdLink: "Descubra o produto ideal para você"
  },
  ar: {
    slug: "product-quiz",
    nav: "اختبار المنتج",
    cta: "أي منتج يناسبني؟",
    title: "أي منتج يناسبني؟",
    seoTitle: "أي منتج يناسبني؟ اختبار العناية بالبشرة في 5 أسئلة | The Liva",
    description: "أجب عن 5 أسئلة قصيرة لتجد منتج The Liva المناسب لاحتياجات بشرتك وروتينك: Retinal Shot أو PDRN 400 أو Bounce Ball Serum أو Glow Face Mist أو Glow Shot.",
    eyebrow: "اختبار المنتج",
    lead: "خمسة أسئلة قصيرة تستغرق أقل من دقيقة. بناءً على إجاباتك نعرض لك المنتج الأنسب والمنتجات التي تكمل روتينك.",
    progress: "السؤال {n} من {t}",
    back: "رجوع",
    questions: [
      { q: "بماذا تريد العناية أكثر في بشرتك؟", a: ["مظهر الخطوط الدقيقة وفقدان الشدّ", "الإحساس بالجفاف والشدّ", "مظهر باهت يفتقر إلى الإشراق", "فقدان الامتلاء والمرونة وملمس غير متساوٍ"] },
      { q: "أي نوع بشرة هو الأقرب إلى بشرتك؟", a: ["جافة", "عادية", "مختلطة أو دهنية", "حساسة"] },
      { q: "متى تخصص عادةً وقتًا للعناية بالبشرة؟", a: ["صباحًا مع بداية اليوم", "مساءً قبل النوم", "خلال اليوم لانتعاش سريع", "لا يهم"] },
      { q: "أي قوام تفضل؟", a: ["كريم غني ومغذٍّ", "سيروم خفيف سريع الامتصاص", "عناية مكثفة في أمبولات للاستخدام الواحد", "رذاذ منعش للوجه"] },
      { q: "كم خطوة تريد في روتينك؟", a: ["منتج واحد يكفي", "منتجان", "روتين كامل بعدة خطوات"] }
    ],
    resultEyebrow: "نتيجتك",
    match: "المنتج الأنسب لك",
    also: "لإكمال روتينك",
    details: "عرض المنتج",
    routine: "عرض روتين العناية",
    retake: "إعادة الاختبار",
    why: {
      "retinal-shot": "لروتين المساء: يساعد الريتينال على أن تبدو البشرة أنعم وأكثر شدًّا.",
      "pdrn-400": "قوامه الغني يساعد على ترطيب مكثف ويدعم حاجز البشرة.",
      "pdrn-ball-serum": "قوامه الخفيف ثنائي الطور يساعد على مظهر أكثر امتلاءً ومرونة ونعومة.",
      "pdrn-glow-mist": "يُرش في ثوانٍ خلال اليوم ليمنح إحساسًا بالانتعاش والترطيب وإشراقة طبيعية.",
      "pdrn-glow-shot": "أمبولات للاستخدام الواحد بترطيب مكثف لمظهر مشرق ونضر."
    },
    retinalNote: "إذا كنت تبدأ باستخدام Retinal Shot فاستخدمه 2–3 أمسيات في الأسبوع في البداية، واستخدم واقي الشمس نهارًا. أثناء الحمل أو الرضاعة استشر طبيبك قبل الاستخدام.",
    sensitiveNote: "للبشرة الحساسة ننصح بتجربة أي منتج جديد على منطقة صغيرة أولًا.",
    note: "يقدم هذا الاختبار اقتراحًا عامًا للمنتج بناءً على إجاباتك، وهو ليس تقييمًا طبيًا. لأي مشكلة في البشرة استشر طبيب الجلدية.",
    noscript: "فعّل JavaScript لاستخدام الاختبار. يمكنك رؤية جميع منتجاتنا أدناه.",
    pdLink: "اعثر على المنتج المناسب لك"
  },
  ru: {
    slug: "product-quiz",
    nav: "Подбор средства",
    cta: "Какое средство мне подходит?",
    title: "Какое средство мне подходит?",
    seoTitle: "Какое средство мне подходит? Тест по уходу за кожей из 5 вопросов | The Liva",
    description: "Ответьте на 5 коротких вопросов и найдите средство The Liva для потребностей вашей кожи и вашего ухода: Retinal Shot, PDRN 400, Bounce Ball Serum, Glow Face Mist или Glow Shot.",
    eyebrow: "Подбор средства",
    lead: "Пять коротких вопросов, меньше минуты. По вашим ответам мы покажем средство, которое подходит вам лучше всего, и те, что дополнят ваш уход.",
    progress: "Вопрос {n} из {t}",
    back: "Назад",
    questions: [
      { q: "О чём в уходе за кожей вы думаете больше всего?", a: ["Мелкие морщинки и потеря упругости", "Ощущение сухости и стянутости", "Тусклый вид без сияния", "Потеря упругости и объёма, неровный рельеф"] },
      { q: "Какой тип кожи ближе всего к вашему?", a: ["Сухая", "Нормальная", "Комбинированная или жирная", "Чувствительная"] },
      { q: "Когда вы обычно уделяете время уходу?", a: ["Утром, в начале дня", "Вечером, перед сном", "Днём, чтобы освежиться", "Не важно"] },
      { q: "Какая текстура вам нравится?", a: ["Насыщенный питательный крем", "Лёгкая, быстро впитывающаяся сыворотка", "Интенсивный уход в одноразовых ампулах", "Освежающий спрей для лица"] },
      { q: "Сколько шагов должно быть в вашем уходе?", a: ["Достаточно одного средства", "Два средства", "Полный уход из нескольких шагов"] }
    ],
    resultEyebrow: "Ваш результат",
    match: "Подходит вам лучше всего",
    also: "Дополнит ваш уход",
    details: "Подробнее",
    routine: "Смотреть схему ухода",
    retake: "Пройти тест заново",
    why: {
      "retinal-shot": "Для вечернего ухода: ретиналь помогает коже выглядеть более гладкой и подтянутой.",
      "pdrn-400": "Насыщенная текстура помогает интенсивно увлажнить кожу и поддерживает её защитный барьер.",
      "pdrn-ball-serum": "Лёгкая двухфазная текстура помогает коже выглядеть более упругой, наполненной и гладкой.",
      "pdrn-glow-mist": "Наносится за секунды в течение дня: свежесть, увлажнение и естественное сияние.",
      "pdrn-glow-shot": "Одноразовые ампулы с интенсивным увлажнением для сияющего, свежего вида кожи."
    },
    retinalNote: "Если вы только начинаете использовать Retinal Shot, наносите его 2–3 вечера в неделю и днём пользуйтесь солнцезащитным средством. Во время беременности и кормления грудью проконсультируйтесь с врачом перед применением.",
    sensitiveNote: "Для чувствительной кожи рекомендуем сначала проверить новое средство на небольшом участке.",
    note: "Этот тест даёт общую рекомендацию по средству на основе ваших ответов и не является медицинской оценкой. При проблемах с кожей обратитесь к дерматологу.",
    noscript: "Включите JavaScript, чтобы пройти тест. Все наши средства представлены ниже.",
    pdLink: "Подберите подходящее средство"
  }
};
