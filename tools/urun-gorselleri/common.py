# Birden çok üründe tekrar eden metinler.
WHAT_FOR = {"en": "WHAT IS IT FOR?", "de": "WOFÜR IST ES?", "pt": "PARA QUE SERVE?", "ar": "لماذا يُستخدم؟", "ru": "ДЛЯ ЧЕГО?"}
BEFORE = {"en": "BEFORE", "de": "VORHER", "pt": "ANTES", "ar": "قبل", "ru": "ДО"}
AFTER = {"en": "AFTER", "de": "NACHHER", "pt": "DEPOIS", "ar": "بعد", "ru": "ПОСЛЕ"}
HOW_TO = {"en": "How to use", "de": "Richtige Anwendung", "pt": "Modo de uso", "ar": "طريقة الاستخدام", "ru": "Применение"}
CLINICAL = {"en": "CLINICAL BENEFITS", "de": "KLINISCHE VORTEILE", "pt": "BENEFÍCIOS CLÍNICOS", "ar": "فوائد سريرية", "ru": "КЛИНИЧЕСКИЕ ПРЕИМУЩЕСТВА"}
RESULTS_VARY = {"en": "*Results may vary by skin type.", "de": "*Die Ergebnisse können je nach Hauttyp variieren.", "pt": "*Os resultados podem variar conforme o tipo de pele.", "ar": "*قد تختلف النتائج حسب نوع البشرة.", "ru": "*Результаты могут отличаться в зависимости от типа кожи."}
PORES = {"en": "Helps pores look tighter", "de": "Lässt Poren feiner aussehen", "pt": "Ajuda os poros a parecerem mais fechados", "ar": "يساعد على أن تبدو المسام أصغر", "ru": "Помогает сделать поры менее заметными"}
LINES_SOFTER = {"en": "Helps fine lines look softer", "de": "Lässt feine Linien weicher aussehen", "pt": "Ajuda a suavizar a aparência de linhas finas", "ar": "يساعد على أن تبدو الخطوط الدقيقة أنعم", "ru": "Помогает смягчить вид мелких морщин"}
EVEN_FIRM = {"en": "Helps skin look more even and firm", "de": "Lässt die Haut ebenmäßiger und fester aussehen", "pt": "Ajuda a pele a parecer mais uniforme e firme", "ar": "يساعد البشرة على أن تبدو أكثر توازنًا وشدًّا", "ru": "Помогает коже выглядеть ровнее и упругее"}
NOT_STICKY = {"en": "Never sticky", "de": "Klebt nicht", "pt": "Não deixa sensação pegajosa", "ar": "لا يترك إحساسًا لزجًا", "ru": "Не оставляет липкости"}


def label_row(y0, y1, color, texts, size=19, cols=((15, 205), (205, 395), (395, 585), (585, 800))):
    """Four circle captions under the 'What is it for?' photos."""
    return [{"box": (a, y0, b, y1), "size": size, "w": 700, "color": color, "align": "center", "lh": 1.2, "t": t}
            for (a, b), t in zip(cols, texts)]
