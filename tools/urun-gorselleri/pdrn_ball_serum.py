from common import *

PID = "pdrn-ball-serum"
W = "#ffffff"
D = "#2d2d2d"
DK = {"thr": 25}
IMAGES = {
  1: {
    "erase": [((716, 130, 758, 860), "light", {"thr": 35})],
    "texts": [
      {"box": (716, 130, 758, 860), "rotate": 90, "size": 30, "w": 500, "color": W, "valign": "middle", "wrap": False,
       "t": {"en": "HYDRATION, ELASTICITY AND GLOW IN ONE", "de": "FEUCHTIGKEIT, ELASTIZITÄT UND GLOW IN EINEM", "pt": "HIDRATAÇÃO, ELASTICIDADE E BRILHO EM UM", "ar": "ترطيب ومرونة وإشراق في منتج واحد", "ru": "УВЛАЖНЕНИЕ, ЭЛАСТИЧНОСТЬ И СИЯНИЕ"}},
    ],
  },
  3: {
    "erase": [((10, 870, 800, 932), "dark", DK), ((100, 985, 700, 1050), "dark", DK)],
    "texts": label_row(873, 935, "#222222", [
      {"en": "Neck Wrinkles", "de": "Halsfalten", "pt": "Rugas do pescoço", "ar": "تجاعيد الرقبة", "ru": "Морщины на шее"},
      {"en": "Wrinkles Around the Eyes", "de": "Fältchen um die Augen", "pt": "Rugas ao redor dos olhos", "ar": "تجاعيد حول العين", "ru": "Морщины вокруг глаз"},
      {"en": "Wrinkles Around the Lips", "de": "Fältchen um die Lippen", "pt": "Rugas ao redor dos lábios", "ar": "تجاعيد حول الشفاه", "ru": "Морщины вокруг губ"},
      {"en": "Dark Spots and Dry Skin", "de": "Pigmentflecken und trockene Haut", "pt": "Manchas e pele seca", "ar": "البقع والبشرة الجافة", "ru": "Пигментация и сухость"},
    ]) + [{"box": (60, 990, 740, 1048), "size": 44, "w": 300, "color": "#333333", "align": "center", "valign": "middle", "t": WHAT_FOR}],
  },
  4: {
    "erase": [((35, 790, 425, 1010), "dark", DK)],
    "texts": [
      {"box": (40, 792, 422, 840), "size": 20, "w": 700, "color": D, "lh": 1.2,
       "t": {"en": "PDRN (Sodium DNA) & Salmon Egg Extract", "de": "PDRN (Sodium DNA) & Lachsei-Extrakt", "pt": "PDRN (Sodium DNA) & extrato de ovas de salmão", "ar": "PDRN (Sodium DNA) وخلاصة بيض السلمون", "ru": "PDRN (Sodium DNA) и экстракт икры лосося"}},
      {"box": (40, 842, 422, 890), "size": 20, "color": "#3a3a3a", "lh": 1.2,
       "t": {"en": "Helps skin look more cared-for and balanced.", "de": "Lässt die Haut gepflegter und ausgeglichener aussehen.", "pt": "Ajuda a pele a parecer mais cuidada e equilibrada.", "ar": "يساعد البشرة على أن تبدو أكثر عناية وتوازنًا.", "ru": "Помогает коже выглядеть ухоженной и сбалансированной."}},
      {"box": (40, 908, 422, 934), "size": 20, "w": 700, "color": D,
       "t": {"en": "Bounce Ball Technology", "de": "Bounce-Ball-Technologie", "pt": "Tecnologia Bounce Ball", "ar": "تقنية Bounce Ball", "ru": "Технология Bounce Ball"}},
      {"box": (40, 936, 422, 1008), "size": 20, "color": "#3a3a3a", "lh": 1.2,
       "t": {"en": "The special capsule in the serum gives a fresh experience with every use and makes your routine more effective.", "de": "Die besondere Kapsel im Serum sorgt bei jeder Anwendung für Frische und macht die Pflege wirkungsvoller.", "pt": "A cápsula especial do sérum traz frescor a cada uso e torna sua rotina mais eficaz.", "ar": "الكبسولة الخاصة في السيروم تمنح انتعاشًا مع كل استخدام وتجعل روتينك أكثر فاعلية.", "ru": "Особая капсула в сыворотке дарит свежесть при каждом применении и делает уход эффективнее."}},
    ],
  },
  5: {
    "erase": [((25, 785, 250, 1040), "dark", {"thr": 30}), ((545, 785, 795, 1040), "dark", {"thr": 30})],
    "texts": [
      {"box": (25, 788, 242, 826), "size": 31, "w": 700, "color": D, "align": "right", "t": BEFORE},
      {"box": (553, 788, 795, 826), "size": 31, "w": 700, "color": D, "t": AFTER},
      {"box": (40, 846, 242, 898), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Duller, tired look", "de": "Fahles, müdes Aussehen", "pt": "Aspecto opaco e cansado", "ar": "مظهر باهت ومتعب", "ru": "Тусклый, усталый вид"}},
      {"box": (40, 918, 242, 970), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Uneven-looking skin tone", "de": "Ungleichmäßiger Hautton", "pt": "Tom de pele irregular", "ar": "لون بشرة غير موحّد", "ru": "Неровный тон кожи"}},
      {"box": (40, 990, 242, 1040), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Visible fine lines", "de": "Sichtbare feine Linien", "pt": "Linhas finas visíveis", "ar": "خطوط دقيقة ظاهرة", "ru": "Заметные мелкие морщины"}},
      {"box": (553, 846, 795, 898), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "More radiant, glowing look", "de": "Strahlenderes, frischeres Aussehen", "pt": "Aspecto mais viçoso e luminoso", "ar": "مظهر أكثر حيوية وإشراقًا", "ru": "Более сияющий вид"}},
      {"box": (553, 918, 795, 970), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "More balanced, even tone", "de": "Ausgeglichenerer Hautton", "pt": "Tom mais uniforme", "ar": "لون أكثر توازنًا وتوحّدًا", "ru": "Более ровный тон"}},
      {"box": (553, 990, 795, 1040), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Smoother, plumper look", "de": "Glatteres, pralleres Aussehen", "pt": "Aspecto mais liso e preenchido", "ar": "مظهر أنعم وأكثر امتلاءً", "ru": "Более гладкий, упругий вид"}},
    ],
  },
  6: {
    "erase": [((114, 603, 328, 637), "light", {"thr": 30}), ((108, 640, 545, 765), "light", {"thr": 15, "grow": 3, "radius": 6, "kern": 51}),
              ((112, 765, 560, 862), "light", {"thr": 15, "grow": 3, "radius": 5, "kern": 31}), ((112, 897, 775, 1112), "light", {"thr": 12, "grow": 3, "radius": 5, "kern": 31})],
    "texts": [
      {"box": (118, 604, 326, 636), "size": 22, "w": 400, "color": W, "align": "center", "valign": "middle",
       "t": {"en": "Of those who tried it", "de": "Im Anwendertest", "pt": "Das que testaram", "ar": "من المجرّبات", "ru": "Из тех, кто пробовал"}},
      {"box": (110, 640, 560, 768), "size": 128, "w": 800, "color": W, "shadow": 3, "latin": True,
       "t": {"en": "85%", "de": "85 %", "pt": "85%", "ar": "85%", "ru": "85%"}},
      {"box": (118, 768, 600, 862), "size": 36, "w": 600, "color": W, "lh": 1.2, "shadow": 3,
       "t": {"en": "saw more radiant, smoother skin", "de": "strahlendere, glattere Haut", "pt": "pele mais viçosa e lisa", "ar": "لاحظن بشرة أكثر حيوية ونعومة", "ru": "отметили более сияющую и гладкую кожу"}},
      {"box": (118, 900, 770, 924), "size": 17, "color": W, "shadow": 2,
       "t": {"en": "Helps skin look more balanced, cared-for and radiant.", "de": "Lässt die Haut ausgeglichener, gepflegter und strahlender aussehen.", "pt": "Ajuda a pele a parecer mais equilibrada, cuidada e viçosa.", "ar": "يساعد البشرة على أن تبدو أكثر توازنًا وعناية وحيوية.", "ru": "Помогает коже выглядеть ровной, ухоженной и сияющей."}},
      {"box": (118, 945, 770, 995), "size": 17, "color": W, "lh": 1.3, "shadow": 2,
       "t": {"en": "Its special formula activates when shaken before each use and gives a fresh feeling of care the moment it meets your skin.", "de": "Die besondere Formel wird vor jeder Anwendung durch Schütteln aktiviert und schenkt sofort ein frisches Pflegegefühl.", "pt": "A fórmula especial é ativada ao agitar antes de cada uso e traz uma sensação de frescor ao tocar a pele.", "ar": "تتفعّل تركيبته الخاصة بالرج قبل كل استخدام، وتمنح إحساسًا منعشًا بالعناية فور ملامسة البشرة.", "ru": "Особая формула активируется при встряхивании и дарит ощущение свежести сразу при нанесении."}},
      {"box": (118, 1022, 770, 1110), "size": 17, "w": 700, "color": W, "lh": 1.6, "shadow": 2,
       "t": {"en": "Light & comfortable texture | Never sticky\nAbsorbs quickly | Suitable for daily use\nWears comfortably under makeup and sunscreen",
             "de": "Leichte, angenehme Textur | Klebt nicht\nZieht schnell ein | Für die tägliche Anwendung\nIdeal unter Make-up und Sonnenschutz",
             "pt": "Textura leve e confortável | Não pegajosa\nAbsorção rápida | Para uso diário\nPode ser usado sob maquiagem e protetor solar",
             "ar": "قوام خفيف ومريح | لا يترك إحساسًا لزجًا\nسريع الامتصاص | مناسب للاستخدام اليومي\nيمكن استخدامه تحت المكياج وواقي الشمس",
             "ru": "Лёгкая, комфортная текстура | Не липнет\nБыстро впитывается | Для ежедневного ухода\nКомфортно под макияж и SPF"}},
    ],
  },
  7: {
    "erase": [((636, 228, 724, 648), "dark", DK), ((50, 955, 400, 1112), "dark", DK)],
    "texts": [
      {"box": (640, 232, 722, 645), "rotate": 90, "size": 24, "w": 400, "color": "#222222", "lh": 1.15, "valign": "middle", "upper": True,
       "t": {"en": "Helps improve skin texture without irritating the skin", "de": "Hilft, die Hautstruktur zu verbessern, ohne die Haut zu reizen", "pt": "Ajuda a melhorar a textura da pele sem irritá-la", "ar": "يساعد على تحسين ملمس البشرة دون تهييجها", "ru": "Помогает улучшить текстуру кожи без раздражения"}},
      {"box": (55, 958, 400, 984), "size": 19, "w": 700, "color": D, "t": HOW_TO},
      {"box": (55, 984, 400, 1052), "size": 18, "color": "#333333", "lh": 1.25,
       "t": {"en": "Shake the bottle gently\nApply a few drops to clean skin\nMassage in", "de": "Flasche sanft schütteln\nEinige Tropfen auf saubere Haut geben\nEinmassieren", "pt": "Agite o frasco suavemente\nAplique algumas gotas na pele limpa\nMassageie até absorver", "ar": "رجّي العبوة بلطف\nضعي بضع قطرات على بشرة نظيفة\nدلّكي حتى يمتص", "ru": "Аккуратно встряхните флакон\nНанесите несколько капель\nВмассируйте"}},
      {"box": (55, 1068, 400, 1112), "size": 18, "color": "#333333", "lh": 1.25,
       "t": {"en": "Suitable for morning and evening use.", "de": "Für morgens und abends geeignet.", "pt": "Pode ser usado de manhã e à noite.", "ar": "مناسب للصباح والمساء.", "ru": "Подходит для утра и вечера."}},
    ],
  },
  8: {
    "erase": [((60, 85, 740, 218), "dark", DK), ((35, 828, 290, 892), "dark", DK), ((530, 828, 755, 892), "dark", DK),
              ((165, 915, 370, 978), "dark", DK), ((450, 915, 670, 978), "dark", DK), ((270, 1018, 560, 1080), "dark", DK)],
    "texts": [
      {"box": (60, 88, 740, 152), "size": 24, "w": 700, "color": D, "align": "center", "lh": 1.25, "upper": True,
       "t": {"en": "A more radiant, plumper look with every drop", "de": "Mit jedem Tropfen ein strahlenderes, pralleres Aussehen", "pt": "A cada gota, uma aparência mais viçosa e preenchida", "ar": "مظهر أكثر إشراقًا وامتلاءً مع كل قطرة", "ru": "С каждой каплей более сияющий и упругий вид"}},
      {"box": (60, 160, 740, 216), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Its light texture, dual-phase formula and special capsule give your skin more than everyday care.", "de": "Leichte Textur, Zweiphasenformel und besondere Kapsel: mehr als tägliche Pflege für Ihre Haut.", "pt": "Textura leve, fórmula bifásica e cápsula especial: mais do que um cuidado diário.", "ar": "قوام خفيف وتركيبة ثنائية الطور وكبسولة خاصة تمنح بشرتك أكثر من مجرد عناية يومية.", "ru": "Лёгкая текстура, двухфазная формула и особая капсула — больше, чем ежедневный уход."}},
      {"box": (35, 830, 290, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Comfortable skin with deep hydration", "de": "Angenehme Haut mit viel Feuchtigkeit", "pt": "Pele confortável e bem hidratada", "ar": "بشرة مريحة مع ترطيب عميق", "ru": "Комфорт и глубокое увлажнение"}},
      {"box": (525, 830, 760, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Smoother, softer texture", "de": "Glattere, weichere Haut", "pt": "Textura mais lisa e macia", "ar": "ملمس أنعم وأكثر ليونة", "ru": "Более гладкая, мягкая кожа"}},
      {"box": (160, 917, 375, 976), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Plumper, more elastic look", "de": "Prallerer, elastischerer Look", "pt": "Aspecto mais preenchido e elástico", "ar": "مظهر أكثر امتلاءً ومرونة", "ru": "Более упругий вид"}},
      {"box": (445, 917, 675, 976), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Light texture for daily use", "de": "Leichte Textur für jeden Tag", "pt": "Textura leve para uso diário", "ar": "قوام خفيف للاستخدام اليومي", "ru": "Лёгкая текстура на каждый день"}},
      {"box": (260, 1020, 570, 1078), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Revives dull-looking skin", "de": "Belebt fahl wirkende Haut", "pt": "Revitaliza a pele sem brilho", "ar": "يُنعش البشرة الباهتة", "ru": "Оживляет тусклую кожу"}},
    ],
  },
}
