from common import *

PID = "pdrn-glow-shot"
W = "#ffffff"
D = "#2d2d2d"
DK = {"thr": 25}
IMAGES = {
  2: {
    "erase": [((718, 145, 762, 880), "light", {"thr": 35})],
    "texts": [
      {"box": (718, 145, 762, 880), "rotate": 90, "size": 30, "w": 400, "color": W, "valign": "middle", "wrap": False,
       "t": {"en": "INTENSIVE CARE · GLOW · RENEWED LOOK", "de": "INTENSIVPFLEGE · GLOW · ERNEUERTER LOOK", "pt": "CUIDADO INTENSIVO · BRILHO · ASPECTO RENOVADO", "ar": "عناية مكثفة · إشراق · مظهر متجدد", "ru": "ИНТЕНСИВНЫЙ УХОД · СИЯНИЕ · ОБНОВЛЕНИЕ"}},
    ],
  },
  3: {
    "erase": [((10, 870, 800, 945), "fill"), ((100, 985, 700, 1050), "fill")],
    "texts": label_row(874, 945, "#2a2a2a", [
      {"en": "Dehydrated skin", "de": "Feuchtigkeitsarme Haut", "pt": "Pele desidratada", "ar": "البشرة التي فقدت رطوبتها", "ru": "Обезвоженная кожа"},
      {"en": "Dull, tired-looking skin", "de": "Fahle, müde wirkende Haut", "pt": "Pele opaca e cansada", "ar": "البشرة الباهتة المتعبة", "ru": "Тусклая, уставшая кожа"},
      {"en": "Skin losing elasticity", "de": "Haut mit Elastizitätsverlust", "pt": "Pele perdendo elasticidade", "ar": "البشرة التي تفقد مرونتها", "ru": "Кожа, теряющая упругость"},
      {"en": "For a more radiant, brighter look", "de": "Für einen frischeren, strahlenderen Look", "pt": "Para um aspecto mais viçoso e luminoso", "ar": "لمظهر أكثر حيوية وإشراقًا", "ru": "Для более свежего, сияющего вида"},
    ]) + [{"box": (60, 990, 740, 1048), "size": 44, "w": 300, "color": "#333333", "align": "center", "valign": "middle", "t": WHAT_FOR}],
  },
  4: {
    "erase": [((60, 85, 740, 212), "dark", DK), ((40, 828, 285, 892), "dark", DK), ((520, 828, 760, 892), "dark", DK),
              ((165, 915, 375, 1002), "dark", DK), ((460, 915, 660, 978), "dark", DK), ((325, 1018, 500, 1080), "dark", DK)],
    "texts": [
      {"box": (60, 88, 740, 120), "size": 24, "w": 700, "color": D, "align": "center", "upper": True,
       "t": {"en": "The new generation of intensive care", "de": "Die neue Generation der Intensivpflege", "pt": "A nova geração do cuidado intensivo", "ar": "الجيل الجديد من العناية المكثفة", "ru": "Новое поколение интенсивного ухода"}},
      {"box": (60, 124, 740, 210), "size": 23, "color": "#3a3a3a", "align": "center", "lh": 1.2,
       "t": {"en": "Its special formula helps support the skin's moisture balance for a plumper, healthier-looking complexion.", "de": "Die besondere Formel unterstützt das Feuchtigkeitsgleichgewicht für ein pralleres, gesünder wirkendes Hautbild.", "pt": "Sua fórmula especial ajuda a manter o equilíbrio de hidratação, para uma pele mais preenchida e saudável.", "ar": "تساعد تركيبته الخاصة على دعم توازن رطوبة البشرة لمظهر أكثر امتلاءً وصحة.", "ru": "Особая формула помогает поддерживать водный баланс кожи, чтобы она выглядела упругой и здоровой."}},
      {"box": (40, 830, 285, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Provides intense hydration.", "de": "Spendet intensive Feuchtigkeit.", "pt": "Hidratação intensa.", "ar": "يمنح ترطيبًا مكثفًا.", "ru": "Интенсивно увлажняет."}},
      {"box": (520, 830, 760, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Fits your daily skincare routine.", "de": "Passt in die tägliche Pflege.", "pt": "Ideal para a rotina diária.", "ar": "مناسب لروتين العناية اليومي.", "ru": "Подходит для ежедневного ухода."}},
      {"box": (160, 917, 380, 1000), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Helps skin look more radiant.", "de": "Lässt die Haut strahlender aussehen.", "pt": "Ajuda a pele a parecer mais viçosa.", "ar": "يساعد البشرة على أن تبدو أكثر حيوية.", "ru": "Помогает коже выглядеть свежее."}},
      {"box": (455, 917, 670, 976), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Leaves skin feeling smooth.", "de": "Für ein glattes Hautgefühl.", "pt": "Toque liso na pele.", "ar": "يمنح البشرة ملمسًا ناعمًا.", "ru": "Дарит ощущение гладкости."}},
      {"box": (300, 1020, 525, 1078), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Supports the skin barrier.", "de": "Stärkt die Hautbarriere.", "pt": "Fortalece a barreira cutânea.", "ar": "يدعم حاجز البشرة.", "ru": "Поддерживает барьер кожи."}},
    ],
  },
  5: {
    "erase": [((35, 890, 440, 1082), "dark", DK)],
    "texts": [
      {"box": (40, 892, 440, 1080), "size": 20, "color": "#3a3a3a", "lh": 1.65, "wrap": False,
       "t": {"en": "Intensive care support\nSupports the moisture barrier\nMore radiant look\nSmooth skin feel\nLight, fast-absorbing texture\nNever sticky",
             "de": "Intensive Pflege\nStärkt die Feuchtigkeitsbarriere\nFrischeres Aussehen\nGlattes Hautgefühl\nLeicht, zieht schnell ein\nKlebt nicht",
             "pt": "Cuidado intensivo\nFortalece a barreira de hidratação\nAspecto mais viçoso\nToque liso na pele\nTextura leve de rápida absorção\nNão deixa sensação pegajosa",
             "ar": "دعم العناية المكثفة\nيدعم حاجز الرطوبة\nمظهر أكثر حيوية\nإحساس بنعومة البشرة\nقوام خفيف سريع الامتصاص\nلا يترك إحساسًا لزجًا",
             "ru": "Интенсивный уход\nПоддерживает влагозащитный барьер\nБолее свежий вид\nОщущение гладкости\nЛёгкая, быстро впитывается\nНе липнет"}},
    ],
  },
  6: {
    "erase": [((40, 785, 250, 1065), "dark", {"thr": 30}), ((545, 785, 795, 1065), "dark", {"thr": 30})],
    "texts": [
      {"box": (25, 788, 242, 826), "size": 31, "w": 700, "color": D, "align": "right", "t": BEFORE},
      {"box": (553, 788, 795, 826), "size": 31, "w": 700, "color": D, "t": AFTER},
      {"box": (40, 846, 242, 892), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.1,
       "t": {"en": "Dull look", "de": "Fahles Aussehen", "pt": "Aspecto opaco", "ar": "مظهر باهت", "ru": "Тусклый вид"}},
      {"box": (40, 894, 242, 940), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.1,
       "t": {"en": "Feels dehydrated", "de": "Fühlt sich trocken an", "pt": "Sensação de ressecamento", "ar": "إحساس بفقدان الرطوبة", "ru": "Ощущение сухости"}},
      {"box": (40, 942, 242, 994), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Uneven-looking skin", "de": "Unebenes Hautbild", "pt": "Pele com aspecto irregular", "ar": "مظهر بشرة غير متساوٍ", "ru": "Неровный вид кожи"}},
      {"box": (40, 1014, 242, 1062), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Tired look", "de": "Müdes Aussehen", "pt": "Aspecto cansado", "ar": "مظهر متعب", "ru": "Усталый вид"}},
      {"box": (553, 846, 795, 892), "size": 20, "color": "#3e3e3e",
       "t": {"en": "More radiant look", "de": "Frischeres Aussehen", "pt": "Aspecto mais viçoso", "ar": "مظهر أكثر حيوية", "ru": "Более свежий вид"}},
      {"box": (553, 894, 795, 944), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Brighter look", "de": "Strahlenderes Aussehen", "pt": "Aspecto mais luminoso", "ar": "مظهر أكثر إشراقًا", "ru": "Более сияющий вид"}},
      {"box": (553, 966, 795, 1012), "size": 20, "color": "#3e3e3e",
       "t": {"en": "More hydrated feel", "de": "Mehr Feuchtigkeit", "pt": "Mais hidratação", "ar": "إحساس بترطيب أكبر", "ru": "Больше увлажнения"}},
      {"box": (553, 1014, 795, 1064), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Smoother look", "de": "Glatteres Aussehen", "pt": "Aspecto mais liso", "ar": "مظهر أنعم", "ru": "Более гладкий вид"}},
    ],
  },
  7: {
    "erase": [((108, 800, 620, 1030), "light", {"thr": 15, "grow": 3, "radius": 6, "kern": 61}), ((110, 1035, 545, 1170), "light", {"thr": 15, "grow": 3, "radius": 5, "kern": 31})],
    "texts": [
      {"box": (112, 805, 640, 1030), "size": 66, "w": 700, "color": W, "lh": 1.1, "shadow": 3,
       "t": {"en": "A professional care experience", "de": "Ein professionelles Pflegeerlebnis", "pt": "Uma experiência de cuidado profissional", "ar": "تجربة عناية احترافية", "ru": "Профессиональный уход"}},
      {"box": (116, 1040, 600, 1165), "size": 18, "w": 700, "color": W, "lh": 1.35, "shadow": 2, "wrap": False,
       "t": {"en": "Highly concentrated ampoule formula\nHygienic single-use packaging\nLight, fast-absorbing texture\nFits your daily skincare routine\nA premium care experience",
             "de": "Hochkonzentrierte Ampullenformel\nHygienische Einzelverpackung\nLeicht, zieht schnell ein\nPasst in die tägliche Pflege\nEin Premium-Pflegeerlebnis",
             "pt": "Fórmula concentrada em ampola\nEmbalagem higiênica de uso único\nTextura leve de rápida absorção\nIdeal para a rotina diária\nUma experiência de cuidado premium",
             "ar": "تركيبة أمبولات عالية التركيز\nعبوة صحية للاستخدام مرة واحدة\nقوام خفيف سريع الامتصاص\nمناسب لروتين العناية اليومي\nتجربة عناية فاخرة",
             "ru": "Высококонцентрированная формула\nГигиеничная одноразовая упаковка\nЛёгкая, быстро впитывается\nПодходит для ежедневного ухода\nПремиальный уход"}},
    ],
  },
  8: {
    "erase": [((50, 955, 780, 1170), "dark", DK)],
    "texts": [
      {"box": (55, 958, 420, 986), "size": 22, "w": 800, "color": D, "t": HOW_TO},
      {"box": (55, 990, 440, 1040), "size": 17, "color": "#333333", "lh": 1.3,
       "t": {"en": "Carefully open the ampoule and apply the full contents to clean, dry skin in one use.", "de": "Ampulle vorsichtig öffnen und den gesamten Inhalt in einer Anwendung auf saubere, trockene Haut auftragen.", "pt": "Abra a ampola com cuidado e aplique todo o conteúdo de uma vez na pele limpa e seca.", "ar": "افتحي الأمبولة بحذر وضعي محتواها كاملًا مرة واحدة على بشرة نظيفة وجافة.", "ru": "Аккуратно откройте ампулу и нанесите всё содержимое за раз на чистую сухую кожу."}},
      {"box": (55, 1048, 770, 1072), "size": 17, "color": "#333333",
       "t": {"en": "Spread gently over face and neck until fully absorbed.", "de": "Sanft auf Gesicht und Hals verteilen, bis alles eingezogen ist.", "pt": "Espalhe suavemente no rosto e no pescoço até absorver.", "ar": "وزّعيه بلطف على الوجه والرقبة حتى يُمتص تمامًا.", "ru": "Мягко распределите по лицу и шее до полного впитывания."}},
      {"box": (55, 1082, 770, 1106), "size": 17, "color": "#333333",
       "t": {"en": "Can be part of your morning and/or evening routine.", "de": "Für die Morgen- und/oder Abendroutine geeignet.", "pt": "Pode fazer parte da rotina da manhã e/ou da noite.", "ar": "يمكن استخدامه ضمن روتين الصباح و/أو المساء.", "ru": "Подходит для утреннего и/или вечернего ухода."}},
      {"box": (55, 1116, 775, 1166), "size": 17, "color": "#333333", "lh": 1.3,
       "t": {"en": "During the day, use with sunscreen to protect your skin from UV rays.", "de": "Tagsüber zusammen mit Sonnenschutz verwenden, um die Haut vor UV-Strahlen zu schützen.", "pt": "Durante o dia, use com protetor solar para proteger a pele dos raios UV.", "ar": "نهارًا، يُنصح باستخدامه مع واقي الشمس لحماية البشرة من الأشعة فوق البنفسجية.", "ru": "Днём используйте вместе с солнцезащитным средством для защиты от УФ-лучей."}},
    ],
  },
}
