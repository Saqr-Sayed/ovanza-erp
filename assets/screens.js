/* Ovanza App presentation — screen catalog (demo data) */
window.PITCH_CHAPTERS = [
  {
    "key": "overview",
    "num": "",
    "title": "نظرة القيادة",
    "short": "نظرة القيادة",
    "desc": "لوحة القيادة التنفيذية وواجهات الهاتف حسب الدور",
    "count": 4
  },
  {
    "key": "production",
    "num": "01",
    "title": "الإنتاج والتصنيع",
    "short": "الإنتاج",
    "desc": "الورديات، الإنتاج، الهالك، الخامات، الأعطال، والعمال",
    "count": 15
  },
  {
    "key": "inventory",
    "num": "02",
    "title": "المخزون والمشتريات والمستودعات",
    "short": "المخزون",
    "desc": "الأرصدة والدفعات والصلاحية ودورة الشراء والتحويلات",
    "count": 7
  },
  {
    "key": "quality",
    "num": "03",
    "title": "الجودة والصيانة",
    "short": "الجودة",
    "desc": "الفحوصات ثلاثية المراحل، الإفراج عن الدفعات، والصيانة الوقائية",
    "count": 7
  },
  {
    "key": "hr",
    "num": "04",
    "title": "الموارد البشرية والرواتب",
    "short": "الموارد البشرية",
    "desc": "الحضور، الإجازات، السلف، التصاريح، الرواتب، الأداء، والملفات",
    "count": 12
  },
  {
    "key": "approvals",
    "num": "05",
    "title": "الموافقات وسير القرار",
    "short": "الموافقات",
    "desc": "كل اعتماد عند صاحب الصلاحية، بسبب موثق، وأثر مباشر",
    "count": 4
  },
  {
    "key": "community",
    "num": "06",
    "title": "المجتمع والتواصل والإشعارات",
    "short": "المجتمع",
    "desc": "المجتمع، المحادثات، التقويم، المناسبات، والإشعارات",
    "count": 13
  },
  {
    "key": "sales",
    "num": "07",
    "title": "المبيعات والعملاء",
    "short": "المبيعات",
    "desc": "العملاء، أوامر البيع، الفواتير، والربحية",
    "count": 5
  },
  {
    "key": "reports",
    "num": "08",
    "title": "التكاليف والتقارير",
    "short": "التكاليف والتقارير",
    "desc": "مركز التقارير، تقارير الجودة والإنتاج والمخزون والأفراد، والتكاليف",
    "count": 4
  },
  {
    "key": "admin",
    "num": "09",
    "title": "الإدارة والبيانات الأساسية",
    "short": "الإدارة",
    "desc": "المستخدمون، الأدوار، الصلاحيات، الآلات، المنتجات، الخامات، والموردون",
    "count": 9
  },
  {
    "key": "governance",
    "num": "10",
    "title": "الحوكمة والرقابة والاستمرارية",
    "short": "الحوكمة",
    "desc": "سجلات النشاط والتدقيق، النسخ الاحتياطي، الأرشفة، وصحة النظام",
    "count": 8
  }
];
window.PITCH_SCREENS = [
  {
    "id": "exec",
    "title": "لوحة القيادة التنفيذية",
    "chapter": "overview",
    "chapterTitle": "نظرة القيادة",
    "chapterNum": "",
    "chapterShort": "نظرة القيادة",
    "desc": "ملخص لحظي للإدارة: قيمة المخزون، نسبة الحضور، معدل الجودة، الإنتاج الفعلي، كفاءة المعدات، والتنبيهات الحرجة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "employee-home",
    "title": "الرئيسية الذكية للموظف",
    "chapter": "overview",
    "chapterTitle": "نظرة القيادة",
    "chapterNum": "",
    "chapterShort": "نظرة القيادة",
    "desc": "حضور اليوم، رصيد الإجازات، الطلبات الجارية، آخر راتب، والإجراءات السريعة — كلها من الهاتف.",
    "modes": [
      "phone"
    ]
  },
  {
    "id": "phone-shell",
    "title": "واجهة الهاتف حسب الدور",
    "chapter": "overview",
    "chapterTitle": "نظرة القيادة",
    "chapterNum": "",
    "chapterShort": "نظرة القيادة",
    "desc": "تبويبات تتشكل وفق دور المستخدم: الرئيسية، الإنتاج، الأقسام، المجتمع — بلا ازدحام ولا خيارات لا تخصه.",
    "modes": [
      "phone"
    ]
  },
  {
    "id": "phone-services",
    "title": "بوابة الخدمات لأدوار الخدمة",
    "chapter": "overview",
    "chapterTitle": "نظرة القيادة",
    "chapterNum": "",
    "chapterShort": "نظرة القيادة",
    "desc": "واجهة مبسطة لأدوار الخدمات: الحضور والإجراءات اليومية والتنبيهات في شاشة واحدة.",
    "modes": [
      "phone"
    ]
  },
  {
    "id": "production-dashboard",
    "title": "لوحة الإنتاج اللحظية",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "حالة خطوط الإنتاج والأوامر النشطة والمعدات في شاشة واحدة، مع إجراءات سريعة للمشرف.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-line-detail",
    "title": "تفاصيل خط الإنتاج",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "الفريق والوردية والمعدات ومؤشرات الخط، مع زر مباشر لتسجيل الإنتاج.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-orders",
    "title": "أوامر الإنتاج",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "قائمة أوامر الإنتاج حسب الحالة والأولوية، ومتابعة التقدم والكميات المرتبطة بكل أمر.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-order-detail",
    "title": "تفاصيل أمر الإنتاج",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "الكمية المخططة والمنفذة، فريق العمل، والدفعات المرتبطة بأمر الإنتاج.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "shift-control",
    "title": "إدارة الوردية",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "بدء الوردية وتشغيل الخط وإيقافه واستئنافه، مع مؤقت واضح لزمن التشغيل.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-entry",
    "title": "تسجيل الإنتاج",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "إدخال كميات الإنتاج والهالك للوردية والدفعة بخطوات قصيرة من الهاتف أو الحاسوب.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-stats",
    "title": "إحصائيات الإنتاج",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "مؤشرات الإنتاج اليومية والأسبوعية ونسب تحقيق الأهداف.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "material-issue",
    "title": "صرف الخامات",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "صرف الخامات من المخزون إلى خط الإنتاج أو أمر الإنتاج بكمية موثقة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "waste-record",
    "title": "تسجيل الهالك",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "توثيق الهالك وأسبابه أولًا بأول لوقف التكرار وقياس التكلفة الحقيقية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "breakdown-report",
    "title": "بلاغ عطل",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "إبلاغ فوري عن العطل بوصفه وأولويته ليصل إلى المسؤول المناسب.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "worker-assignment",
    "title": "إسناد العمال",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "توزيع العمال على مهام الوردية وآلات الخط ومتابعة حالة كل مهمة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "worker-tasks",
    "title": "مهام العمال",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "قائمة المهام اليومية للعامل على هاتفه، مع وضوح ما أُنجز وما بقي.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "manufacturing-dashboard",
    "title": "لوحة التصنيع",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "نظرة مركزة على أوامر التصنيع والدفعات والحالة التشغيلية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "batch-list",
    "title": "قائمة الدفعات",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "متابعة الدفعات بحسب حالتها وصلاحيتها وموقعها.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "batch-detail",
    "title": "تفاصيل الدفعة",
    "chapter": "production",
    "chapterTitle": "الإنتاج والتصنيع",
    "chapterNum": "01",
    "chapterShort": "الإنتاج",
    "desc": "رقم الدفعة وكميتها وموقعها والحركات المرتبطة بها في سجل واحد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "inventory-dashboard",
    "title": "لوحة المخزون",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "الأصناف والكميات والحد الأدنى وتنبيهات الصلاحية في شاشة واحدة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "inventory-lots",
    "title": "دفعات المخزون",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "تتبع الكميات على مستوى الدفعة وتاريخ الصلاحية والموقع.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "product-bom",
    "title": "قائمة مواد المنتج (BOM)",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "مكونات كل منتج وكمياتها في شجرة مواد واضحة تغذي الإنتاج والتكلفة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "my-purchases",
    "title": "طلبات الشراء الذاتية",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "الموظف يختار احتياجه من المنتجات المتاحة ويتابع حالة طلبه.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "purchase-orders",
    "title": "أوامر الشراء",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "أوامر الشراء والموردون والاستلام، مع حالة الاعتماد والتوريد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "warehouse-transfer-detail",
    "title": "تفاصيل تحويل المخزون",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "مسار التحويل بين المستودعات وحالة الطلب والكميات المنقولة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "warehouse-transfer-form",
    "title": "إنشاء تحويل مخزون",
    "chapter": "inventory",
    "chapterTitle": "المخزون والمشتريات والمستودعات",
    "chapterNum": "02",
    "chapterShort": "المخزون",
    "desc": "طلب تحويل كمية بين مستودعين بخطوات محددة ووجهة واضحة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "quality-dashboard",
    "title": "لوحة الجودة",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "مؤشرات الجودة اليومية ونتائج الفحوصات والملاحظات المفتوحة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "material-inspection",
    "title": "فحص الخامات",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "فحص الخامات الواردة وتسجيل نتائجها قبل دخولها الإنتاج.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "process-control",
    "title": "مراقبة العمليات",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "فحوصات أثناء التشغيل لضبط العملية قبل الوصول إلى المنتج النهائي.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "final-inspection",
    "title": "فحص المنتج النهائي",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "اعتماد المنتج النهائي بمظهر ومواصفات وتوثيق نتيجة الفحص.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "maintenance-dashboard",
    "title": "لوحة الصيانة",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "طلبات الصيانة والصيانة المجدولة والمتأخرة وسجل الأعطال.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "maintenance-schedule",
    "title": "جدول الصيانة الوقائية",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "مواعيد الصيانة الدورية لتفادي التوقف المفاجئ.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "machine-history",
    "title": "سجل صيانة الآلة",
    "chapter": "quality",
    "chapterTitle": "الجودة والصيانة",
    "chapterNum": "03",
    "chapterShort": "الجودة",
    "desc": "كل ما يخص الآلة من طلبات وإصلاحات وقطع في سجل واحد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "hr-dashboard",
    "title": "لوحة الموارد البشرية",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "الإجازات المعلقة والورديات والعقود القريبة من الانتهاء وتنبيهات الفريق.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "attendance",
    "title": "الحضور والانصراف",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "تسجيل الحضور اليومي ومتابعته شهريًا على تقويم وبطاقات ملخصة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "leave-report",
    "title": "تقرير الإجازات",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "ملخص الطلبات المعتمدة والمعلقة والمرفوضة والأيام المستخدمة حسب النوع.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "payroll-dashboard",
    "title": "مسير الرواتب",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "تجهيز ومراجعة مسير الرواتب الشهري والبدلات والاستقطاعات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "employee-salary",
    "title": "قسيمة الراتب",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "تفاصيل الراتب والمستحقات والاستقطاعات للموظف في صفحة واضحة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "performance-dashboard",
    "title": "لوحة الأداء",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "تقييم الأداء وترتيب الموظفين ومؤشرات الإنتاجية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "shift-management",
    "title": "إدارة الورديات",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "إنشاء الورديات وتعيين الفرق ومتابعة الالتزام.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "employee-profile",
    "title": "الملف الوظيفي",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "البيانات الشخصية والمهنية والمهارات والإنجازات في ملف واحد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "employee-documents",
    "title": "مستندات وأصول الموظف",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "سجل المستندات والأصول المسلّمة للموظف مع حالة كل عنصر.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "employee-permits",
    "title": "تصاريح الموظف",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "طلب التصاريح ومتابعة حالتها من الهاتف.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "my-advances",
    "title": "السلف",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "السلف المطلوبة والمستحقة ورصيد كل سلفة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "hr-workspace",
    "title": "مساحة عمل الموارد البشرية",
    "chapter": "hr",
    "chapterTitle": "الموارد البشرية والرواتب",
    "chapterNum": "04",
    "chapterShort": "الموارد البشرية",
    "desc": "ملف الموظف وفريقه وأدوات الموارد البشرية والبحث في لوحة واحدة على الحاسوب.",
    "modes": [
      "desktop"
    ]
  },
  {
    "id": "leave-approval",
    "title": "اعتماد الإجازات",
    "chapter": "approvals",
    "chapterTitle": "الموافقات وسير القرار",
    "chapterNum": "05",
    "chapterShort": "الموافقات",
    "desc": "قائمة الإجازات المعلقة بتفاصيل الموظف والرصيد، مع القرار.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "advance-approval",
    "title": "اعتماد السلف",
    "chapter": "approvals",
    "chapterTitle": "الموافقات وسير القرار",
    "chapterNum": "05",
    "chapterShort": "الموافقات",
    "desc": "طلبات السلف المعلقة بالمبالغ والخصومات، مع الموافقة أو الرفض.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "permit-approval",
    "title": "اعتماد التصاريح",
    "chapter": "approvals",
    "chapterTitle": "الموافقات وسير القرار",
    "chapterNum": "05",
    "chapterShort": "الموافقات",
    "desc": "مراجعة التصاريح المعلقة وقبولها أو رفضها بسبب واضح.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "purchase-approvals",
    "title": "اعتماد المشتريات",
    "chapter": "approvals",
    "chapterTitle": "الموافقات وسير القرار",
    "chapterNum": "05",
    "chapterShort": "الموافقات",
    "desc": "مراجعة طلبات الشراء واعتمادها قبل تحويلها إلى أمر شراء.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "social-comments",
    "title": "منشور وتعليقات المجتمع",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "منشورات الزملاء والتعليقات والتفاعل داخل النظام.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "chat-room",
    "title": "محادثة الفريق",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "محادثات جماعية منظمة حول العمل، مع إمكانية إرسال رسائل صوتية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "new-chat",
    "title": "محادثة جديدة",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "بدء محادثة مع زميل أو مجموعة بسهولة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "group-details",
    "title": "تفاصيل المجموعة",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "أعضاء المجموعة ووصفها وإعداداتها.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "saved-messages",
    "title": "الرسائل المحفوظة",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "حفظ الرسائل المهمة والرجوع إليها في أي وقت.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "community-search",
    "title": "البحث في المجتمع",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "البحث في المنشورات والزملاء والمحتوى داخل المجتمع.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "calendar",
    "title": "التقويم",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "الفعاليات والمناسبات ومواعيد الفريق في تقويم واحد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "celebrations",
    "title": "الاحتفالات والمناسبات",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "أعياد الميلاد وذكرى الانضمام والمناسبات الاجتماعية داخل الشركة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "hall-of-fame",
    "title": "لوحة التكريم",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "إبراز الموظفين المتميزين وإنجازاتهم.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "award-achievement",
    "title": "منح شهادة تقدير",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "تكريم موظف بإنجاز محدد ونشره في المجتمع.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "chat-media-policy",
    "title": "سياسة وسائط المحادثات",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "ضبط إعدادات الصور والملفات في المحادثات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "notifications",
    "title": "الإشعارات",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "كل التنبيهات في مكان واحد: الاعتمادات والورديات والتنبيهات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "notification-settings",
    "title": "إعدادات الإشعارات",
    "chapter": "community",
    "chapterTitle": "المجتمع والتواصل والإشعارات",
    "chapterNum": "06",
    "chapterShort": "المجتمع",
    "desc": "التحكم في أنواع التنبيهات والأجهزة وتذكيرات الورديات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "customers",
    "title": "العملاء",
    "chapter": "sales",
    "chapterTitle": "المبيعات والعملاء",
    "chapterNum": "07",
    "chapterShort": "المبيعات",
    "desc": "دليل العملاء وبيانات التواصل وحالة الحساب.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "sales-orders",
    "title": "أوامر البيع",
    "chapter": "sales",
    "chapterTitle": "المبيعات والعملاء",
    "chapterNum": "07",
    "chapterShort": "المبيعات",
    "desc": "إنشاء أوامر البيع ومتابعة حالتها في قائمة واحدة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "sales-order-detail",
    "title": "تفاصيل أمر البيع",
    "chapter": "sales",
    "chapterTitle": "المبيعات والعملاء",
    "chapterNum": "07",
    "chapterShort": "المبيعات",
    "desc": "تفاصيل العميل والمنتجات والكميات وحالة التنفيذ.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "sales-order-form",
    "title": "إنشاء أمر بيع",
    "chapter": "sales",
    "chapterTitle": "المبيعات والعملاء",
    "chapterNum": "07",
    "chapterShort": "المبيعات",
    "desc": "إنشاء أمر بيع جديد باختيار العميل والمنتجات والكميات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "invoice-detail",
    "title": "تفاصيل الفاتورة",
    "chapter": "sales",
    "chapterTitle": "المبيعات والعملاء",
    "chapterNum": "07",
    "chapterShort": "المبيعات",
    "desc": "الفاتورة والكميات والخصومات والإجماليات وحالة السداد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "reports-dashboard",
    "title": "لوحة التقارير",
    "chapter": "reports",
    "chapterTitle": "التكاليف والتقارير",
    "chapterNum": "08",
    "chapterShort": "التكاليف والتقارير",
    "desc": "مركز التقارير الشامل: الإنتاج والجودة والموارد البشرية والمخزون.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "quality-report",
    "title": "تقرير الجودة",
    "chapter": "reports",
    "chapterTitle": "التكاليف والتقارير",
    "chapterNum": "08",
    "chapterShort": "التكاليف والتقارير",
    "desc": "نسب النجاح والرفض وتوزيع الأسباب في تقرير واحد.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "costing-report",
    "title": "تقرير التكاليف",
    "chapter": "reports",
    "chapterTitle": "التكاليف والتقارير",
    "chapterNum": "08",
    "chapterShort": "التكاليف والتقارير",
    "desc": "تكلفة المنتجات ومكوناتها ومقارنتها بسعر البيع.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "margin-analysis",
    "title": "تحليل هامش الربح",
    "chapter": "reports",
    "chapterTitle": "التكاليف والتقارير",
    "chapterNum": "08",
    "chapterShort": "التكاليف والتقارير",
    "desc": "ربحية المنتجات مقارنة بالتكاليف والمبيعات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "admin-dashboard",
    "title": "لوحة إدارة النظام",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "نظرة عامة على مستخدمي النظام والصلاحيات والبيانات الأساسية والإجراءات الإدارية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "user-management",
    "title": "إدارة المستخدمين",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "إنشاء المستخدمين وربطهم بالأدوار والأقسام.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "role-permissions",
    "title": "الأدوار والصلاحيات",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "إنشاء الأدوار وتحديد مستواها وصلاحياتها.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "permission-management",
    "title": "الصلاحيات",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "قائمة الصلاحيات وتفعيلها للمستخدمين والأدوار.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "machine-management",
    "title": "إدارة الآلات",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "بيانات الآلات والخطوط التي تخدمها وحالتها.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "product-management",
    "title": "إدارة المنتجات",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "المنتجات وأكوادها ووحداتها وتصنيفاتها.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "raw-material-management",
    "title": "إدارة الخامات",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "المواد الخام وأكوادها وحدود المخزون وتنبيهات النقص.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "supplier-management",
    "title": "إدارة الموردين",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "بيانات الموردين والتوريدات المرتبطة بهم.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "production-line-management",
    "title": "إدارة خطوط الإنتاج",
    "chapter": "admin",
    "chapterTitle": "الإدارة والبيانات الأساسية",
    "chapterNum": "09",
    "chapterShort": "الإدارة",
    "desc": "خطوط الإنتاج ومعداتها وسعتها التشغيلية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "activity-logs",
    "title": "سجل النشاط",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "سجل من فعل ماذا ومتى داخل النظام.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "audit-logs",
    "title": "سجل التدقيق",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "سجل تفصيلي للتغييرات والعمليات الحساسة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "backup-management",
    "title": "النسخ الاحتياطي",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "إنشاء النسخ الاحتياطية ومراقبتها والاطلاع على حالة آخر نسخة.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "data-export",
    "title": "تصدير البيانات",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "تصدير البيانات بصيغ مناسبة للمراجعة والتحليل.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "archiving-dashboard",
    "title": "لوحة الأرشفة",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "أرشفة المستندات والبحث فيها سريعًا.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "system-stats",
    "title": "إحصائيات النظام",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "أداء النظام والمستخدمين والعمليات.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "system-maintenance",
    "title": "صيانة النظام",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "إعدادات الصيانة ووضع التشغيل ومتابعة الجاهزية.",
    "modes": [
      "desktop",
      "phone"
    ]
  },
  {
    "id": "settings",
    "title": "إعدادات التطبيق",
    "chapter": "governance",
    "chapterTitle": "الحوكمة والرقابة والاستمرارية",
    "chapterNum": "10",
    "chapterShort": "الحوكمة",
    "desc": "تفضيلات الواجهة والإشعارات واللغة.",
    "modes": [
      "desktop",
      "phone"
    ]
  }
];
