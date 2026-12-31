export const postSlugs = ["daily-exercise-mental-health", "home-workout-for-beginners", "nutrition-for-fitness"] as const;
export type PostSlug = (typeof postSlugs)[number];

export const blogData = {
  "daily-exercise-mental-health": {
    image: "flexibility", date: "2026-12-07",
    en: {
      tag: "MENTAL HEALTH", category: "Mental health", date: "07 Dec 2026", title: "Benefits of Daily Exercise for Mental Health",
      description: "Learn how daily exercise reduces stress, improves mood, boosts focus, and supports mental well-being.",
      quote: "“Mental health has become a major concern in today’s fast-paced world. Work pressure, academic stress, financial responsibilities, and constant screen time can affect mood, focus, and emotional stability.”",
      intro: "Exercise is often seen as a way to stay physically fit, but its impact on mental health is just as powerful. Regular physical activity helps the brain function better, improves emotional balance, and supports a positive mindset.",
    },
    ar: {
      tag: "الصحة النفسية", category: "الصحة النفسية", date: "07 ديسمبر 2026", title: "فوائد التمرين اليومي للصحة النفسية",
      description: "تعرّف كيف يقلل التمرين اليومي التوتر ويحسّن المزاج ويرفع التركيز ويدعم صحتك النفسية.",
      quote: "«أصبحت الصحة النفسية مصدر قلق كبير في عالمنا السريع. ضغط العمل والدراسة والمسؤوليات المالية والوقت الطويل أمام الشاشات تؤثر على المزاج والتركيز والاستقرار العاطفي.»",
      intro: "يُنظر للتمرين غالبًا كوسيلة للياقة البدنية، لكن أثره على الصحة النفسية لا يقل قوة. النشاط البدني المنتظم يساعد الدماغ على العمل بشكل أفضل ويحسّن التوازن العاطفي ويدعم التفكير الإيجابي.",
    },
  },
  "home-workout-for-beginners": {
    image: "strength-training", date: "2026-12-04",
    en: {
      tag: "FITNESS", category: "Fitness", date: "04 Dec 2026", title: "Home Workout Routine for Beginners (No Equipment)",
      description: "A simple full-body routine you can do anywhere, no gear needed.",
      quote: "“A home workout can start with a small amount of space and a few familiar movements. The goal is to build a routine you feel comfortable returning to.”",
      intro: "Begin with easy movement to warm up, then try chair squats, wall push-ups, and gentle marching. Move at a comfortable pace, rest between movements, and focus on control. As the routine becomes familiar, gradually add repetitions or time.",
    },
    ar: {
      tag: "اللياقة", category: "اللياقة", date: "04 ديسمبر 2026", title: "روتين تمارين منزلية للمبتدئين (بدون أدوات)",
      description: "روتين بسيط لكامل الجسم تقدر تسويه بأي مكان بدون أدوات.",
      quote: "«تقدر تبدأ تمرينك في البيت بمساحة صغيرة وحركات مألوفة. الهدف هو بناء روتين مريح تقدر ترجع له بانتظام.»",
      intro: "ابدأ بحركة خفيفة للإحماء، ثم جرّب القرفصاء إلى كرسي وتمارين الضغط على الحائط والمشي في المكان. تحرك بإيقاع مريح وخذ راحة بين الحركات وركّز على التحكم. زد التكرارات أو الوقت تدريجيًا عندما تعتاد الروتين.",
    },
  },
  "nutrition-for-fitness": {
    image: "personal-coaching", date: "2026-12-01",
    en: {
      tag: "NUTRITION", category: "Nutrition", date: "01 Dec 2026", title: "Nutrition for Fitness: What to Eat for Better Performance",
      description: "What to eat before and after training to recover faster.",
      quote: "“Food supports both the work of training and the recovery that follows. A balanced approach can help you feel ready for your next session.”",
      intro: "Before training, a familiar meal or snack with carbohydrates can provide energy. Afterward, consider a meal with protein and carbohydrates, along with water. Choose foods and portions that fit your appetite, schedule, and individual needs.",
    },
    ar: {
      tag: "التغذية", category: "التغذية", date: "01 ديسمبر 2026", title: "التغذية للياقة: ماذا تأكل لأداء أفضل",
      description: "ماذا تأكل قبل وبعد التمرين لتستشفي أسرع.",
      quote: "«يدعم الطعام التمرين والاستشفاء بعده. يساعدك النهج المتوازن على الاستعداد لحصتك التالية.»",
      intro: "قبل التمرين، قد تساعدك وجبة أو وجبة خفيفة مألوفة تحتوي على الكربوهيدرات في الحصول على الطاقة. بعد التمرين، فكّر في وجبة تحتوي على البروتين والكربوهيدرات مع شرب الماء. اختر أطعمة وكميات تناسب شهيتك وجدولك واحتياجاتك الفردية.",
    },
  },
} as const;

export function postHref(slug: PostSlug) { return `/blog/${slug}`; }
