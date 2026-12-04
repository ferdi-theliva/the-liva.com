from common import *

PID = "pdrn-glow-mist"
W = "#ffffff"
D = "#2d2d2d"
DK = {"thr": 25}
IMAGES = {
  2: {
    "erase": [((712, 150, 760, 845), "light", {"thr": 35})],
    "texts": [
      {"box": (712, 150, 760, 845), "rotate": 90, "size": 34, "w": 400, "color": W, "valign": "middle", "wrap": False,
       "t": {"en": "RADIANT LOOK & DEEP HYDRATION", "de": "STRAHLENDER LOOK & VIEL FEUCHTIGKEIT", "pt": "VIÇO E HIDRATAÇÃO INTENSA", "ar": "مظهر مشرق وترطيب مكثف", "ru": "СИЯНИЕ И ГЛУБОКОЕ УВЛАЖНЕНИЕ"}},
    ],
  },
  3: {
    "erase": [((10, 870, 800, 932), "fill"), ((100, 985, 700, 1050), "fill")],
    "texts": label_row(873, 935, "#2a2a2a", [
      {"en": "Dry, dehydrated skin", "de": "Trockene, dehydrierte Haut", "pt": "Pele seca e desidratada", "ar": "البشرة الجافة والمفتقرة للرطوبة", "ru": "Сухая, обезвоженная кожа"},
      {"en": "Dull, tired-looking skin", "de": "Fahle, müde wirkende Haut", "pt": "Pele opaca e cansada", "ar": "البشرة الباهتة المتعبة", "ru": "Тусклая, уставшая кожа"},
      {"en": "Skin that has lost its glow", "de": "Haut ohne Ausstrahlung", "pt": "Pele sem brilho", "ar": "البشرة التي فقدت إشراقها", "ru": "Кожа, потерявшая сияние"},
      {"en": "Skin that turns dull during the day", "de": "Haut, die im Laufe des Tages fahl wird", "pt": "Pele que perde o viço ao longo do dia", "ar": "البشرة التي تبهت خلال اليوم", "ru": "Кожа, тускнеющая за день"},
    ]) + [{"box": (60, 990, 740, 1048), "size": 44, "w": 300, "color": "#333333", "align": "center", "valign": "middle", "t": WHAT_FOR}],
  },
  4: {
    "erase": [((60, 85, 740, 212), "dark", DK), ((40, 828, 285, 892), "dark", DK), ((530, 828, 755, 892), "dark", DK),
              ((170, 915, 370, 978), "dark", DK), ((455, 915, 670, 978), "dark", DK), ((310, 1018, 515, 1080), "dark", DK)],
    "texts": [
      {"box": (60, 88, 740, 120), "size": 24, "w": 700, "color": D, "align": "center", "upper": True,
       "t": {"en": "Feel your glow again", "de": "Spüre deinen Glow wieder", "pt": "Sinta seu brilho de novo", "ar": "استعيدي إشراقك", "ru": "Почувствуйте сияние снова"}},
      {"box": (60, 124, 740, 210), "size": 23, "color": "#3a3a3a", "align": "center", "lh": 1.2,
       "t": {"en": "With its special bi-phase formula, The Liva PDRN Glow Face Mist helps give skin deep hydration, a radiant look and a silky feel.", "de": "Mit seiner besonderen Zweiphasenformel verleiht The Liva PDRN Glow Face Mist der Haut viel Feuchtigkeit, Ausstrahlung und ein seidiges Gefühl.", "pt": "Com sua fórmula bifásica especial, o The Liva PDRN Glow Face Mist ajuda a dar à pele hidratação intensa, viço e toque sedoso.", "ar": "بتركيبته الخاصة ثنائية الطور، يساعد The Liva PDRN Glow Face Mist على منح البشرة ترطيبًا مكثفًا ومظهرًا مشرقًا وملمسًا حريريًا.", "ru": "Благодаря особой двухфазной формуле The Liva PDRN Glow Face Mist дарит коже глубокое увлажнение, сияние и шелковистость."}},
      {"box": (40, 830, 285, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Provides intense hydration", "de": "Spendet intensive Feuchtigkeit", "pt": "Hidratação intensa", "ar": "يمنح ترطيبًا مكثفًا", "ru": "Интенсивное увлажнение"}},
      {"box": (525, 830, 760, 890), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Suitable for daily use", "de": "Für die tägliche Anwendung", "pt": "Para uso diário", "ar": "مناسب للاستخدام اليومي", "ru": "Для ежедневного применения"}},
      {"box": (165, 917, 375, 976), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Gives a more radiant look", "de": "Für ein frischeres Aussehen", "pt": "Aspecto mais viçoso", "ar": "يمنح مظهرًا أكثر حيوية", "ru": "Более свежий вид"}},
      {"box": (450, 917, 675, 976), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Leaves a fresh, light feel", "de": "Frisches, leichtes Gefühl", "pt": "Sensação leve e fresca", "ar": "إحساس منعش وخفيف", "ru": "Лёгкость и свежесть"}},
      {"box": (285, 1020, 540, 1078), "size": 22, "color": "#3a3a3a", "align": "center", "lh": 1.25,
       "t": {"en": "Adds a natural glow", "de": "Verleiht natürlichen Glow", "pt": "Brilho natural", "ar": "يضفي إشراقًا طبيعيًا", "ru": "Естественное сияние"}},
    ],
  },
  5: {
    "erase": [((35, 812, 425, 985), "dark", DK)],
    "texts": [
      {"box": (40, 814, 425, 838), "size": 20, "w": 700, "color": D,
       "t": {"en": "Brighter Look", "de": "Strahlenderes Aussehen", "pt": "Aspecto mais luminoso", "ar": "مظهر أكثر إشراقًا", "ru": "Более сияющий вид"}},
      {"box": (40, 840, 422, 890), "size": 20, "color": "#3a3a3a", "lh": 1.2,
       "t": {"en": "Helps skin look more energized, radiant and bright.", "de": "Lässt die Haut energiegeladener, frischer und strahlender aussehen.", "pt": "Ajuda a pele a parecer mais energizada, viçosa e luminosa.", "ar": "يساعد البشرة على أن تبدو أكثر حيوية وإشراقًا.", "ru": "Помогает коже выглядеть бодрой, свежей и сияющей."}},
      {"box": (40, 908, 425, 934), "size": 20, "w": 700, "color": D,
       "t": {"en": "Hydrated, Smooth Feel", "de": "Feucht und glatt", "pt": "Toque hidratado e liso", "ar": "إحساس بالترطيب والنعومة", "ru": "Увлажнённость и гладкость"}},
      {"box": (40, 936, 422, 984), "size": 20, "color": "#3a3a3a", "lh": 1.2,
       "t": {"en": "Helps skin feel softer, balanced and comfortable.", "de": "Die Haut fühlt sich weicher, ausgeglichener und angenehmer an.", "pt": "Ajuda a pele a ficar mais macia, equilibrada e confortável.", "ar": "يساعد البشرة على الشعور بالنعومة والتوازن والراحة.", "ru": "Кожа ощущается мягче, сбалансированнее и комфортнее."}},
    ],
  },
  6: {
    "erase": [((40, 785, 250, 1045), "dark", {"thr": 30}), ((545, 785, 795, 1045), "dark", {"thr": 30})],
    "texts": [
      {"box": (25, 788, 242, 826), "size": 31, "w": 700, "color": D, "align": "right", "t": BEFORE},
      {"box": (553, 788, 795, 826), "size": 31, "w": 700, "color": D, "t": AFTER},
      {"box": (40, 846, 242, 898), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Dull, tired look", "de": "Fahles, müdes Aussehen", "pt": "Aspecto opaco e cansado", "ar": "مظهر باهت ومتعب", "ru": "Тусклый, усталый вид"}},
      {"box": (40, 918, 242, 970), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Skin feels dehydrated", "de": "Haut fühlt sich trocken an", "pt": "Pele desidratada", "ar": "إحساس بفقدان الرطوبة", "ru": "Ощущение обезвоженности"}},
      {"box": (40, 990, 242, 1042), "size": 20, "color": "#3e3e3e", "align": "right", "lh": 1.2,
       "t": {"en": "Duller, drier look", "de": "Fahler, trockener Look", "pt": "Aspecto sem vida e seco", "ar": "مظهر باهت وجاف", "ru": "Тусклый, сухой вид"}},
      {"box": (553, 846, 795, 898), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Fresher, glowing look", "de": "Frischer, strahlender Look", "pt": "Aspecto viçoso e luminoso", "ar": "مظهر أكثر حيوية وإشراقًا", "ru": "Свежий, сияющий вид"}},
      {"box": (553, 918, 795, 970), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Hydrated, fresh feel", "de": "Feucht und frisch", "pt": "Sensação hidratada e fresca", "ar": "إحساس بالترطيب والانتعاش", "ru": "Увлажнённость и свежесть"}},
      {"box": (553, 990, 795, 1042), "size": 20, "color": "#3e3e3e", "lh": 1.2,
       "t": {"en": "Smoother, healthier look", "de": "Glatter, gesünder wirkend", "pt": "Aspecto mais liso e saudável", "ar": "مظهر أنعم وأكثر صحة", "ru": "Более гладкий, здоровый вид"}},
    ],
  },
  7: {
    "erase": [((108, 725, 590, 990), "light", {"thr": 15, "grow": 3, "radius": 6, "kern": 61}), ((110, 995, 590, 1122), "light", {"thr": 15, "grow": 3, "radius": 5, "kern": 31})],
    "texts": [
      {"box": (112, 728, 600, 990), "size": 66, "w": 800, "color": W, "lh": 1.12, "shadow": 3,
       "t": {"en": "Instant Glow in One Spritz", "de": "Sofort-Glow mit einem Sprühstoß", "pt": "Efeito glow em um só borrifo", "ar": "إشراق فوري برشّة واحدة", "ru": "Сияние одним нажатием"}},
      {"box": (116, 1000, 590, 1120), "size": 18, "w": 700, "color": W, "lh": 1.3, "shadow": 2,
       "t": {"en": "A light care mist that helps give your skin a fresh, radiant, glowing look all day. Its refreshing formula is ready to become an essential step in your daily routine.", "de": "Ein leichter Pflegenebel für einen frischen, strahlenden Look den ganzen Tag. Die erfrischende Formel wird zum festen Schritt Ihrer täglichen Routine.", "pt": "Uma bruma leve que ajuda a deixar a pele fresca, viçosa e luminosa o dia todo. Sua fórmula refrescante está pronta para ser indispensável na sua rotina.", "ar": "بخاخ عناية خفيف يمنح بشرتك مظهرًا منتعشًا ومشرقًا طوال اليوم. تركيبته المنعشة جاهزة لتكون خطوة أساسية في روتينك اليومي.", "ru": "Лёгкий мист, который дарит коже свежий и сияющий вид на весь день. Освежающая формула станет незаменимым шагом ежедневного ухода."}},
    ],
  },
  8: {
    "erase": [((50, 955, 400, 1112), "dark", DK)],
    "texts": [
      {"box": (55, 958, 400, 986), "size": 22, "w": 800, "color": D, "t": HOW_TO},
      {"box": (55, 988, 400, 1040), "size": 18, "color": "#333333", "lh": 1.3,
       "t": {"en": "Spray onto clean skin from 20–30 cm away.", "de": "Aus 20–30 cm Abstand auf die gereinigte Haut sprühen.", "pt": "Borrife na pele limpa a 20–30 cm de distância.", "ar": "رشّيه على بشرة نظيفة من مسافة 20–30 سم.", "ru": "Распылите на чистую кожу с расстояния 20–30 см."}},
      {"box": (55, 1056, 400, 1110), "size": 18, "color": "#333333", "lh": 1.3,
       "t": {"en": "Reapply during the day as needed. Can be used over makeup.", "de": "Bei Bedarf tagsüber wiederholen. Auch über Make-up anwendbar.", "pt": "Reaplique ao longo do dia. Pode ser usado sobre a maquiagem.", "ar": "يمكن تكراره خلال اليوم عند الحاجة، ويمكن استخدامه فوق المكياج.", "ru": "Повторяйте в течение дня. Можно наносить поверх макияжа."}},
    ],
  },
}
