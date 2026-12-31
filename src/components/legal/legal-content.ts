const terms = [
  {
    id: "agreement",
    en: { title: "Agreement", body: "Welcome to our gym. By creating an account, purchasing a membership, or using our facilities and website, you agree to these Terms & Conditions." },
    ar: { title: "الاتفاقية", body: "مرحبًا بك في نادينا. بإنشاء حساب أو شراء عضوية أو استخدام مرافقنا وموقعنا، فإنك توافق على هذه الشروط والأحكام." },
  },
  {
    id: "your-membership",
    en: { title: "Your membership", body: "Memberships are personal and non-transferable unless we agree otherwise in writing. You are responsible for keeping your login details secure and for providing accurate contact information." },
    ar: { title: "عضويتك", body: "العضويات شخصية وغير قابلة للتحويل ما لم نتفق على خلاف ذلك كتابةً. أنت مسؤول عن الحفاظ على أمان بيانات تسجيل الدخول وتقديم معلومات اتصال دقيقة." },
  },
  {
    id: "bookings-refunds",
    en: { title: "Bookings & refunds", body: "Class bookings, cancellations, freeze requests, and refunds follow the policies published by your branch or shown at purchase time. We may update schedules, trainers, or facility access when needed for safety or operations." },
    ar: { title: "الحجوزات والاسترداد", body: "تخضع حجوزات الحصص والإلغاءات وطلبات التجميد واسترداد المبالغ للسياسات المنشورة من فرعك أو المعروضة وقت الشراء. قد نحدّث الجداول أو المدربين أو إمكانية استخدام المرافق عند الحاجة للسلامة أو التشغيل." },
  },
  {
    id: "gym-rules",
    en: { title: "Gym rules", body: "You agree to follow gym rules, train safely, and respect staff and other members. We may suspend or end access if these terms or facility rules are breached." },
    ar: { title: "قواعد النادي", body: "توافق على اتباع قواعد النادي والتدرب بأمان واحترام الموظفين والأعضاء الآخرين. قد نعلّق أو ننهي حق الدخول عند مخالفة هذه الشروط أو قواعد المرافق." },
  },
  {
    id: "updates",
    en: { title: "Updates", body: "These terms may be updated from time to time. Continued use of the gym or website after updates means you accept the revised terms." },
    ar: { title: "التحديثات", body: "قد يتم تحديث هذه الشروط من وقت لآخر. يعني استمرار استخدام النادي أو الموقع بعد التحديثات أنك تقبل الشروط المعدّلة." },
  },
] as const;

const privacy = [
  {
    id: "overview",
    en: { title: "Overview", body: "We respect your privacy. This policy explains what information we collect when you use our website, member account, and gym services, and how we use it." },
    ar: { title: "نظرة عامة", body: "نحترم خصوصيتك. توضح هذه السياسة المعلومات التي نجمعها عند استخدام موقعنا وحساب العضوية وخدمات النادي، وكيف نستخدمها." },
  },
  {
    id: "what-we-collect",
    en: { title: "What we collect", body: "We may collect your name, email, phone number, membership details, booking history, payment references, and messages you send us to run your account and improve our services." },
    ar: { title: "ما نجمعه", body: "قد نجمع اسمك وبريدك الإلكتروني ورقم هاتفك وتفاصيل عضويتك وسجل حجوزاتك ومراجع الدفع والرسائل التي ترسلها إلينا لإدارة حسابك وتحسين خدماتنا." },
  },
  {
    id: "sharing",
    en: { title: "Sharing", body: "We do not sell your personal information. We may share data with trusted processors only as needed to operate the gym platform, or when required by law." },
    ar: { title: "مشاركة البيانات", body: "لا نبيع معلوماتك الشخصية. قد نشارك البيانات مع جهات معالجة موثوقة بالقدر اللازم لتشغيل منصة النادي أو عندما يقتضي القانون ذلك." },
  },
  {
    id: "your-choices",
    en: { title: "Your choices", body: "You can review or update your profile from your account, or contact the gym for privacy requests." },
    ar: { title: "خياراتك", body: "يمكنك مراجعة ملفك الشخصي أو تحديثه من حسابك، أو التواصل مع النادي بشأن طلبات الخصوصية." },
  },
  {
    id: "updates",
    en: { title: "Updates", body: "This policy may be updated occasionally. The latest version will always be available on this page." },
    ar: { title: "التحديثات", body: "قد يتم تحديث هذه السياسة من حين لآخر. ستظل أحدث نسخة متاحة دائمًا على هذه الصفحة." },
  },
] as const;

export const legalContent = { terms, privacy } as const;
export type LegalPage = keyof typeof legalContent;
