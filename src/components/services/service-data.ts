export const serviceSlugs = ["strength-training", "cardio-blast", "flexibility", "personal-coaching"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceData = {
  "strength-training": {
    icon: "strength",
    en: { name: "Strength Training", first: "Strength", accent: "Training.", short: "Build muscle and increase stamina.", long: "Progressive strength sessions with coaching cues, form support, and programming that scales with you.", session: "Join a coached strength session. Includes form guidance and gym floor access.", pack: "Save with a bundle of strength sessions. Use within 60 days of purchase." },
    ar: { name: "تدريب القوة", first: "تدريب", accent: "القوة.", short: "ابنِ العضلات وارفع تحمّلك.", long: "حصص قوة متدرجة مع توجيهات المدرب ودعم الأداء الصحيح وبرامج تتطور معك.", session: "انضم إلى حصة قوة بإشراف مدرب مع توجيهات للأداء الصحيح واستخدام صالة التدريب.", pack: "باقة حصص قوة بسعر مجمّع. تُستخدم خلال 60 يومًا من الشراء." },
  },
  "cardio-blast": {
    icon: "cardio",
    en: { name: "Cardio Blast", first: "Cardio", accent: "Blast.", short: "Heart health and weight loss.", long: "Build cardiovascular endurance through rhythmic, sustained movement. Work at a pace that suits your current fitness level.", session: "Focus on cardiovascular movement and endurance in a single session.", pack: "Plan repeated cardio sessions to build a consistent routine." },
    ar: { name: "كارديو بلاست", first: "كارديو", accent: "بلاست.", short: "صحة القلب وخسارة الوزن.", long: "طوّر قدرتك على التحمل من خلال الحركة المستمرة بإيقاع يناسب مستواك البدني.", session: "ركّز على تمارين القلب والتحمل في جلسة واحدة.", pack: "خطط لجلسات كارديو متكررة لبناء روتين منتظم." },
  },
  flexibility: {
    icon: "flexibility",
    en: { name: "Flexibility", first: "Flexibility", accent: ".", short: "Clarity, mobility, and recovery.", long: "Explore controlled stretches and mobility movements to support comfortable movement and recovery between workouts.", session: "Explore stretching and mobility in a single session.", pack: "Build a regular mobility and stretching routine across sessions." },
    ar: { name: "المرونة", first: "المرونة", accent: ".", short: "صفاء، مرونة، واستشفاء.", long: "تدرّب على الإطالات وحركات المفاصل المتحكم بها لدعم الحركة المريحة والاستشفاء بين التمارين.", session: "جرّب تمارين الإطالة والمرونة في جلسة واحدة.", pack: "ابنِ روتينًا منتظمًا للحركة والإطالة عبر عدة جلسات." },
  },
  "personal-coaching": {
    icon: "coaching",
    en: { name: "Personal Coaching", first: "Personal", accent: "Coaching.", short: "One-to-one trainer support.", long: "Work one-to-one with a trainer to focus on your goals, practise technique, and shape your training around your experience.", session: "Work directly with a trainer on your training goals in one session.", pack: "Arrange a series of sessions to work on your goals over time." },
    ar: { name: "التدريب الشخصي", first: "التدريب", accent: "الشخصي.", short: "دعم فردي من مدربك.", long: "تدرّب بشكل فردي مع مدرب للتركيز على أهدافك وتحسين أدائك وتكييف التدريب مع خبرتك.", session: "اعمل مباشرة مع المدرب على أهدافك في جلسة واحدة.", pack: "رتّب سلسلة جلسات للعمل على أهدافك مع الوقت." },
  },
} as const;

export function serviceHref(slug: ServiceSlug) { return `/services/${slug}`; }
