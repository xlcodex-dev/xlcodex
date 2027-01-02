export interface BilingualText {
  ar: string;
  en: string;
}

export interface CaseStudyProject {
  slug: string;
  title: BilingualText;
  category: BilingualText;
  client: BilingualText;
  year: string;
  isDemo: boolean;
  headline: BilingualText;
  story: BilingualText;
  problem: BilingualText;
  build: BilingualText;
  features: BilingualText[];
  technologies: string[];
  tags: BilingualText[];
  coverImage: string;
  galleryImages: string[];
  featuredRow: 1 | 2;
  wide?: boolean;
  liveUrl: string;
  quoteServiceId: string;
  metrics: { label: BilingualText; value: BilingualText }[];
}

export interface ServiceRowItem {
  number: string;
  serviceId: string;
  title: BilingualText;
  description: BilingualText;
  deliverables: BilingualText[];
}

export interface ProcessStep {
  number: string;
  title: BilingualText;
  bullets: BilingualText[];
  glowColor: string;
  accentTitle?: boolean;
}

export interface WhyItem {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export const BYALAM_NAV = [
  { id: "projects", ar: "أعمالنا", en: "Our Work", href: "/#projects" },
  { id: "services", ar: "خدماتنا", en: "Services", href: "/#services" },
  { id: "process", ar: "كيف نعمل؟", en: "Process", href: "/#process" },
  { id: "why", ar: "من نحن؟", en: "Who We Are", href: "/#why-xlcodex" },
];

export interface PartnerLeader {
  name: string;
  logo: string;
}

export const PARTNER_LEADERS: PartnerLeader[] = [
  { name: "Microsoft", logo: "/logos/partners/microsoft.svg" },
  { name: "Oracle", logo: "/logos/partners/oracle.svg" },
  { name: "Lenovo", logo: "/logos/partners/lenovo.svg" },
  { name: "IBM", logo: "/logos/partners/ibm.svg" },
  { name: "Dell Technologies", logo: "/logos/partners/dell.svg" },
  { name: "Hewlett Packard Enterprise (HPE)", logo: "/logos/partners/hpe.svg" },
  { name: "Cisco", logo: "/logos/partners/cisco.svg" },
  { name: "Huawei", logo: "/logos/partners/huawei.svg" },
  { name: "stc Solutions", logo: "/logos/partners/stc-solutions.svg" },
  { name: "Elm Company", logo: "/logos/partners/elm.png" },
  { name: "Saudi Business Machines (SBM)", logo: "/logos/partners/sbm.png" },
  { name: "Accenture", logo: "/logos/partners/accenture.svg" },
  { name: "SAP", logo: "/logos/partners/sap.svg" },
  { name: "Amazon Web Services (AWS)", logo: "/logos/partners/aws.svg" },
  { name: "Deloitte", logo: "/logos/partners/deloitte.svg" },
];

export const PORTFOLIO_PROJECTS: CaseStudyProject[] = [
  {
    slug: "brightsmile-dental",
    title: { ar: "عيادة برايت سمايل للأسنان", en: "BrightSmile Dental Clinic" },
    category: { ar: "نموذج موقع عيادة", en: "Dental Clinic Demo" },
    client: { ar: "نموذج تجريبي لعيادة أسنان", en: "Concept Demo — Dental Clinic" },
    year: "2026",
    isDemo: true,
    headline: {
      ar: "عرض واضح لخدمات العيادة مع حجز موعد عبر الإنترنت",
      en: "Clear clinic services with online appointment booking",
    },
    story: {
      ar: "نموذج تجريبي لموقع عيادة أسنان يعرض الزراعة والتقويم والتبييض والقشور التجميلية وعلاج العصب وطب أسنان الأطفال، مع نموذج حجز مواعيد سهل من الجوال وسطح المكتب.",
      en: "An interactive dental clinic demo showcasing implants, orthodontics, whitening, veneers, root canal, and pediatric dentistry with a simple online booking flow.",
    },
    problem: {
      ar: "كثير من مواقع العيادات مزدحمة ومشتتة، فيصعب على المريض العثور على الخدمة المناسبة أو حجز موعد بسرعة من الجوال.",
      en: "Many clinic websites feel cluttered, making it hard for patients to find the right treatment or book quickly on mobile.",
    },
    build: {
      ar: "بنينا واجهة هادئة ومنظمة تقسّم خدمات الأسنان بوضوح، وتوصل المريض إلى نموذج الحجز بخطوة واحدة.",
      en: "We built a calm, structured interface that organizes treatments clearly and leads visitors to the booking form in one step.",
    },
    features: [
      { ar: "عرض واضح لجميع خدمات الأسنان وتخصصاتها", en: "Structured sections for all dental services" },
      { ar: "نموذج حجز مواعيد إلكتروني بسيط وسريع", en: "Simple online appointment booking form" },
      { ar: "تصميم متجاوب ومريح على الجوال وسطح المكتب", en: "Responsive layout across mobile and desktop" },
      { ar: "قسم واضح لمعلومات التواصل ومواعيد العمل وعناصر الثقة", en: "Clear clinic details, hours, and contact section" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    tags: [
      { ar: "عيادات أسنان", en: "Dental Clinic" },
      { ar: "حجز مواعيد", en: "Online Booking" },
    ],
    coverImage: "/images/projects/brightsmile-1.png",
    galleryImages: ["/images/projects/brightsmile-1.png", "/images/projects/brightsmile-2.png"],
    featuredRow: 1,
    wide: true,
    liveUrl: "https://bgp0.github.io/dental-clinic-website/",
    quoteServiceId: "clinic",
    metrics: [
      { label: { ar: "نوع المشروع", en: "Project Type" }, value: { ar: "تجريبي", en: "Demo" } },
      { label: { ar: "الحجز الإلكتروني", en: "Online Booking" }, value: { ar: "متوفر", en: "Yes" } },
    ],
  },
  {
    slug: "swiftbox-logistics",
    title: { ar: "سويفت بوكس للشحن والتوصيل", en: "SwiftBox Logistics" },
    category: { ar: "نموذج موقع شحن", en: "Logistics Demo" },
    client: { ar: "نموذج تجريبي لشركة شحن", en: "Concept Demo — Logistics" },
    year: "2026",
    isDemo: true,
    headline: {
      ar: "تتبع الشحنات وجداول الأسعار في واجهة سريعة",
      en: "Parcel tracking and pricing in a clean interface",
    },
    story: {
      ar: "نموذج تجريبي لموقع شركة شحن وتوصيل يشمل تتبع الطرود، استعراض باقات الخدمات، وجداول أسعار واضحة تسهل على العميل اتخاذ القرار.",
      en: "A fictional delivery company website demo featuring parcel tracking, service tiers, and clear pricing tables.",
    },
    problem: {
      ar: "يريد عملاء شركات الشحن معرفة سعر الشحنة وحالتها بسرعة، دون التنقل بين صفحات كثيرة.",
      en: "Delivery customers want instant answers on pricing and parcel status without digging through multiple pages.",
    },
    build: {
      ar: "جمعنا خانة تتبع الشحنة والخدمات وجداول الأسعار في صفحة واضحة تُفتح بسرعة على الجوال.",
      en: "We combined parcel tracking, delivery services, and pricing tables into one fast, scannable layout.",
    },
    features: [
      { ar: "واجهة تتبع شحنات واضحة وسهلة الاستخدام", en: "Clear parcel tracking experience" },
      { ar: "عرض باقات الشحن والخدمات حسب السرعة والتغطية", en: "Tiered service breakdown by speed and coverage" },
      { ar: "جداول أسعار مفهومة دون تفاصيل معقدة", en: "Easy-to-read pricing tables" },
      { ar: "أداء سريع وتجربة متناسقة على جميع الشاشات", en: "Fast loading across desktop and mobile" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    tags: [
      { ar: "شحن وتوصيل", en: "Delivery" },
      { ar: "تتبع شحنات", en: "Parcel Tracking" },
    ],
    coverImage: "/images/projects/swiftbox-1.png",
    galleryImages: ["/images/projects/swiftbox-1.png", "/images/projects/swiftbox-2.png"],
    featuredRow: 1,
    liveUrl: "https://bgp0.github.io/delivery-company-website/",
    quoteServiceId: "corporate",
    metrics: [
      { label: { ar: "نوع المشروع", en: "Project Type" }, value: { ar: "تجريبي", en: "Demo" } },
      { label: { ar: "تتبع الشحنات", en: "Parcel Tracking" }, value: { ar: "واجهة حية", en: "Live UI" } },
    ],
  },
  {
    slug: "weathernow-dashboard",
    title: { ar: "لوحة ويذر ناو للطقس", en: "WeatherNow Dashboard" },
    category: { ar: "نموذج لوحة تحكم", en: "Dashboard Demo" },
    client: { ar: "نموذج تطبيقي ببيانات مباشرة", en: "Live API Concept Demo" },
    year: "2026",
    isDemo: true,
    headline: {
      ar: "حالة الطقس مباشرة مع رسم بياني لـ24 ساعة وتوقعات 7 أيام",
      en: "Live weather with 24-hour chart and 7-day forecast",
    },
    story: {
      ar: "لوحة تحكم تفاعلية للطقس تتيح لك البحث عن أي مدينة ومعرفة حالتها الحالية، مع رسم بياني لدرجات الحرارة خلال 24 ساعة وتوقعات 7 أيام ببيانات مباشرة من Open-Meteo.",
      en: "An interactive weather dashboard where you can search any city for current conditions, a 24-hour temperature chart, and a 7-day forecast powered by Open-Meteo.",
    },
    problem: {
      ar: "يحتاج عرض البيانات الحية بشكل منظم ومفهوم إلى واجهة تُخفي التعقيد وتتيح للمستخدم قراءة الرقم والمعلومة بنظرة واحدة.",
      en: "Presenting live API data clearly requires a dashboard that lets users scan key numbers at a glance.",
    },
    build: {
      ar: "ربطنا اللوحة ببيانات طقس مباشرة عبر واجهة برمجية مجانية، مع رسم بياني واضح للساعات وتوقعات أسبوعية منظمة.",
      en: "We connected the dashboard to the live Open-Meteo API with an hourly chart and clean 7-day forecast cards.",
    },
    features: [
      { ar: "بحث فوري عن أي مدينة حول العالم", en: "Instant city search worldwide" },
      { ar: "رسم بياني تفاعلي للحرارة خلال 24 ساعة", en: "24-hour temperature chart" },
      { ar: "توقعات منظمة لمدة 7 أيام قادمة", en: "Structured 7-day weather forecast" },
      { ar: "قراءة مباشرة عبر Open-Meteo API", en: "Real-time data powered by Open-Meteo API" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas Chart", "Open-Meteo API"],
    tags: [
      { ar: "لوحة تحكم", en: "Dashboard" },
      { ar: "بيانات مباشرة", en: "Live API" },
    ],
    coverImage: "/images/projects/weathernow-1.png",
    galleryImages: ["/images/projects/weathernow-1.png", "/images/projects/weathernow-2.png"],
    featuredRow: 2,
    liveUrl: "https://bgp0.github.io/weathernow-dashboard/",
    quoteServiceId: "custom",
    metrics: [
      { label: { ar: "رسم حراري", en: "Hourly Chart" }, value: { ar: "24 ساعة", en: "24h" } },
      { label: { ar: "التوقعات", en: "Forecast" }, value: { ar: "7 أيام", en: "7 Days" } },
    ],
  },
  {
    slug: "lumiere-salon",
    title: { ar: "صالون لوميير ونظام الحجز", en: "Lumière Salon & Admin" },
    category: { ar: "نموذج حجز وإدارة", en: "Booking & Admin Demo" },
    client: { ar: "نموذج تجريبي لصالون تجميل", en: "Concept Demo — Beauty Salon" },
    year: "2026",
    isDemo: true,
    headline: {
      ar: "كتالوج خدمات وحجز مواعيد مع لوحة إدارة كاملة",
      en: "Service catalogue, booking flow, and admin panel",
    },
    story: {
      ar: "نموذج تجريبي لصالون تجميل يضم كتالوج الخدمات، ملفات المختصات، حجز المواعيد، ولوحة تحكم إدارية لإدارة الطلبات والمواعيد.",
      en: "A fictional beauty salon demo with a services catalogue, stylist profiles, appointment booking, and an admin panel.",
    },
    problem: {
      ar: "تُضيّع إدارة حجوزات الصالون بالرسائل اليدوية الوقت، وتسبب تضاربًا في المواعيد بين العميلات والمختصات.",
      en: "Managing salon bookings over manual chat messages wastes time and leads to scheduling conflicts.",
    },
    build: {
      ar: "صممنا واجهة أنيقة لعرض الخدمات على العميلة، ومعها لوحة إدارة منظمة تسهّل متابعة المواعيد والحجوزات من مكان واحد.",
      en: "We paired a clean customer booking storefront with a straightforward admin panel to manage appointments in one place.",
    },
    features: [
      { ar: "كتالوج خدمات منظم مع الأسعار والمدد", en: "Organized services catalogue with pricing" },
      { ar: "ملفات المختصات لاختيار الخدمة المناسبة", en: "Stylist profiles for easy booking choices" },
      { ar: "نظام حجز مواعيد سهل للعميلات", en: "Guided customer appointment booking flow" },
      { ar: "لوحة تحكم إدارية لمتابعة وتنظيم الحجوزات", en: "Built-in admin panel for managing bookings" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Admin UI"],
    tags: [
      { ar: "حجز صالون", en: "Salon Booking" },
      { ar: "لوحة إدارة", en: "Admin Panel" },
    ],
    coverImage: "/images/projects/lumiere-1.png",
    galleryImages: ["/images/projects/lumiere-1.png", "/images/projects/lumiere-2.png"],
    featuredRow: 2,
    liveUrl: "https://bgp0.github.io/salon-booking-admin/",
    quoteServiceId: "clinic",
    metrics: [
      { label: { ar: "لوحة الإدارة", en: "Admin Panel" }, value: { ar: "مشمولة", en: "Included" } },
      { label: { ar: "ملفات المختصات", en: "Stylists" }, value: { ar: "متوفر", en: "Yes" } },
    ],
  },
];

export const SERVICE_ROWS: ServiceRowItem[] = [
  {
    number: "01",
    serviceId: "ecommerce",
    title: { ar: "المواقع والمتاجر الإلكترونية", en: "Websites & E-Commerce" },
    description: {
      ar: "نصمم ونبني لك موقعًا تعريفيًا لشركتك أو متجرًا إلكترونيًا متكاملًا مرتبطًا بالدفع والشحن، ويُفتح بسرعة على الجوال.",
      en: "Fast corporate websites and complete online stores integrated with payments and shipping.",
    },
    deliverables: [
      { ar: "مواقع الشركات التعريفية", en: "Corporate Websites" },
      { ar: "المتاجر الإلكترونية الكاملة", en: "Full E-Commerce Stores" },
      { ar: "ربط الدفع الإلكتروني والشحن", en: "Payments & Shipping Sync" },
    ],
  },
  {
    number: "02",
    serviceId: "clinic",
    title: { ar: "حجز العيادات وقوائم المطاعم الرقمية", en: "Clinic Booking & QR Menus" },
    description: {
      ar: "حلول عملية للعيادات والمطاعم والصالونات: تنظيم مواعيد العملاء بسهولة، وقائمة طعام رقمية تُفتح فورًا برمز QR.",
      en: "Practical systems for clinics, salons, and restaurants — smooth booking and instant QR menus.",
    },
    deliverables: [
      { ar: "نظام حجز المواعيد للعيادات والصالونات", en: "Appointment Booking System" },
      { ar: "قائمة المطاعم الرقمية برمز QR", en: "Restaurant QR Menu" },
      { ar: "تنبيهات وتأكيدات للعميل", en: "Automated Client Confirmations" },
    ],
  },
  {
    number: "03",
    serviceId: "custom",
    title: { ar: "الأنظمة الخاصة ولوحات التحكم", en: "Custom Systems & Dashboards" },
    description: {
      ar: "نبني لك أنظمة إدارة عملاء ولوحات متابعة على مقاس عملك، تجمع بياناتك اليومية في شاشة واحدة واضحة.",
      en: "Tailored internal tools, client CRMs, and live dashboards built around your team's workflow.",
    },
    deliverables: [
      { ar: "لوحة إدارة العملاء والمبيعات", en: "Unified Client CRM" },
      { ar: "لوحات متابعة ورسوم بيانية واضحة", en: "Analytics Dashboards" },
      { ar: "ربط الخدمات والأنظمة الخارجية", en: "Custom Integrations & APIs" },
    ],
  },
  {
    number: "04",
    serviceId: "branding",
    title: { ar: "الهوية البصرية والصيانة والدعم", en: "Brand Identity & Ongoing Care" },
    description: {
      ar: "نصمم لك الشعار والألوان والخطوط بشكل متناسق، ونواصل معك بالنسخ الاحتياطي والتحديثات والدعم بعد الإطلاق.",
      en: "Logo, colors, typography, and guidelines — backed by backups, updates, and ongoing support.",
    },
    deliverables: [
      { ar: "الشعار ودليل الهوية البصرية", en: "Logo & Brand Guidelines" },
      { ar: "واجهة عربية وإنجليزية بالوضعين الفاتح والداكن", en: "Bilingual Light & Dark UI" },
      { ar: "متابعة وصيانة ونسخ احتياطي", en: "Maintenance & Backups" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: { ar: "نستمع إلى فكرتك", en: "We hear your idea" },
    bullets: [
      { ar: "نفهم عملك وما تحتاجه بالضبط", en: "We learn what your business needs" },
      { ar: "نرسل إليك خطة وسعرًا مكتوبين قبل البدء", en: "Written plan and price before starting" },
    ],
    glowColor: "rgba(34, 197, 94, 0.16)",
  },
  {
    number: "02",
    title: { ar: "نصمم شكل الموقع", en: "We design the look" },
    bullets: [
      { ar: "واجهة بسيطة ومنظمة تناسب عملاءك", en: "A clear layout built for your customers" },
      { ar: "تراجعها معنا وتعدّل ما تشاء بسهولة", en: "Review together and tweak anything" },
    ],
    glowColor: "rgba(59, 130, 246, 0.15)",
  },
  {
    number: "03",
    title: { ar: "نبني الموقع كاملًا", en: "We build the site" },
    bullets: [
      { ar: "سريع ومنظم على الجوال وسطح المكتب", en: "Fast on both phone and desktop" },
      { ar: "صفحات جاهزة بالعربية والإنجليزية", en: "Pages ready in Arabic and English" },
    ],
    glowColor: "rgba(16, 185, 129, 0.16)",
    accentTitle: true,
  },
  {
    number: "04",
    title: { ar: "نربط الدفع والتواصل", en: "We connect tools" },
    bullets: [
      { ar: "البريد والنماذج جاهزة لتصل الطلبات إليك مباشرة", en: "Email and forms send leads straight to you" },
      { ar: "الدفع والشحن أو الحجز بحسب طبيعة عملك", en: "Payments, shipping, or booking if you need them" },
    ],
    glowColor: "rgba(168, 85, 247, 0.14)",
  },
  {
    number: "05",
    title: { ar: "نختبر كل شيء جيدًا", en: "We test everything" },
    bullets: [
      { ar: "نختبر كل زر ورابط على أكثر من جهاز", en: "Check every button and link across devices" },
      { ar: "نتأكد من سرعته وسهولة استخدامه للعميل", en: "Make sure it loads fast and feels easy" },
    ],
    glowColor: "rgba(245, 158, 11, 0.14)",
  },
  {
    number: "06",
    title: { ar: "نطلق الموقع ونتابع معك", en: "We launch and stay around" },
    bullets: [
      { ar: "ننشره على نطاقك ونسلّمك كل شيء", en: "Go live on your domain and hand over access" },
      { ar: "نبقى متاحين لأي تحديث أو مساعدة بعد الإطلاق", en: "Available for updates whenever you need us" },
    ],
    glowColor: "rgba(74, 222, 128, 0.18)",
    accentTitle: true,
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    number: "01",
    title: { ar: "تواصل مباشر دون وسطاء", en: "Direct chat with the team" },
    description: {
      ar: "تحدّث إلى الأشخاص أنفسهم الذين يبنون موقعك عبر البريد أو نموذج الطلب، من أول رسالة حتى الإطلاق.",
      en: "Speak directly with the people building your site via email or the request form from day one to launch.",
    },
  },
  {
    number: "02",
    title: { ar: "سعر ومدة واضحان من البداية", en: "Clear price and timeline" },
    description: {
      ar: "تعرف التكلفة وموعد التسليم قبل أن نبدأ، دون رسوم مفاجئة أو وعود مبالغ فيها.",
      en: "You know the cost and delivery window before we start, with no surprise fees.",
    },
  },
  {
    number: "03",
    title: { ar: "الموقع ملكك وسهل التوسع فيه", en: "You own it and can grow it" },
    description: {
      ar: "بعد التسليم، يُسجَّل الموقع والنطاق باسمك، ويمكنك إضافة صفحات أو ميزات متى احتجت.",
      en: "The site and domain belong to you after handover, ready for new pages or features later.",
    },
  },
];
