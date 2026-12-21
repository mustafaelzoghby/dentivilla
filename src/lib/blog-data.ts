export interface BlogPost {
  slug: string;
  topic: "implants" | "root-canal" | "veneers" | "whitening" | "orthodontics" | "gum-care";
  topicEn: string;
  topicAr: string;
  dateEn: string;
  dateAr: string;
  readTimeEn: string;
  readTimeAr: string;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  contentEn: string[];
  contentAr: string[];
  image: string;
  featured?: boolean;
}

export const BLOG_TOPICS = [
  { id: "all", en: "All Guides", ar: "كل المقالات" },
  { id: "implants", en: "Dental Implants", ar: "زراعة الأسنان" },
  { id: "root-canal", en: "Root Canal & Pain", ar: "علاج العصب والألم" },
  { id: "veneers", en: "Porcelain Veneers", ar: "فينيرز البورسلين" },
  { id: "whitening", en: "Teeth Whitening", ar: "تبييض الأسنان" },
  { id: "orthodontics", en: "Clear Aligners", ar: "التقويم الشفاف" },
  { id: "gum-care", en: "Gum & Hygiene", ar: "صحة اللثة والوقاية" },
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "implant-maintenance-guide",
    topic: "implants",
    topicEn: "Dental Implants",
    topicAr: "زراعة الأسنان",
    dateEn: "December 14, 2026",
    dateAr: "14 ديسمبر 2026",
    readTimeEn: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    titleEn: "How to Keep Your Dental Implant Healthy for Decades",
    titleAr: "إزاي تحافظ على زراعة الأسنان لعشرات السنين؟",
    excerptEn:
      "Implants cannot develop cavities, yet the surrounding gum still needs simple daily habits and twice-yearly professional checks.",
    excerptAr:
      "الغرسة نفسها مش بتتسوس، لكن اللثة والعظم المحيطين بيها محتاجين عناية يومية بسيطة ومتابعة دورية للحفاظ على نجاح الزراعة.",
    contentEn: [
      "Many patients assume that once a titanium implant and ceramic crown are placed, no maintenance is ever required. While the implant itself cannot decay, the gum tissue and supporting bone around it react to plaque just like natural teeth.",
      "Brush twice daily with a soft-bristled brush and low-abrasive fluoride toothpaste, angling gently toward the gumline around the implant crown. Add a water flosser or interdental brush designed for implants once every evening.",
      "Avoid chewing ice, opening packaging, or grinding hard nuts directly on newly restored crowns. If you clench your teeth at night, ask for a custom night guard to protect both natural enamel and implant connections.",
      "Schedule a gentle hygiene check every 6 months so your dentist can verify gum stability, check bite forces, and take periodic digital X-rays confirming strong bone integration.",
    ],
    contentAr: [
      "كتير من المرضى بيفتكروا إن بعد تركيب الزرعة والتاج النهائي مش هيكون في أي عناية مطلوبة. صحيح إن غرسة التيتانيوم مش بتتسوس، لكن اللثة والعظم المحيطين بيها بيتأثروا بتراكم البلاك زي الأسنان الطبيعية بالظبط.",
      "استخدم فرشاة ناعمة ومعجون قليل الخشونة مرتين يوميًا، ووجّه الشعيرات بلطف عند خط اللثة حول التاج. كمان يُنصح باستخدام خيط مائي أو فرشاة بين الأسنان مخصصة للزراعة مرة كل مساء.",
      "تجنّب كسر الثلج أو فتح العبوات بأسنانك أو الضغط المفرط على المكسرات الصلبة. ولو بتعاني من جزّ الأسنان أثناء النوم، الواقي الليلي (Night Guard) هيحمي أسنانك الطبيعية والزراعة معًا.",
      "احرص على زيارة متابعة وتنظيف لطيف كل 6 شهور عشان الطبيب يتأكد من ثبات اللثة وتوازن العضّة ويعمل فحص بالأشعة عند اللزوم.",
    ],
    image: "/images/ceramic-teeth.jpg",
    featured: true,
  },
  {
    slug: "conservative-veneers-vs-crowns",
    topic: "veneers",
    topicEn: "Porcelain Veneers",
    topicAr: "فينيرز البورسلين",
    dateEn: "December 8, 2026",
    dateAr: "8 ديسمبر 2026",
    readTimeEn: "4 min read",
    readTimeAr: "4 دقائق قراءة",
    titleEn: "Veneers vs Crowns: Which One Saves More Natural Tooth?",
    titleAr: "الفرق بين الفينيرز والتركيبات: أنهي بيحافظ على سنك أكتر؟",
    excerptEn:
      "Understanding the difference in preparation depth helps you protect strong enamel before choosing a cosmetic plan.",
    excerptAr:
      "فهم الفرق في مقدار التحضير بين العدسات والتيجان بيساعدك تختار خطة تجميلية تحمي مينا أسنانك الطبيعية.",
    contentEn: [
      "Porcelain veneers cover only the front visible surface of a healthy tooth, requiring minimal enamel shaping—often 0.3 to 0.5 mm. Crowns wrap 360 degrees around the tooth and are designed for teeth weakened by deep fillings, fractures, or root canal treatment.",
      "When patients come in purely for shade or minor shape enhancement, grinding a healthy tooth down for a full crown removes unnecessary strength. A conservative veneer—or sometimes even whitening plus subtle bonding—achieves a fresher result safely.",
      "During your consultation at Dentivilla, we always evaluate existing tooth strength first and show you visual comparisons so the least invasive option stays first on the table.",
    ],
    contentAr: [
      "الفينيرز (العدسات التجميلية) بتغطي السطح الأمامي فقط من السن السليم وبتحتاج تحضير سطحي بسيط جدًا (0.3 إلى 0.5 مم في الغالب). أما التاج (الطربوش) فبيغطي السن بالكامل ويُستخدم للأسنان الضعيفة بسبب حشوات كبيرة أو كسور أو علاج عصب.",
      "لو الهدف تجميلي بحت لتحسين اللون أو الشكل البسيط، برد سن سليم بالكامل لعمل تاج يعتبر خسارة غير مبررة لقوة السن. أحيانًا التبييض مع لمسات كومبوزيت بسيطة أو فينير تحفظي يديك نتيجة أجمل وأأمن بكتير.",
      "في دينتيفيلا بنقيّم قوة كل سن أولًا، وبنشرحلك البدائل الأقل تدخلًا عشان تبقى دايمًا في الأولوية.",
    ],
    image: "/images/smile-bright.jpg",
  },
  {
    slug: "pain-free-root-canal-truth",
    topic: "root-canal",
    topicEn: "Root Canal & Pain",
    topicAr: "علاج العصب والألم",
    dateEn: "December 2, 2026",
    dateAr: "2 ديسمبر 2026",
    readTimeEn: "4 min read",
    readTimeAr: "4 دقائق قراءة",
    titleEn: "Does a Root Canal Really Hurt? What Actually Happens Today",
    titleAr: "هل علاج العصب بيوجع فعلًا؟ الحقيقة مع الأجهزة الحديثة",
    excerptEn:
      "Modern local anesthesia and magnification turn root canal treatment into a calm visit that stops toothache rather than causing it.",
    excerptAr:
      "مع التخدير الموضعي الحديث والميكروسكوب الجراحي، علاج العصب أصبح زيارة هادئة بتنهي الألم مش بتسببه.",
    contentEn: [
      "Most of the fear around root canals comes from decades-old stories. Today, profound local anesthesia ensures the tooth is completely numb before any step begins—you feel pressure or vibration, not sharp pain.",
      "Dental magnification allows us to locate narrow hidden canals quickly and disinfect them gently with ultrasonic activation. That lowers the risk of lingering infection and helps most straightforward teeth finish in one or two calm visits.",
      "If mild tenderness occurs for a day or two afterward while the ligament settles, simple anti-inflammatory care advised by your doctor keeps you comfortable.",
    ],
    contentAr: [
      "أغلب الخوف من علاج العصب جاي من تجارب قديمة. النهارده مع التخدير الموضعي الفعال بتتأكد تمامًا إن السن مخدّر قبل بدء أي خطوة — ممكن تحس فقط بضغط بسيط وليس ألم حاد.",
      "استخدام الميكروسكوب الجراحي بيساعدنا نوصل للقنوات الدقيقة بسرعة ونعقمها بلطف، وده بيقلل فرص عودة الالتهاب وبيخلّي أغلب الحالات تخلص في جلسة أو جلستين.",
      "لو ظهر إحساس خفيف بالشد أو التحسس ليوم أو اتنين بعد الجلسة، مسكن بسيط بوصفة الطبيب بيريّحك تمامًا.",
    ],
    image: "/images/clinic-interior.jpg",
  },
  {
    slug: "laser-whitening-aftercare",
    topic: "whitening",
    topicEn: "Teeth Whitening",
    topicAr: "تبييض الأسنان",
    dateEn: "November 26, 2026",
    dateAr: "26 نوفمبر 2026",
    readTimeEn: "3 min read",
    readTimeAr: "3 دقائق قراءة",
    titleEn: "First 48 Hours After Laser Whitening: The White Diet Made Simple",
    titleAr: "أول 48 ساعة بعد تبييض الأسنان: إيه اللي تاكله وتتجنبه؟",
    excerptEn:
      "Simple food and drink swaps during the first two days lock in a natural ivory glow and keep sensitivity away.",
    excerptAr:
      "اختيارات بسيطة في الأكل والشرب خلال أول يومين بعد الجلسة بتثبّت درجة التفتيح وبتقلل الحساسية.",
    contentEn: [
      "Right after whitening, enamel pores are temporarily more receptive to strong pigments. For 48 hours, skip dark coffee, black tea, berry sauces, turmeric, and smoking—or use a straw for cooled drinks.",
      "Stick to gentle pale meals like yogurt, grilled chicken, rice, pasta with light sauce, bananas, and water. Avoid ice-cold or piping-hot beverages if you notice mild zings.",
      "Use a sensitivity toothpaste with potassium nitrate for the first week to keep your teeth calm and luminous.",
    ],
    contentAr: [
      "بعد التبييض مباشرة بتكون مسام المينا أكثر قابلية لامتصاص الألوان القوية مؤقتًا. لمدة 48 ساعة حاول تتجنب القهوة الداكنة والشاي والتوت والكركم والتدخين.",
      "اعتمد على أطعمة فاتحة ولطيفة زي الزبادي والفراخ المشوية والأرز والمكرونة بالصوص الأبيض والموز والمياه الفاترة، وتجنّب المشروبات المثلجة أو السخنة جدًا.",
      "استخدم معجون مخصص للأسنان الحساسة خلال أول أسبوع للحفاظ على راحة أسنانك وإشراقها.",
    ],
    image: "/images/smile-before.jpg",
  },
  {
    slug: "clear-aligners-daily-life",
    topic: "orthodontics",
    topicEn: "Clear Aligners",
    topicAr: "التقويم الشفاف",
    dateEn: "November 18, 2026",
    dateAr: "18 نوفمبر 2026",
    readTimeEn: "4 min read",
    readTimeAr: "4 دقائق قراءة",
    titleEn: "Living With Clear Aligners: 5 Honest Tips From Day One",
    titleAr: "الحياة مع التقويم الشفاف: 5 نصائح عملية من أول يوم",
    excerptEn:
      "Wear time, cleaning habits, and keeping your tray case handy make clear aligners effortless in work and social settings.",
    excerptAr:
      "الالتزام بساعات الارتداء وتنظيف القالب وحمل العلبة الخاصة بيخلّي التقويم الشفاف مريح وسهل في شغلك ويومك.",
    contentEn: [
      "Consistent 20–22 hour daily wear is the real secret behind on-schedule results. Remove trays only for meals, hot drinks, and brushing.",
      "Never wrap aligners in a tissue at a restaurant—that is the number one reason trays get lost! Always drop them directly into their vented case.",
      "Rinse with cool water (never hot water, which warps medical polymers) and brush gently with clear soap or approved cleaning crystals.",
    ],
    contentAr: [
      "الالتزام بارتداء القالب من 20 إلى 22 ساعة يوميًا هو السر الحقيقي للوصول للنتيجة في الوقت المحدد. يُنزع فقط وقت الأكل والمشروبات الساخنة وتنظيف الأسنان.",
      "أبدًا ما تلفّش القالب في منديل في مطعم — ده السبب الأول لضياعه! حطّه دايمًا داخل العلبة المخصصة له.",
      "اشطف القالب بمياه فاترة أو باردة (تجنب المياه الساخنة عشان ما يتشوهش شكله) ونظّفه بلطف يوميًا.",
    ],
    image: "/images/clear-aligner.jpg",
  },
  {
    slug: "bleeding-gums-early-signs",
    topic: "gum-care",
    topicEn: "Gum & Hygiene",
    topicAr: "صحة اللثة والوقاية",
    dateEn: "November 10, 2026",
    dateAr: "10 نوفمبر 2026",
    readTimeEn: "3 min read",
    readTimeAr: "3 دقائق قراءة",
    titleEn: "Why Bleeding Gums Should Never Be Ignored",
    titleAr: "ليه نزيف اللثة إشارة مهمة مش لازم تتجاهلها؟",
    excerptEn:
      "Early gingivitis is completely reversible with professional scaling and gentle brushing—before it affects bone support.",
    excerptAr:
      "التهاب اللثة البسيط قابل للعلاج الكامل بتنظيف الجير الاحترافي وتعديل طريقة التفريش قبل ما يؤثر على العظم.",
    contentEn: [
      "Healthy gums do not bleed when you brush or floss gently. Seeing pink foam in the sink is usually your body's early signal of plaque irritation along the gumline.",
      "Professional ultrasonic scaling removes hardened tartar that toothbrushes cannot reach at home, calming inflammation within days.",
      "Pairing gentle circular brushing with nightly flossing protects both your fresh breath and the bone anchoring every tooth.",
    ],
    contentAr: [
      "اللثة السليمة مش بتنزف مع التفريش أو الخيط اللطيف. وجود دم بسيط عند غسيل الأسنان بيكون إنذار مبكر لتراكم البلاك والجير عند خط اللثة.",
      "جلسة تنظيف الجير بالموجات فوق الصوتية بتزيل الرواسب الصلبة اللي الفرشاة مش بتوصل لها، وده بيهدّي الالتهاب خلال أيام قليلة.",
      "الالتزام بالتفريش الهادئ واستخدام الخيط الطبي مساءً يحمي نفسك المنعش والعظم اللي بيثبت أسنانك.",
    ],
    image: "/images/clinic-interior.jpg",
  },
];
