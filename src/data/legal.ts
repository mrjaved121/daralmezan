/**
 * Text for the Privacy Policy and Terms of Service pages.
 *
 * TODO owner: this is simple, general text for a UAE services business.
 * Ask a lawyer to review it before the site goes live.
 *
 * `{brand}` is replaced with the brand name from `src/config/site.ts`.
 */

/** Date shown as "Last updated". Change it when you edit the text below. */
export const legalLastUpdated = "2026-12-13";

export type LegalSection = { title: string; paragraphs: string[] };
export type LegalDoc = { intro: string; sections: LegalSection[] };

export const privacy: Record<"en" | "ar", LegalDoc> = {
  en: {
    intro:
      "This page explains what personal details {brand} collects, why we collect them and how we look after them. We keep it short and simple.",
    sections: [
      {
        title: "What we collect",
        paragraphs: [
          "We collect the details you give us when you message us, call us or use our services. This includes your name, phone number, email address and the documents you send us, such as passport copies, Emirates ID, visas, certificates and company papers.",
          "Our website does not ask you to create an account. The contact form opens WhatsApp on your device. What you type in the form is sent to us only when you press send in WhatsApp.",
        ],
      },
      {
        title: "Why we use your details",
        paragraphs: [
          "We use your details to answer your questions, prepare your quote, complete the service you asked for and send you updates about it.",
          "We do not sell your details. We do not use your documents for anything other than your application.",
        ],
      },
      {
        title: "Who we share them with",
        paragraphs: [
          "To complete your service, we submit your details and documents to the government offices, free zones, banks, translators or other bodies that process your application.",
          "We may also share details when the law requires it.",
        ],
      },
      {
        title: "How long we keep them",
        paragraphs: [
          "We keep your details and copies of your documents for as long as we need them to complete your service and to meet our legal and accounting duties. After that we delete them or store them safely.",
        ],
      },
      {
        title: "How we protect them",
        paragraphs: [
          "Only the staff who work on your file can see your documents. We take reasonable steps to keep your details safe. No method of sending or storing data is fully secure, so we cannot promise perfect security.",
        ],
      },
      {
        title: "WhatsApp and other services",
        paragraphs: [
          "We talk to most clients on WhatsApp. Messages you send there are also handled under WhatsApp's own privacy policy. Our site may link to other services such as Google Maps. Those services have their own policies.",
        ],
      },
      {
        // Describes Google Tag Manager, Google Analytics (`gtmId` in src/config/site.ts) and the
        // Meta Pixel, which is added inside Google Tag Manager. If you remove a tool, update this section.
        title: "Cookies, visit statistics and adverts",
        paragraphs: [
          "Our website uses Google Tag Manager and Google Analytics to count visits and to see which pages and adverts lead to enquiries. These tools use cookies and similar technology. They collect details such as the pages you open, the type of device and browser you use and your approximate location.",
          "When we advertise on Facebook and Instagram, we also use the Meta Pixel. It tells Meta when a visitor opens our website or contacts us, so we can measure our adverts and show them to people who may need our services. Meta may connect this with your Facebook or Instagram account.",
          "When you tap a WhatsApp, phone or email link or send our form, we record that it happened and on which page. We do not send your name, your phone number or the text of your message to these tools.",
          "You can block or delete cookies in your browser settings. The site still works without them. You can also change the adverts you see in your Google account and in the advert settings of Facebook and Instagram. Google and Meta handle this data under their own privacy policies.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "You can ask us what details we hold about you, ask us to correct them, or ask us to delete them when we no longer need them by law. To do this, contact us using the details on our Contact page.",
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "We may update this page from time to time. The date at the top shows when it was last changed.",
        ],
      },
    ],
  },
  ar: {
    intro:
      "توضّح هذه الصفحة البيانات الشخصية التي تجمعها {brand}، وسبب جمعها، وكيف نحافظ عليها. حرصنا على أن تكون قصيرة وبسيطة.",
    sections: [
      {
        title: "ما البيانات التي نجمعها",
        paragraphs: [
          "نجمع البيانات التي تقدّمها لنا عند مراسلتنا أو الاتصال بنا أو استخدام خدماتنا. وتشمل اسمك ورقم هاتفك وبريدك الإلكتروني والمستندات التي ترسلها لنا، مثل صور جواز السفر والهوية الإماراتية والتأشيرات والشهادات ومستندات الشركات.",
          "لا يطلب موقعنا إنشاء حساب. نموذج التواصل يفتح واتساب على جهازك، وما تكتبه في النموذج لا يصلنا إلا عندما تضغط زر الإرسال في واتساب.",
        ],
      },
      {
        title: "لماذا نستخدم بياناتك",
        paragraphs: [
          "نستخدم بياناتك للرد على استفساراتك، وإعداد عرض السعر، وإنجاز الخدمة التي طلبتها، وإرسال التحديثات المتعلقة بها.",
          "لا نبيع بياناتك، ولا نستخدم مستنداتك لأي غرض غير معاملتك.",
        ],
      },
      {
        title: "مع من نشاركها",
        paragraphs: [
          "لإنجاز خدمتك، نقدّم بياناتك ومستنداتك إلى الجهات الحكومية أو المناطق الحرة أو البنوك أو المترجمين أو غيرها من الجهات التي تنجز معاملتك.",
          "وقد نشارك البيانات أيضاً عندما يُلزمنا القانون بذلك.",
        ],
      },
      {
        title: "كم نحتفظ بها",
        paragraphs: [
          "نحتفظ ببياناتك ونسخ مستنداتك للمدة اللازمة لإنجاز خدمتك وللوفاء بالتزاماتنا القانونية والمحاسبية. بعد ذلك نحذفها أو نحفظها بطريقة آمنة.",
        ],
      },
      {
        title: "كيف نحميها",
        paragraphs: [
          "لا يطّلع على مستنداتك إلا الموظفون الذين يعملون على ملفك. نتخذ إجراءات معقولة للحفاظ على أمان بياناتك. لكن لا توجد وسيلة إرسال أو تخزين آمنة تماماً، ولذلك لا نستطيع ضمان الأمان الكامل.",
        ],
      },
      {
        title: "واتساب والخدمات الأخرى",
        paragraphs: [
          "نتواصل مع معظم عملائنا عبر واتساب. الرسائل التي ترسلها هناك تخضع أيضاً لسياسة الخصوصية الخاصة بواتساب. قد يحتوي موقعنا على روابط لخدمات أخرى مثل خرائط Google، ولهذه الخدمات سياساتها الخاصة.",
        ],
      },
      {
        title: "ملفات تعريف الارتباط وإحصاءات الزيارات والإعلانات",
        paragraphs: [
          "يستخدم موقعنا Google Tag Manager و Google Analytics لإحصاء الزيارات ومعرفة الصفحات والإعلانات التي تقود إلى الاستفسارات. تستخدم هذه الأدوات ملفات تعريف الارتباط (الكوكيز) وتقنيات مشابهة، وتجمع بيانات مثل الصفحات التي تفتحها ونوع جهازك ومتصفحك وموقعك التقريبي.",
          "عندما نعلن على فيسبوك وإنستغرام، نستخدم أيضاً Meta Pixel. تُبلغ هذه الأداة شركة Meta عندما يفتح زائر موقعنا أو يتواصل معنا، حتى نقيس نتائج إعلاناتنا ونعرضها على من قد يحتاج إلى خدماتنا. وقد تربط Meta ذلك بحسابك على فيسبوك أو إنستغرام.",
          "عندما تضغط على رابط واتساب أو هاتف أو بريد إلكتروني أو ترسل النموذج، نسجّل أن ذلك حدث وفي أي صفحة. لا نرسل اسمك ولا رقم هاتفك ولا نص رسالتك إلى هذه الأدوات.",
          "يمكنك حظر ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك، وسيبقى الموقع يعمل من دونها. ويمكنك أيضاً تغيير الإعلانات التي تظهر لك من حسابك في Google ومن إعدادات الإعلانات في فيسبوك وإنستغرام. تعالج Google وMeta هذه البيانات وفق سياسات الخصوصية الخاصة بهما.",
        ],
      },
      {
        title: "خياراتك",
        paragraphs: [
          "يمكنك أن تسألنا عن البيانات التي نحتفظ بها عنك، وأن تطلب تصحيحها، أو حذفها عندما لا يُلزمنا القانون بالاحتفاظ بها. لذلك تواصل معنا عبر البيانات الموجودة في صفحة «تواصل معنا».",
        ],
      },
      {
        title: "التغييرات على هذه السياسة",
        paragraphs: [
          "قد نحدّث هذه الصفحة من وقت لآخر. التاريخ في أعلى الصفحة يبيّن موعد آخر تعديل.",
        ],
      },
    ],
  },
};

export const terms: Record<"en" | "ar", LegalDoc> = {
  en: {
    intro:
      "These terms apply when you use this website or ask {brand} to do a service for you. Please read them. If you do not agree, please do not use our services.",
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          "{brand} is a private business services company in Dubai. We are not a government office. We prepare applications and documents and submit them to the right authorities for you.",
        ],
      },
      {
        title: "Our services",
        paragraphs: [
          "We describe each service on this website in simple words. The exact steps and documents for your case are confirmed when we speak to you.",
          "The decision on every application is made by the authority, bank or other body that receives it. We cannot promise that an application will be approved.",
        ],
      },
      {
        title: "Fees and payment",
        paragraphs: [
          "Before we start, we give you a quote. It shows our service fee and the government fees separately.",
          "Government fees are set by the authorities and can change without notice. If a fee changes after your quote, we tell you before we continue.",
          "Prices on this website are starting prices. Your final price depends on your case.",
        ],
      },
      {
        title: "Refunds",
        paragraphs: [
          "Government fees are paid to the authorities. We cannot refund them once they are paid.",
          "If you cancel before we start work, we refund our service fee. If work has started, we may keep the part of the fee that covers the work already done.",
        ],
      },
      {
        title: "What we need from you",
        paragraphs: [
          "You must give us true, complete and up-to-date details and documents. You are responsible for delays, fines or refusals caused by wrong or missing details.",
          "Some steps need you in person, such as a medical test, fingerprints or a signature. You agree to attend these when asked.",
        ],
      },
      {
        title: "Timing",
        paragraphs: [
          "Any time we give you is our best estimate. Processing time depends on the authorities, and it can change. We are not responsible for delays caused by them.",
        ],
      },
      {
        title: "Our responsibility",
        paragraphs: [
          "We do our work with care. If we make a mistake in our own work, we will correct it at no extra service fee.",
          "As far as the law allows, we are not responsible for indirect losses, or for losses caused by decisions of the authorities, changes in rules or fees, or wrong details given to us.",
        ],
      },
      {
        title: "This website",
        paragraphs: [
          "The information on this website is general. It is not legal, tax or immigration advice. Rules in the UAE change often, so please check with us before you act on anything you read here.",
        ],
      },
      {
        title: "Law",
        paragraphs: [
          "These terms follow the laws of the United Arab Emirates as applied in the Emirate of Dubai. The courts of Dubai deal with any dispute.",
        ],
      },
    ],
  },
  ar: {
    intro:
      "تُطبَّق هذه الشروط عند استخدامك هذا الموقع أو عند طلبك من {brand} إنجاز خدمة لك. نرجو قراءتها. إذا لم توافق عليها فنرجو عدم استخدام خدماتنا.",
    sections: [
      {
        title: "من نحن",
        paragraphs: [
          "{brand} شركة خاصة لخدمات الأعمال في دبي، وليست جهة حكومية. نجهّز الطلبات والمستندات ونقدّمها إلى الجهات المختصة نيابةً عنك.",
        ],
      },
      {
        title: "خدماتنا",
        paragraphs: [
          "نشرح كل خدمة في هذا الموقع بكلمات بسيطة. الخطوات والمستندات الدقيقة لحالتك نؤكدها عند التواصل معك.",
          "القرار في كل طلب يعود إلى الجهة الحكومية أو البنك أو الجهة التي تستلمه. لا نستطيع ضمان الموافقة على أي طلب.",
        ],
      },
      {
        title: "الرسوم والدفع",
        paragraphs: [
          "قبل أن نبدأ، نقدّم لك عرض سعر يبيّن رسوم خدمتنا والرسوم الحكومية كلٌّ على حدة.",
          "الرسوم الحكومية تحدّدها الجهات المختصة وقد تتغيّر دون إشعار. إذا تغيّر رسم بعد عرض السعر، نخبرك قبل أن نكمل.",
          "الأسعار المعروضة في هذا الموقع أسعار مبدئية. السعر النهائي يعتمد على حالتك.",
        ],
      },
      {
        title: "استرداد المبالغ",
        paragraphs: [
          "الرسوم الحكومية تُدفع للجهات المختصة، ولا نستطيع استردادها بعد دفعها.",
          "إذا ألغيت الطلب قبل أن نبدأ العمل، نعيد لك رسوم خدمتنا. وإذا كان العمل قد بدأ، فقد نحتفظ بالجزء الذي يغطي ما أُنجز من العمل.",
        ],
      },
      {
        title: "ما نحتاجه منك",
        paragraphs: [
          "عليك تقديم بيانات ومستندات صحيحة وكاملة ومحدّثة. وتتحمّل مسؤولية أي تأخير أو غرامة أو رفض سببه بيانات خاطئة أو ناقصة.",
          "بعض الخطوات تتطلب حضورك شخصياً، مثل الفحص الطبي أو البصمة أو التوقيع. وتوافق على الحضور عند الطلب.",
        ],
      },
      {
        title: "المدة",
        paragraphs: [
          "أي مدة نذكرها لك هي أفضل تقدير لدينا. مدة الإنجاز تعتمد على الجهات المختصة وقد تتغيّر. لسنا مسؤولين عن التأخير الذي تسبّبه تلك الجهات.",
        ],
      },
      {
        title: "مسؤوليتنا",
        paragraphs: [
          "نؤدي عملنا بعناية. إذا أخطأنا في عملنا، نصحّح الخطأ دون رسوم خدمة إضافية.",
          "في الحدود التي يسمح بها القانون، لسنا مسؤولين عن الخسائر غير المباشرة، ولا عن الخسائر الناتجة عن قرارات الجهات المختصة، أو تغيّر الأنظمة أو الرسوم، أو بيانات خاطئة قُدّمت لنا.",
        ],
      },
      {
        title: "هذا الموقع",
        paragraphs: [
          "المعلومات في هذا الموقع عامة، وليست استشارة قانونية أو ضريبية أو استشارة في شؤون الإقامة. الأنظمة في الإمارات تتغيّر كثيراً، فنرجو التأكد منا قبل التصرف بناءً على ما تقرأه هنا.",
        ],
      },
      {
        title: "القانون المطبّق",
        paragraphs: [
          "تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة المعمول بها في إمارة دبي، وتختص محاكم دبي بالنظر في أي نزاع.",
        ],
      },
    ],
  },
};
