// E-posta bülteni kayıt formu (her sayfanın altında, footer'ın üstünde).
//
// Servis: Brevo (ücretsiz plan). Brevo > Contacts > Forms > yeni form >
// "Share" adımında verilen form adresini (…sibforms.com/serve/…) ACTION'a yazın,
// sonra `node tools/build.mjs`. ACTION boşken form sitede hiç gösterilmez.
// Brevo'da "Double opt-in" açık olmalı: kişi onay e-postasındaki bağlantıya
// tıklamadan listeye eklenmez.

export const NEWSLETTER = {
  ACTION: "",
  // Brevo formunda listeye karşılık gelen gizli alanlar değişmez; dil bilgisi
  // "locale" alanıyla gönderilir (tr, en, de, pt, ar, ru).
};

export default {
  tr: {
    eyebrow: "Bülten",
    title: "Yeniliklerden ilk siz haberdar olun",
    lead: "Yeni ürünler, bakım önerileri ve kampanyalar ayda birkaç kez e-postanızda.",
    label: "E-posta adresiniz",
    placeholder: "ornek@eposta.com",
    button: "Abone ol",
    consent: "The Liva'nın yenilik ve kampanyalarıyla ilgili ticari elektronik ileti göndermesini kabul ediyorum. Dilediğim zaman e-postalardaki bağlantıyla abonelikten çıkabilirim.",
    privacyTitle: "Kişisel verileriniz hakkında",
    privacy: "E-posta adresiniz yalnızca bülten göndermek amacıyla, açık rızanıza dayanarak işlenir ve e-posta hizmet sağlayıcımız Brevo'nun (Sendinblue SAS, Fransa) Avrupa Birliği'ndeki sunucularında saklanır. Abonelikten çıktığınızda adresiniz listeden silinir. KVKK kapsamındaki haklarınız ve sorularınız için: info@the-liva.com",
    sending: "Gönderiliyor…",
    success: "Teşekkürler! Aboneliğinizi tamamlamak için e-postanıza gelen onay bağlantısına tıklayın.",
    error: "Bir sorun oluştu. Lütfen biraz sonra tekrar deneyin.",
    invalid: "Lütfen geçerli bir e-posta adresi yazın.",
    needConsent: "Devam etmek için onay kutusunu işaretleyin."
  },
  en: {
    eyebrow: "Newsletter",
    title: "Be the first to know",
    lead: "New products, skincare tips and offers, a few times a month in your inbox.",
    label: "Your email address",
    placeholder: "you@example.com",
    button: "Subscribe",
    consent: "I agree to receive marketing emails from The Liva about new products and offers. I can unsubscribe at any time using the link in every email.",
    privacyTitle: "About your personal data",
    privacy: "Your email address is processed only to send you the newsletter, based on your consent, and is stored on the EU servers of our email provider Brevo (Sendinblue SAS, France). When you unsubscribe, your address is removed from the list. For questions about your data: info@the-liva.com",
    sending: "Sending…",
    success: "Thank you! Please click the confirmation link we sent to your inbox to complete your subscription.",
    error: "Something went wrong. Please try again in a moment.",
    invalid: "Please enter a valid email address.",
    needConsent: "Please tick the consent box to continue."
  },
  de: {
    eyebrow: "Newsletter",
    title: "Als Erste informiert sein",
    lead: "Neue Produkte, Pflegetipps und Angebote, ein paar Mal im Monat per E-Mail.",
    label: "Ihre E-Mail-Adresse",
    placeholder: "name@beispiel.de",
    button: "Abonnieren",
    consent: "Ich möchte Werbe-E-Mails von The Liva zu neuen Produkten und Angeboten erhalten. Ich kann mich jederzeit über den Link in jeder E-Mail abmelden.",
    privacyTitle: "Zu Ihren personenbezogenen Daten",
    privacy: "Ihre E-Mail-Adresse wird auf Grundlage Ihrer Einwilligung ausschließlich für den Versand des Newsletters verarbeitet und auf EU-Servern unseres E-Mail-Dienstleisters Brevo (Sendinblue SAS, Frankreich) gespeichert. Nach der Abmeldung wird Ihre Adresse aus der Liste gelöscht. Fragen zu Ihren Daten: info@the-liva.com",
    sending: "Wird gesendet…",
    success: "Vielen Dank! Bitte klicken Sie auf den Bestätigungslink in Ihrem Postfach, um die Anmeldung abzuschließen.",
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.",
    invalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    needConsent: "Bitte bestätigen Sie die Einwilligung, um fortzufahren."
  },
  pt: {
    eyebrow: "Newsletter",
    title: "Seja a primeira a saber",
    lead: "Lançamentos, dicas de cuidados com a pele e ofertas, algumas vezes por mês no seu e-mail.",
    label: "Seu e-mail",
    placeholder: "voce@exemplo.com",
    button: "Inscrever-se",
    consent: "Aceito receber e-mails de marketing da The Liva sobre lançamentos e ofertas. Posso cancelar a inscrição a qualquer momento pelo link em cada e-mail.",
    privacyTitle: "Sobre seus dados pessoais",
    privacy: "Seu e-mail é tratado apenas para o envio da newsletter, com base no seu consentimento, e fica armazenado nos servidores da União Europeia do nosso provedor de e-mail Brevo (Sendinblue SAS, França). Ao cancelar a inscrição, seu endereço é removido da lista. Dúvidas sobre seus dados: info@the-liva.com",
    sending: "Enviando…",
    success: "Obrigada! Clique no link de confirmação que enviamos para o seu e-mail para concluir a inscrição.",
    error: "Algo deu errado. Tente novamente em instantes.",
    invalid: "Digite um e-mail válido.",
    needConsent: "Marque a caixa de consentimento para continuar."
  },
  ar: {
    eyebrow: "النشرة البريدية",
    title: "كوني أول من يعرف",
    lead: "منتجات جديدة ونصائح للعناية بالبشرة وعروض، بضع مرات في الشهر عبر بريدك الإلكتروني.",
    label: "بريدك الإلكتروني",
    placeholder: "you@example.com",
    button: "اشتراك",
    consent: "أوافق على تلقي رسائل تسويقية من The Liva حول المنتجات الجديدة والعروض. يمكنني إلغاء الاشتراك في أي وقت عبر الرابط الموجود في كل رسالة.",
    privacyTitle: "حول بياناتك الشخصية",
    privacy: "تتم معالجة بريدك الإلكتروني فقط لإرسال النشرة البريدية بناءً على موافقتك، ويُحفظ على خوادم مزوّد البريد Brevo (Sendinblue SAS، فرنسا) داخل الاتحاد الأوروبي. عند إلغاء الاشتراك يُحذف عنوانك من القائمة. للاستفسار عن بياناتك: info@the-liva.com",
    sending: "جارٍ الإرسال…",
    success: "شكرًا لك! يرجى النقر على رابط التأكيد الذي أرسلناه إلى بريدك لإكمال الاشتراك.",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى بعد قليل.",
    invalid: "يرجى إدخال بريد إلكتروني صحيح.",
    needConsent: "يرجى تحديد مربع الموافقة للمتابعة."
  },
  ru: {
    eyebrow: "Рассылка",
    title: "Узнавайте первыми",
    lead: "Новинки, советы по уходу за кожей и предложения: несколько писем в месяц.",
    label: "Ваш e-mail",
    placeholder: "you@example.com",
    button: "Подписаться",
    consent: "Я согласна(-ен) получать рекламные письма The Liva о новинках и предложениях. Я могу отписаться в любой момент по ссылке в каждом письме.",
    privacyTitle: "О ваших персональных данных",
    privacy: "Ваш e-mail обрабатывается только для отправки рассылки на основании вашего согласия и хранится на серверах в ЕС нашего почтового сервиса Brevo (Sendinblue SAS, Франция). После отписки адрес удаляется из списка. Вопросы о ваших данных: info@the-liva.com",
    sending: "Отправка…",
    success: "Спасибо! Чтобы завершить подписку, нажмите на ссылку подтверждения в письме, которое мы вам отправили.",
    error: "Что-то пошло не так. Пожалуйста, попробуйте ещё раз чуть позже.",
    invalid: "Введите корректный e-mail.",
    needConsent: "Отметьте согласие, чтобы продолжить."
  }
};
