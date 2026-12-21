export interface Treatment {
  slug: string;
  featured: boolean;
  durationMin: number;
  startingPriceEgp: number;
  icon: "sparkles" | "scan" | "anchor" | "align" | "microscope" | "shield" | "sun" | "stethoscope";
  titleEn: string;
  titleAr: string;
  shortEn: string;
  shortAr: string;
  overviewEn: string;
  overviewAr: string;
  benefitsEn: string[];
  benefitsAr: string[];
  stepsEn: string[];
  stepsAr: string[];
  image: string;
}

export interface SpecialOffer {
  id: string;
  treatmentSlug: string;
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  priceEgp: number;
  originalPriceEgp: number;
  image: string;
}

export interface BeforeAfterCase {
  id: string;
  category: "veneers" | "whitening" | "smile-makeover";
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  durationEn: string;
  durationAr: string;
  beforeImage: string;
  afterImage: string;
  beforeFilter: string;
  afterFilter: string;
  tagsEn: string[];
  tagsAr: string[];
}

export interface FaqItem {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "veneers",
    featured: true,
    durationMin: 60,
    startingPriceEgp: 4800,
    icon: "sparkles",
    titleEn: "Porcelain Veneers",
    titleAr: "فينيرز البورسلين التجميلي",
    shortEn:
      "Ultra-thin ceramic shells shaped to respect your natural enamel and facial harmony.",
    shortAr:
      "عدسات خزفية فائقة الرقة مصممة خصيصًا للحفاظ على مينا الأسنان الطبيعية وتناسق ملامح وجهك.",
    overviewEn:
      "Our conservative porcelain veneers prioritize preserving healthy enamel while correcting discoloration, small spacing, chipped edges, or uneven proportions. Every smile is previewed digitally before any tooth is touched.",
    overviewAr:
      "تعتمد عدسات البورسلين لدينا على مبدأ التحضير التحفظي للحفاظ على أكبر قدر ممكن من مينا الأسنان الطبيعية، مع معالجة التصبغات والفراغات البسيطة وتآكل الحواف، وتجربة التصميم رقميًا قبل أي إجراء.",
    benefitsEn: [
      "Minimal-prep approach preserving natural tooth structure",
      "Hand-layered translucent ceramic matching real enamel light",
      "Stain-resistant finish with written warranty plan",
      "Digital mock-up trial before final bonding",
    ],
    benefitsAr: [
      "تحضير تحفظي دقيق يحافظ على بنية السن الطبيعية",
      "بورسلين شفاف يعكس الضوء بنفس طبيعة الأسنان الحقيقية",
      "مقاومة عالية للتصبغات مع خطة متابعة مكتوبة",
      "تجربة التصميم الرقمي قبل التثبيت النهائي",
    ],
    stepsEn: [
      "Consultation, studio photos & shade analysis",
      "Digital Smile Design preview & mock-up trial",
      "Conservative micro-prep & high-precision optical scan",
      "Final adhesive bonding under magnification",
    ],
    stepsAr: [
      "الكشف الشامل والتصوير الرقمي وتحليل درجة اللون",
      "معاينة تصميم الابتسامة الرقمي وتجربة النموذج",
      "تحضير مجهري تحفظي ومسح رقمي عالي الدقة",
      "التثبيت النهائي تحت التكبير المجهري",
    ],
    image: "/images/smile-bright.jpg",
  },
  {
    slug: "smile-makeover",
    featured: true,
    durationMin: 45,
    startingPriceEgp: 1500,
    icon: "scan",
    titleEn: "Digital Smile Design",
    titleAr: "تصميم الابتسامة الرقمي",
    shortEn:
      "Preview balanced tooth proportions tailored to your lip line and expression before treatment begins.",
    shortAr:
      "شاهد شكل ابتسامتك المتوازن مع خط الشفاه وتعبيرات وجهك قبل بدء أي خطوة علاجية.",
    overviewEn:
      "Digital Smile Design turns aesthetic planning from guesswork into clear visual collaboration. Using high-resolution photography and 3D scans, we map length, width, and gum contours so you approve the plan with confidence.",
    overviewAr:
      "يحوّل تصميم الابتسامة الرقمي التخطيط التجميلي من مجرد توقع إلى معاينة بصرية واضحة. نستخدم التصوير الاحترافي والمسح ثلاثي الأبعاد لتحديد نسب الأسنان وخط اللثة بدقة لتوافق على الخطة بثقة كاملة.",
    benefitsEn: [
      "Clear visual preview before committing to treatment",
      "Integrated with your written, fixed-price plan",
      "Tailored to your face shape, age, and speech dynamics",
      "Helps avoid unnecessary over-treatment",
    ],
    benefitsAr: [
      "معاينة بصرية واضحة قبل الالتزام بأي علاج",
      "مرتبط بخطة علاج مكتوبة وسعر ثابت ومعلن",
      "مصمم حسب شكل الوجه والعمر وحركة الشفاه الطبيعية",
      "يمنع الإجراءات التجميلية الزائدة عن الحاجة",
    ],
    stepsEn: [
      "Guided clinical photo & smile video session",
      "Digital proportion analysis & arch simulation",
      "Shared consultation review with fixed cost breakdown",
      "Optional intraoral mock-up try-in",
    ],
    stepsAr: [
      "جلسة تصوير إكلينيكي وفيديو لحركة الابتسامة",
      "تحليل رقمي للنسب ومحاكاة شكل القوس السني",
      "مراجعة الخطة معك مع توضيح التكلفة الكاملة مسبقًا",
      "إمكانية تجربة نموذج مؤقت داخل الفم",
    ],
    image: "/images/clinic-interior.jpg",
  },
  {
    slug: "implants",
    featured: true,
    durationMin: 60,
    startingPriceEgp: 14500,
    icon: "anchor",
    titleEn: "Dental Implants",
    titleAr: "زراعة الأسنان الموجهة",
    shortEn:
      "3D CBCT-planned titanium implants that restore chewing comfort and natural aesthetics.",
    shortAr:
      "غرسات تيتانيوم مخططة بالأشعة ثلاثية الأبعاد لاستعادة راحة المضغ والمظهر الطبيعي للأسنان.",
    overviewEn:
      "Every implant at Dentivilla starts with 3D CBCT bone diagnostics to map exact angles and safety margins. Combined with gentle anesthesia and European sterilization standards, healing is calm and predictable.",
    overviewAr:
      "تبدأ كل حالة زراعة في دينتيفيلا بفحص أشعة مقطعية ثلاثية الأبعاد CBCT لتحديد كثافة العظم وزاوية الغرسة بدقة وأمان تام. مع التخدير الموضعي الهادئ ومعايير التعقيم الأوروبية، تكون مرحلة التعافي مريحة ومتوقعة.",
    benefitsEn: [
      "3D CBCT digital planning before surgical placement",
      "Biocompatible Swiss & German implant systems",
      "Protects neighboring teeth — no bridge grinding",
      "Long-term structural stability & natural crown shade",
    ],
    benefitsAr: [
      "تخطيط رقمي ثلاثي الأبعاد CBCT قبل الإجراء",
      "أنظمة زراعة سويسرية وألمانية معتمدة",
      "الحفاظ على الأسنان المجاورة بدون بردها لعمل جسر",
      "ثبات طويل الأمد وتركيبة نهائية بنفس لون الأسنان",
    ],
    stepsEn: [
      "3D CBCT scan & medical history assessment",
      "Gentle guided implant placement under local anesthesia",
      "Scheduled healing check-ups & integration period",
      "Custom abutment & natural zirconia/ceramic crown",
    ],
    stepsAr: [
      "أشعة ثلاثية الأبعاد وتقييم الحالة الصحية العامة",
      "وضع الغرسة بدقة وهدوء تحت تخدير موضعي مريح",
      "متابعات دورية خلال فترة التئام العظم",
      "تركيب الدعامة والتاج النهائي من الزيركون أو السيراميك",
    ],
    image: "/images/ceramic-teeth.jpg",
  },
  {
    slug: "orthodontics",
    featured: true,
    durationMin: 45,
    startingPriceEgp: 22000,
    icon: "align",
    titleEn: "Orthodontics & Clear Aligners",
    titleAr: "تقويم الأسنان والتقويم الشفاف",
    shortEn:
      "Discreet removable aligners and modern braces guided by digital bite simulations.",
    shortAr:
      "قوالب شفافة مريحة وقابلة للإزالة أو تقويم حديث بخطط محاكاة رقمية دقيقة للإطباق.",
    overviewEn:
      "Straighten crowding, gaps, or bite misalignment comfortably without interrupting your routine. We compare clear aligner trays and discreet ceramic/metal brackets honestly so you pick what fits your case and budget.",
    overviewAr:
      "عالج تزاحم الأسنان أو الفراغات أو عدم تطابق الإطباق بأسلوب مريح لا يعطل يومك. نقارن معك بشفافية بين التقويم الشفاف والتقويم الثابت الخزفي أو المعدني لاختيار الأنسب لحالتك وميزانيتك.",
    benefitsEn: [
      "Near-invisible removable trays for adults & teens",
      "Digital stage-by-stage movement preview",
      "Easier brushing and flossing with zero brackets",
      "Clear monthly installment schedule discussed upfront",
    ],
    benefitsAr: [
      "قوالب شفافة غير ملحوظة تناسب الكبار والشباب",
      "معاينة رقمية لمراحل تحرك الأسنان قبل البدء",
      "سهولة تنظيف الأسنان يوميًا بدون أسلاك",
      "خطة تقسيط شهرية واضحة ومتفق عليها مسبقًا",
    ],
    stepsEn: [
      "Clinical bite exam & panoramic/cephalometric records",
      "3D digital tooth movement simulation",
      "Tray delivery or precision bracket bonding",
      "Periodic progress reviews & custom retainers",
    ],
    stepsAr: [
      "فحص الإطباق وعمل الأشعة البانورامية والقياسات",
      "محاكاة رقمية ثلاثية الأبعاد لحركة الأسنان",
      "تسليم القوالب الشفافة أو تركيب التقويم بدقة",
      "زيارات متابعة دورية وتثبيت النتيجة بالمثبت",
    ],
    image: "/images/clear-aligner.jpg",
  },
  {
    slug: "root-canal",
    featured: false,
    durationMin: 60,
    startingPriceEgp: 2600,
    icon: "microscope",
    titleEn: "Root Canal Treatment",
    titleAr: "علاج العصب تحت الميكروسكوب",
    shortEn:
      "Pain-relieving endodontic therapy performed under magnification to save natural teeth.",
    shortAr:
      "علاج جذور دقيق تحت التكبير المجهري لإنقاذ الأسنان الطبيعية وإنهاء الألم بهدوء.",
    overviewEn:
      "Modern root canal treatment feels calm and controlled. Using dental magnification, rotary instruments, and digital apex locators, we locate hidden canals cleanly so your tooth stays functional for years.",
    overviewAr:
      "علاج العصب الحديث أصبح هادئًا ومريحًا تمامًا. باستخدام الميكروسكوب الجراحي والأجهزة الدوارة وأجهزة قياس الطول الرقمية، نصل إلى القنوات الدقيقة ونحفظ سنك الطبيعي لسنوات طويلة.",
    benefitsEn: [
      "Magnified view reveals tiny accessory canals",
      "Digital apex locator minimizes radiation exposure",
      "Profound local anesthesia for calm, pain-free visits",
      "Most straightforward cases completed in 1–2 visits",
    ],
    benefitsAr: [
      "رؤية مكبرة تكشف القنوات الفرعية الدقيقة",
      "تحديد رقمي لطول الجذر يقلل التعرض للأشعة",
      "تخدير موضعي فعال لزيارة هادئة بدون ألم",
      "إنجاز أغلب الحالات خلال جلسة أو جلستين",
    ],
    stepsEn: [
      "Digital X-ray & vitality test",
      "Rubber dam isolation & gentle anesthesia",
      "Ultrasonic disinfection & biocompatible sealing",
      "Protective coronal restoration or crown plan",
    ],
    stepsAr: [
      "أشعة رقمية واختبار حيوية السن",
      "عزل كامل بالمطاط الطبي وتخدير موضعي مريح",
      "تنظيف وتعقيم بالموجات وحشو محكم للقنوات",
      "حشوة واقية أو تاج لحماية السن بعد العلاج",
    ],
    image: "/images/ceramic-teeth.jpg",
  },
  {
    slug: "restorative",
    featured: false,
    durationMin: 45,
    startingPriceEgp: 1100,
    icon: "shield",
    titleEn: "Restorative Dentistry",
    titleAr: "الحشوات التجميلية والترميمية",
    shortEn:
      "Seamless tooth-colored nano-composite fillings, inlays, onlays, and ceramic crowns.",
    shortAr:
      "حشوات نانو كومبوزيت بنفس لون الأسنان، وتركيبات جزئية وتيجان سيراميك عالية الدقة.",
    overviewEn:
      "We rebuild decayed, fractured, or worn teeth with biocompatible ceramic and composite materials shaded to disappear seamlessly against your natural enamel.",
    overviewAr:
      "نعيد بناء الأسنان المصابة بالتسوس أو الكسور أو التآكل بمواد تجميلية متوافقة حيويًا بدرجات لونية تندمج تمامًا مع مينا أسنانك الطبيعية.",
    benefitsEn: [
      "Conservative cavity removal preserving sound dentin",
      "Invisible layered shade matching",
      "Precision bite adjustment for comfortable chewing",
      "Mercury-free, BPA-free modern materials",
    ],
    benefitsAr: [
      "إزالة دقيقة للتسوس مع الحفاظ على الجزء السليم",
      "تطابق لوني طبيعي غير مرئي بعد الانتهاء",
      "ضبط دقيق للإطباق لراحة كاملة أثناء المضغ",
      "مواد حديثة آمنة وخالية تمامًا من الزئبق",
    ],
    stepsEn: [
      "Magnified decay detection & shade selection",
      "Rubber dam isolation for strong bonding",
      "Anatomical layering or digital ceramic scan",
      "Mirror-smooth polishing & bite verification",
    ],
    stepsAr: [
      "فحص دقيق للتسوس واختيار درجة اللون",
      "عزل السن لضمان أفضل التصاق ومتانة",
      "بناء تشريحي دقيق أو مسح رقمي للتركيبة",
      "تلميع ناعم ومراجعة راحة العضّة",
    ],
    image: "/images/smile-bright.jpg",
  },
  {
    slug: "whitening",
    featured: false,
    durationMin: 45,
    startingPriceEgp: 2000,
    icon: "sun",
    titleEn: "Laser Teeth Whitening",
    titleAr: "تبييض الأسنان بالليزر",
    shortEn:
      "Gentle, sensitivity-monitored in-office brightening that lifts deep stains safely.",
    shortAr:
      "جلسة تفتيح آمنة داخل العيادة مع حماية للثة وتقليل الحساسية لإزالة التصبغات العميقة.",
    overviewEn:
      "Achieve a refreshed, natural ivory brightness in a single 45-minute visit. We apply gingival protection and desensitizing minerals so your smile glows without harsh chalkiness.",
    overviewAr:
      "احصل على ابتسامة أفتح وأكثر إشراقًا بشكل طبيعي في جلسة واحدة مدتها 45 دقيقة. نستخدم عازلًا لحماية اللثة ومعادن مهدئة لتقليل الحساسية وضمان نتيجة طبيعية ومتوازنة.",
    benefitsEn: [
      "Noticeably brighter shade in one clinic session",
      "Custom gum barrier protects soft tissues",
      "Post-whitening desensitizing care included",
      "Practical shade-maintenance advice for coffee/tea lovers",
    ],
    benefitsAr: [
      "فرق واضح في درجة اللون خلال جلسة واحدة فقط",
      "حماية كاملة للثة والأنسجة المحيطة",
      "عناية مهدئة بعد الجلسة لتقليل الحساسية",
      "إرشادات عملية للحفاظ على النتيجة مع القهوة والشاي",
    ],
    stepsEn: [
      "Baseline shade guide record & light polish",
      "Protective gingival barrier application",
      "Controlled light-activated whitening cycles",
      "Fluoride/mineral calming finish & shade comparison",
    ],
    stepsAr: [
      "تسجيل درجة اللون الأساسية وتلميع خفيف",
      "وضع طبقة الحماية الدقيقة على اللثة",
      "دورات تبييض آمنة ومنظمة",
      "تطبيق مهدئ المينا ومقارنة النتيجة النهائية",
    ],
    image: "/images/smile-bright.jpg",
  },
  {
    slug: "consultation",
    featured: false,
    durationMin: 30,
    startingPriceEgp: 500,
    icon: "stethoscope",
    titleEn: "Comprehensive Consultation",
    titleAr: "الكشف الشامل وخطة العلاج",
    shortEn:
      "Unrushed oral exam, digital diagnostics, honest answers, and a written treatment plan.",
    shortAr:
      "فحص دقيق وهادئ، تشخيص رقمي، إجابات واضحة، وخطة علاج مكتوبة بتكلفة معلنة مسبقًا.",
    overviewEn:
      "We listen first. Your initial visit includes a full gum and tooth exam, digital imaging review when needed, and a calm conversation explaining options, timelines, and fixed transparent fees before anything starts.",
    overviewAr:
      "نبدأ بالاستماع لك أولًا. تشمل زيارتك الأولى فحصًا كاملًا للأسنان واللثة، ومراجعة الأشعة الرقمية عند الحاجة، وشرحًا واضحًا لكل الخيارات والمدة والتكلفة الثابتة قبل اتخاذ أي قرار.",
    benefitsEn: [
      "Written treatment roadmap with upfront pricing",
      "No pressure or surprise add-ons",
      "Calm approach tailored for nervous patients",
      "Direct answers from Dr. Mohamed Yasser El-Gebaly",
    ],
    benefitsAr: [
      "خطة علاج مكتوبة بتفاصيل وتكلفة ثابتة مسبقًا",
      "بدون أي ضغط أو رسوم مفاجئة",
      "أسلوب هادئ ومراعي لرهبة طبيب الأسنان",
      "استشارة مباشرة مع د. محمد ياسر الجبالي",
    ],
    stepsEn: [
      "Conversation about goals, comfort & concerns",
      "Gentle tooth-by-tooth & gum health check",
      "Digital X-rays/scans if clinically indicated",
      "Written plan, timeline & fee summary to take home",
    ],
    stepsAr: [
      "حوار هادئ عن أهدافك وملاحظاتك ومستوى راحتك",
      "فحص دقيق لكل سن وصحة اللثة",
      "أشعة أو مسح رقمي فقط عند الحاجة الطبية",
      "استلام خطة علاج مكتوبة بالمدة والأسعار",
    ],
    image: "/images/clinic-interior.jpg",
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "whitening-offer",
    treatmentSlug: "whitening",
    badgeEn: "Save 29%",
    badgeAr: "وفر 29%",
    titleEn: "Laser Teeth Whitening — Single Session",
    titleAr: "تبييض الأسنان بالليزر — جلسة واحدة",
    descriptionEn:
      "Includes protective gum barrier, baseline shade record, and post-session desensitizing gel.",
    descriptionAr:
      "تشمل عازل حماية اللثة، قياس درجة اللون الأساسية، وجل مهدئ لتقليل الحساسية بعد الجلسة.",
    priceEgp: 2000,
    originalPriceEgp: 2800,
    image: "/images/smile-bright.jpg",
  },
  {
    id: "consult-offer",
    treatmentSlug: "consultation",
    badgeEn: "Save 44%",
    badgeAr: "وفر 44%",
    titleEn: "Comprehensive Consultation & Smile Planning",
    titleAr: "الكشف الشامل وتخطيط الابتسامة",
    descriptionEn:
      "Full dental examination with Dr. Mohamed Yasser El-Gebaly plus a written fixed-price treatment plan.",
    descriptionAr:
      "فحص شامل مع د. محمد ياسر الجبالي مع خطة علاج مكتوبة وتكلفة ثابتة قبل أي إجراء.",
    priceEgp: 500,
    originalPriceEgp: 900,
    image: "/images/clinic-interior.jpg",
  },
  {
    id: "cleaning-offer",
    treatmentSlug: "restorative",
    badgeEn: "Save 33%",
    badgeAr: "وفر 33%",
    titleEn: "Ultrasonic Teeth Cleaning & Scaling",
    titleAr: "تنظيف الجير وتلميع الأسنان بالموجات",
    descriptionEn:
      "Gentle plaque and tartar removal, stain polishing, and tailored daily gum care guidance.",
    descriptionAr:
      "إزالة لطيفة للجير والتصبغات بالموجات فوق الصوتية مع تلميع ونصائح مخصصة لصحة اللثة.",
    priceEgp: 800,
    originalPriceEgp: 1200,
    image: "/images/clear-aligner.jpg",
  },
];

// Same-frame studio simulations so Before/After handle aligns pixel-perfectly
export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "case-dsd",
    category: "smile-makeover",
    titleEn: "Digital Smile Design & Harmonization",
    titleAr: "تصميم وتنسيق الابتسامة الرقمي",
    summaryEn:
      "Balanced brightness and refined enamel luster tailored to natural lip posture while preserving existing tooth contours.",
    summaryAr:
      "توحيد الإشراق وتحسين لمعان المينا بما يناسب خط الشفاه الطبيعي مع الحفاظ على البنية الأصلية للأسنان.",
    durationEn: "2 Visits",
    durationAr: "زيارتان",
    beforeImage: "/images/smile-bright.jpg",
    afterImage: "/images/smile-bright.jpg",
    beforeFilter: "sepia(0.42) saturate(1.22) brightness(0.88) contrast(0.95)",
    afterFilter: "saturate(1.03) brightness(1.04) contrast(1.03)",
    tagsEn: ["Digital Smile Design", "Conservative Care"],
    tagsAr: ["تصميم رقمي", "عناية تحفظية"],
  },
  {
    id: "case-whitening",
    category: "whitening",
    titleEn: "In-Office Laser Teeth Whitening",
    titleAr: "تبييض الأسنان بالليزر داخل العيادة",
    summaryEn:
      "Gentle single-session brightening that lifts deep tea and coffee discoloration without a chalky artificial shade.",
    summaryAr:
      "تفتيح لطيف في جلسة واحدة يزيل تصبغات القهوة والشاي العميقة بنتيجة عاجية طبيعية وغير مبالغ فيها.",
    durationEn: "45 Minutes",
    durationAr: "45 دقيقة",
    beforeImage: "/images/smile-before.jpg",
    afterImage: "/images/smile-before.jpg",
    beforeFilter: "sepia(0.55) saturate(1.38) brightness(0.84) contrast(0.98)",
    afterFilter: "brightness(1.12) saturate(0.76) contrast(1.05)",
    tagsEn: ["Laser Whitening", "Low Sensitivity"],
    tagsAr: ["تبييض بالليزر", "حساسية أقل"],
  },
  {
    id: "case-veneers",
    category: "veneers",
    titleEn: "Conservative Porcelain Shade Refinement",
    titleAr: "تحسين درجة اللون بعدسات البورسلين التحفظية",
    summaryEn:
      "Translucent ceramic tone upgrade harmonizing canines and lateral incisors for a crisp, natural daylight smile.",
    summaryAr:
      "توحيد درجة لون الأنياب والقواطع بعدسات خزفية شفافة تمنح ابتسامة متجانسة وطبيعية تحت ضوء النهار.",
    durationEn: "3 Visits",
    durationAr: "3 زيارات",
    beforeImage: "/images/smile-before.jpg",
    afterImage: "/images/smile-before.jpg",
    beforeFilter: "sepia(0.38) saturate(1.18) brightness(0.89) contrast(0.96)",
    afterFilter: "brightness(1.15) saturate(0.68) contrast(1.07)",
    tagsEn: ["Porcelain Veneers", "Natural Enamel"],
    tagsAr: ["فينيرز بورسلين", "مظهر طبيعي"],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    qEn: "Will I know the exact cost before any treatment starts?",
    qAr: "هل سأعرف التكلفة الدقيقة قبل بدء أي علاج؟",
    aEn: "Yes. After your examination, you receive a written treatment plan showing every recommended step, the exact fixed price in EGP, timeline, and optional alternatives before anything begins.",
    aAr: "نعم بالتأكيد. بعد الفحص تستلم خطة علاج مكتوبة توضح كل خطوة مقترحة، والسعر الثابت بالجنيه المصري، والمدة المتوقعة، والبدائل المتاحة قبل أي إجراء.",
  },
  {
    qEn: "What are your clinic hours and where are you located?",
    qAr: "ما هي مواعيد العمل وأين يقع مكان العيادة؟",
    aEn: "We are open Saturday through Thursday from 2 PM to 10 PM (closed Fridays) at Medical Center 3, 3 Abu Dawood El-Zahery St., off Mostafa El-Nahhas St., International Schools Area, next to El-Raya School, Nasr City, Cairo.",
    aAr: "العيادة مفتوحة من السبت إلى الخميس من 2 مساءً حتى 10 مساءً (الجمعة مغلق)، في ميديكال سنتر 3، 3 ش أبو داود الظاهري متفرع من مصطفى النحاس، منطقة المدارس الدولية، بجوار مدرسة الراية، مدينة نصر، القاهرة.",
  },
  {
    qEn: "I feel anxious at the dentist. How do you handle nervous patients?",
    qAr: "أشعر بالتوتر عند طبيب الأسنان، كيف تتعاملون مع ذلك؟",
    aEn: "We go at your pace. We explain every step calmly before starting, use gentle local anesthesia techniques, take breaks whenever you raise a hand, and never rush an appointment.",
    aAr: "نتحرك بالسرعة التي تريحك. نشرح كل خطوة بهدوء قبل بدئها، ونستخدم تخديرًا موضعيًا لطيفًا، ونتوقف للاستراحة فور إشارتك، ولا نستعجل أي موعد أبدًا.",
  },
  {
    qEn: "Do I need an account to book an appointment online?",
    qAr: "هل أحتاج لإنشاء حساب لحجز موعد أونلاين؟",
    aEn: "No account required. Complete our 5-step booking flow in under 2 minutes, receive an instant reference code, and check your booking status anytime on the Status page.",
    aAr: "لا تحتاج لأي حساب. أكمل خطوات الحجز الخمس في أقل من دقيقتين، واحصل فورًا على كود مرجعي، وتابع حالة حجزك في أي وقت من صفحة متابعة الحجز.",
  },
  {
    qEn: "How are instruments sterilized between patients?",
    qAr: "كيف يتم تعقيم الأدوات بين كل مريض وآخر؟",
    aEn: "Every reusable instrument goes through ultrasonic cleaning, individual sealed pouch packaging, and Class-B autoclave sterilization cycles following European clinic protocols.",
    aAr: "تمر كل أداة قابلة لإعادة الاستخدام بتنظيف بالموجات فوق الصوتية، وتغليف فردي محكم، ودورة تعقيم بأوتوكلاف Class-B وفق البروتوكولات الأوروبية.",
  },
  {
    qEn: "Does porcelain veneer preparation damage healthy teeth?",
    qAr: "هل تحضير الفينيرز يضر الأسنان الطبيعية السليمة؟",
    aEn: "At Dentivilla we follow a conservative minimal-prep philosophy—preserving enamel whenever possible and only recommending veneers when they genuinely protect or enhance your smile.",
    aAr: "نتبع في دينتيفيلا منهج التحضير التحفظي الدقيق للحفاظ على المينا قدر الإمكان، ولا ننصح بالفينيرز إلا عندما تكون الخيار الأفضل لحماية وتحسين ابتسامتك.",
  },
  {
    qEn: "How long does laser teeth whitening last?",
    qAr: "كم تستمر نتيجة تبييض الأسنان بالليزر؟",
    aEn: "Typically 12 to 24 months depending on daily habits such as coffee, tea, and smoking. We share simple maintenance steps to keep the shade fresh longer.",
    aAr: "تستمر عادة من 12 إلى 24 شهرًا حسب العادات اليومية مثل القهوة والشاي والتدخين، مع إرشادات بسيطة للحفاظ على النتيجة لأطول فترة.",
  },
  {
    qEn: "Are installments available for implants or orthodontics?",
    qAr: "هل يتوفر نظام تقسيط للزراعة أو التقويم؟",
    aEn: "Yes, staged milestone payments aligned with treatment visits are available for orthodontic and implant plans and are clearly documented in your written plan.",
    aAr: "نعم، تتوفر خطط سداد مجزأة على مراحل متوافقة مع زيارات العلاج لحالات التقويم والزراعة وتُكتب بوضوح في خطتك العلاجية.",
  },
  {
    qEn: "How do I reschedule or cancel my visit?",
    qAr: "كيف يمكنني تعديل أو إلغاء موعدي؟",
    aEn: "Message us on WhatsApp at 0113 208 1093 with your reference code at least 24 hours ahead and our team will gladly move your slot.",
    aAr: "تواصل معنا عبر واتساب على الرقم 0113 208 1093 مع كود الحجز المرجعي قبل الموعد بـ 24 ساعة وسيسعد فريقنا بتعديل الموعد لك.",
  },
];

export const WHY_US = [
  {
    icon: "scan" as const,
    titleEn: "Precision Digital Diagnostics",
    titleAr: "تشخيص رقمي عالي الدقة",
    descEn: "Microscope magnification and 3D CBCT imaging reveal details the naked eye misses for safer, longer-lasting care.",
    descAr: "التكبير المجهري والأشعة ثلاثية الأبعاد CBCT تكشف أدق التفاصيل لضمان علاج أكثر أمانًا واستدامة.",
  },
  {
    icon: "fileText" as const,
    titleEn: "Upfront Written Treatment Plan",
    titleAr: "خطة علاج مكتوبة وسعر معلن",
    descEn: "Every option, visit timeline, and fixed fee in EGP is shared in writing before we begin a single procedure.",
    descAr: "كل الخيارات والمدة والتكلفة الثابتة بالجنيه المصري تُسلم لك مكتوبة قبل بدء أي خطوة علاجية.",
  },
  {
    icon: "heart" as const,
    titleEn: "Calm Care for Nervous Patients",
    titleAr: "رعاية هادئة لرهبة الأسنان",
    descEn: "Unrushed appointments, gentle anesthesia, and plain explanations help you feel respected and in control.",
    descAr: "مواعيد غير مستعجلة، تخدير لطيف، وشرح مبسط لتشعر دائمًا بالراحة والاطمئنان التام.",
  },
  {
    icon: "shieldCheck" as const,
    titleEn: "Sealed, Sterilised Instruments",
    titleAr: "أدوات مغلفة ومعقمة بالكامل",
    descEn: "Individual autoclave-sealed pouches opened right in front of you under European Class-B sterilization standards.",
    descAr: "أكياس تعقيم فردية تُفتح أمامك مباشرة وفق معايير التعقيم الأوروبية Class-B.",
  },
];
