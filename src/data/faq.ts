/**
 * Questions shown on the home page.
 *
 * `{languages}` is replaced with the languages from `src/config/site.ts`.
 * Answers marked "TODO owner" are sensible general answers. Please check
 * that they are true for your business before the site goes live.
 */

export type FaqItem = { qEn: string; aEn: string; qAr: string; aAr: string };

export const homeFaq: FaqItem[] = [
  {
    // TODO owner: confirm clients can do most services without visiting, and how they pay remotely
    qEn: "Do I need to visit your office?",
    aEn: "For most services, no. You can send photos of your documents on WhatsApp. A few steps need you in person, such as a medical test or fingerprints. We tell you before we start.",
    qAr: "هل أحتاج إلى زيارة مكتبكم؟",
    aAr: "في معظم الخدمات لا. يمكنك إرسال صور مستنداتك عبر واتساب. بعض الخطوات تتطلب حضورك شخصياً، مثل الفحص الطبي أو البصمة. نخبرك بذلك قبل البدء.",
  },
  {
    // TODO owner: confirm quotes always list your fee and the government fees separately
    qEn: "Are government fees included?",
    aEn: "Your quote shows two parts: our service fee and the government fees. Government fees are set by the authorities and can change. You see both before you pay.",
    qAr: "هل الرسوم الحكومية مشمولة؟",
    aAr: "عرض السعر يبيّن جزأين: رسوم خدمتنا والرسوم الحكومية. الرسوم الحكومية تحدّدها الجهات المختصة وقد تتغيّر. ترى الاثنين قبل أن تدفع.",
  },
  {
    // TODO owner: confirm your real setup times and replace with exact numbers if you want
    qEn: "How long does a company setup take?",
    aEn: "It depends on the type of licence and the approvals your activity needs. Many simple licences are ready within a few working days once your documents are complete. We give you the expected time before you pay.",
    qAr: "كم يستغرق تأسيس الشركة؟",
    aAr: "يعتمد ذلك على نوع الرخصة والموافقات التي يتطلبها نشاطك. كثير من الرخص البسيطة تصدر خلال أيام عمل قليلة بعد اكتمال مستنداتك. نخبرك بالمدة المتوقعة قبل الدفع.",
  },
  {
    // TODO owner: confirm this list matches what you ask clients for today
    qEn: "Which documents do I need for a family visa?",
    aEn: "You usually need copies of your passport, visa and Emirates ID, a salary certificate or work contract, your registered tenancy contract (Ejari), and passport copies and photos of your family. Marriage and birth certificates must be attested. We check your case and send you the exact list.",
    qAr: "ما المستندات المطلوبة لتأشيرة العائلة؟",
    aAr: "تحتاج عادةً إلى صور جواز سفرك وإقامتك وهويتك الإماراتية، وشهادة الراتب أو عقد العمل، وعقد الإيجار المسجّل (إيجاري)، وصور جوازات السفر وصور شخصية لأفراد عائلتك. عقد الزواج وشهادات الميلاد يجب أن تكون مصدّقة. ندرس حالتك ونرسل لك القائمة الدقيقة.",
  },
  {
    qEn: "Which languages do you speak?",
    aEn: "We speak {languages}. Write or call in the language that is easiest for you.",
    qAr: "ما اللغات التي تتحدثونها؟",
    aAr: "نتحدث {languages}. راسلنا أو اتصل بنا باللغة الأسهل لك.",
  },
  {
    // TODO owner: confirm the payment methods you accept (cash, bank transfer, card, payment link)
    qEn: "How do I pay?",
    aEn: "You pay after you agree to the quote. You can pay in cash at our office or by bank transfer. We give you a receipt for every payment.",
    qAr: "كيف أدفع؟",
    aAr: "تدفع بعد موافقتك على عرض السعر. يمكنك الدفع نقداً في مكتبنا أو بتحويل بنكي. نعطيك إيصالاً عن كل دفعة.",
  },
];
