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
  headline: BilingualText;
  story: BilingualText;
  tags: BilingualText[];
  coverImage: string;
  galleryImages: string[];
  featuredRow: 1 | 2;
  wide?: boolean;
  liveUrl?: string;
  metrics: { label: BilingualText; value: string }[];
}

export interface ServiceRowItem {
  number: string;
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
  { id: "why", ar: "مين حنّا؟", en: "Who We Are", href: "/#why-xlcodex" },
  { id: "projects", ar: "أعمالنا", en: "Our Work", href: "/#projects" },
  { id: "services", ar: "خدماتنا", en: "Services", href: "/#services" },
  { id: "process", ar: "كيف نعمل؟", en: "Process", href: "/#process" },
];

export const CLIENT_MARKS = [
  { name: "ALMADAR MED", tag: "Clinics" },
  { name: "ROAST CRAFT", tag: "Commerce" },
  { name: "NUKHBA GROUP", tag: "Corporate" },
  { name: "SAJ KITCHEN", tag: "QR Menu" },
  { name: "RAWAD CRM", tag: "SaaS" },
  { name: "AWJ REALTY", tag: "Identity" },
  { name: "MASAR LOGISTICS", tag: "Dashboard" },
  { name: "QIMMA LABS", tag: "Next.js" },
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
    title: { ar: "عيادة BrightSmile للأسنان", en: "BrightSmile Dental Clinic" },
    category: { ar: "موقع عيادة وحجز", en: "Dental Clinic" },
    client: { ar: "عيادة BrightSmile", en: "BrightSmile Dental Clinic" },
    year: "2026",
    headline: { ar: "حجز مواعيد أونلاين وتجربة عيادة واضحة", en: "Online Booking for Modern Dental Care" },
    story: {
      ar: "موقع متكامل لعيادة أسنان يعرض خدمات الزراعة، التقويم، التبييض، الفينير، علاج العصب وطب أسنان الأطفال مع نظام حجز مواعيد مباشر.",
      en: "A full dental clinic website showcasing implants, orthodontics, whitening, veneers, root canal, and pediatric dentistry with online appointment booking.",
    },
    tags: [
      { ar: "عيادات أسنان", en: "Dental Clinic" },
      { ar: "حجز مواعيد", en: "Online Booking" },
    ],
    coverImage: "/images/projects/brightsmile-1.png",
    galleryImages: ["/images/projects/brightsmile-1.png", "/images/projects/brightsmile-2.png"],
    featuredRow: 1,
    wide: true,
    liveUrl: "https://bgp0.github.io/dental-clinic-website/",
    metrics: [
      { label: { ar: "معاينة حية", en: "Live Demo" }, value: "Online" },
      { label: { ar: "حجز إلكتروني", en: "Booking Flow" }, value: "Yes" },
    ],
  },
  {
    slug: "swiftbox-logistics",
    title: { ar: "SwiftBox للشحن واللوجستيات", en: "SwiftBox Logistics" },
    category: { ar: "موقع شركة شحن", en: "Logistics" },
    client: { ar: "SwiftBox Logistics", en: "SwiftBox Logistics" },
    year: "2026",
    headline: { ar: "تتبع الشحنات والأسعار في واجهة سريعة", en: "Fast Delivery With Live Parcel Tracking" },
    story: {
      ar: "موقع لشركة توصيل ولوجستيات يتضمن تتبع الشحنات، استعراض الخدمات وجداول الأسعار بتصميم واضح وسريع الاستجابة.",
      en: "A fast, reliable delivery company website featuring parcel tracking, service tiers, and clear pricing tables.",
    },
    tags: [
      { ar: "شحن وتوصيل", en: "Delivery" },
      { ar: "تتبع شحنات", en: "Parcel Tracking" },
    ],
    coverImage: "/images/projects/swiftbox-1.png",
    galleryImages: ["/images/projects/swiftbox-1.png", "/images/projects/swiftbox-2.png"],
    featuredRow: 1,
    liveUrl: "https://bgp0.github.io/delivery-company-website/",
    metrics: [
      { label: { ar: "تتبع الشحنات", en: "Tracking" }, value: "Live" },
      { label: { ar: "جداول الأسعار", en: "Pricing" }, value: "Included" },
    ],
  },
  {
    slug: "weathernow-dashboard",
    title: { ar: "لوحة WeatherNow للطقس", en: "WeatherNow Dashboard" },
    category: { ar: "لوحة تحكم حية", en: "Live Dashboard" },
    client: { ar: "WeatherNow", en: "WeatherNow" },
    year: "2026",
    headline: { ar: "حالة الطقس مباشرة وتوقعات 7 أيام", en: "Live Weather, 24h Chart & 7-Day Forecast" },
    story: {
      ar: "لوحة تحكم تفاعلية للطقس تتيح البحث عن أي مدينة لعرض الحالة الحالية، رسم بياني لدرجات الحرارة خلال 24 ساعة وتوقعات 7 أيام عبر Open-Meteo API.",
      en: "An interactive weather dashboard letting you search any city for current conditions, a 24-hour temperature chart, and a 7-day forecast powered by the Open-Meteo API.",
    },
    tags: [
      { ar: "لوحة تحكم", en: "Dashboard" },
      { ar: "Open-Meteo API", en: "Open-Meteo API" },
    ],
    coverImage: "/images/projects/weathernow-1.png",
    galleryImages: ["/images/projects/weathernow-1.png", "/images/projects/weathernow-2.png"],
    featuredRow: 2,
    liveUrl: "https://bgp0.github.io/weathernow-dashboard/",
    metrics: [
      { label: { ar: "رسم حراري", en: "Hourly Chart" }, value: "24h" },
      { label: { ar: "التوقعات", en: "Forecast" }, value: "7 Days" },
    ],
  },
  {
    slug: "lumiere-salon",
    title: { ar: "صالون Lumière ونظام الحجز", en: "Lumière Salon & Admin" },
    category: { ar: "نظام حجز وإدارة", en: "Booking & Admin" },
    client: { ar: "Lumière Salon", en: "Lumière Salon" },
    year: "2026",
    headline: { ar: "كتالوج خدمات وحجز مواعيد مع لوحة إدارة", en: "Salon Booking With Full Admin Panel" },
    story: {
      ar: "موقع ونظام حجز لصالون تجميل يشمل كتالوج الخدمات، ملفات المختصات، حجز المواعيد ولوحة تحكم إدارية كاملة مبنية بـ HTML و CSS و JavaScript.",
      en: "A beauty salon site and booking system with a services catalogue, stylist profiles, appointment booking, and an admin panel built with HTML, CSS, and vanilla JavaScript.",
    },
    tags: [
      { ar: "حجز صالون", en: "Salon Booking" },
      { ar: "لوحة إدارة", en: "Admin Panel" },
    ],
    coverImage: "/images/projects/lumiere-1.png",
    galleryImages: ["/images/projects/lumiere-1.png", "/images/projects/lumiere-2.png"],
    featuredRow: 2,
    liveUrl: "https://bgp0.github.io/salon-booking-admin/",
    metrics: [
      { label: { ar: "لوحة الإدارة", en: "Admin Panel" }, value: "Included" },
      { label: { ar: "ملفات المختصات", en: "Stylists" }, value: "Yes" },
    ],
  },
];

export const SERVICE_ROWS: ServiceRowItem[] = [
  {
    number: "01",
    title: { ar: "المواقع والمتاجر الإلكترونية", en: "Websites & E-Commerce" },
    description: {
      ar: "نصمم ونطوّر مواقع الشركات التعريفية والمتاجر الإلكترونية الكاملة مع ربط بوابات الدفع وشركات الشحن بسرعة وأمان.",
      en: "High-speed corporate websites and complete online stores integrated with payment gateways and shipping carriers.",
    },
    deliverables: [
      { ar: "مواقع الشركات التعريفية", en: "Corporate Websites" },
      { ar: "المتاجر الإلكترونية المتكاملة", en: "Full E-Commerce Stores" },
      { ar: "ربط الدفع الإلكتروني والشحن", en: "Payments & Shipping Sync" },
    ],
  },
  {
    number: "02",
    title: { ar: "حجز العيادات ومنيو المطاعم", en: "Clinics Booking & QR Menus" },
    description: {
      ar: "حلول عملية للقطاعات الخدمية: تنظيم مواعيد المرضى والأطباء، وقوائم الطعام الرقمية السريعة عبر رمز QR.",
      en: "Practical digital systems for clinics and hospitality—appointment scheduling and instant QR menus.",
    },
    deliverables: [
      { ar: "نظام حجز مواعيد العيادات", en: "Clinic Appointment System" },
      { ar: "منيو المطاعم الرقمي QR", en: "Restaurant QR Menu" },
      { ar: "تنبيهات وتأكيدات تلقائية", en: "Automated Reminders" },
    ],
  },
  {
    number: "03",
    title: { ar: "الأنظمة المخصصة ولوحات التحكم", en: "Custom Systems & Dashboards" },
    description: {
      ar: "نبرمج أنظمة إدارة العملاء CRM ولوحات التحكم التشغيلية المصممة خصيصاً حسب طريقة عمل شركتك واحتياجات فريقك.",
      en: "Tailored internal tools, client CRM pipelines, and executive dashboards engineered around your workflow.",
    },
    deliverables: [
      { ar: "لوحة إدارة العملاء CRM", en: "Unified Client CRM" },
      { ar: "لوحات تحكم ورسوم بيانات", en: "Analytics Dashboards" },
      { ar: "برمجة أنظمة وربط API", en: "Custom Software & APIs" },
    ],
  },
  {
    number: "04",
    title: { ar: "الهوية البصرية والصيانة والدعم", en: "Brand Identity & Ongoing Care" },
    description: {
      ar: "تصميم الشعار والألوان والخطوط ودليل الاستخدام، مع متابعة استقرار الموقع والنسخ الاحتياطي والتحديثات الأمنية بعد الإطلاق.",
      en: "Logos, color tokens, typography, and brand guidelines—backed by 24/7 uptime monitoring and backups.",
    },
    deliverables: [
      { ar: "الشعار ودليل الهوية البصرية", en: "Logo & Brand Guidelines" },
      { ar: "دعم اللغتين والوضعين الداكن والفاتح", en: "Bilingual & Dark/Light UI" },
      { ar: "الصيانة والدعم الفني 24/7", en: "24/7 Maintenance & Backups" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: { ar: "نسمع فكرتك", en: "We hear your idea" },
    bullets: [
      { ar: "نفهم شغلك ووش تحتاج بالضبط", en: "We learn what your business needs" },
      { ar: "نرسل لك خطة وسعر مكتوبين قبل البدء", en: "Written plan and price before starting" },
    ],
    glowColor: "rgba(34, 197, 94, 0.16)",
  },
  {
    number: "02",
    title: { ar: "نصمم شكل الموقع", en: "We design the look" },
    bullets: [
      { ar: "واجهة بسيطة ومرتبة تناسب عملاءك", en: "A clear layout built for your customers" },
      { ar: "تشوفها معنا وتعدل أي شي تبيه بسهولة", en: "Review together and tweak anything" },
    ],
    glowColor: "rgba(59, 130, 246, 0.15)",
  },
  {
    number: "03",
    title: { ar: "نبني الموقع كامل", en: "We build the site" },
    bullets: [
      { ar: "سريع ومرتب على الجوال والكمبيوتر", en: "Fast on both phone and desktop" },
      { ar: "صفحات جاهزة عربي وإنجليزي", en: "Pages ready in Arabic and English" },
    ],
    glowColor: "rgba(16, 185, 129, 0.16)",
    accentTitle: true,
  },
  {
    number: "04",
    title: { ar: "نشبك الدفع والتواصل", en: "We connect tools" },
    bullets: [
      { ar: "واتساب والنماذج جاهزة توصلك الطلبات", en: "WhatsApp and forms send leads straight to you" },
      { ar: "الدفع والشحن أو الحجز حسب شغلك", en: "Payments, shipping, or booking if you need them" },
    ],
    glowColor: "rgba(168, 85, 247, 0.14)",
  },
  {
    number: "05",
    title: { ar: "نجرب كل شي زين", en: "We test everything" },
    bullets: [
      { ar: "نجرب كل زر ورابط على أكثر من جهاز", en: "Check every button and link across devices" },
      { ar: "نتأكد إنه سريع وسهل على العميل", en: "Make sure it loads fast and feels easy" },
    ],
    glowColor: "rgba(245, 158, 11, 0.14)",
  },
  {
    number: "06",
    title: { ar: "نطلق الموقع ونتابع معك", en: "We launch and stay around" },
    bullets: [
      { ar: "ننشره على دومينك ونسلمك كل شي", en: "Go live on your domain and hand over access" },
      { ar: "موجودين لأي تحديث أو مساعدة بعدها", en: "Available for updates whenever you need us" },
    ],
    glowColor: "rgba(74, 222, 128, 0.18)",
    accentTitle: true,
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    number: "01",
    title: { ar: "تواصل مباشر بدون وسطاء", en: "Direct chat with the team" },
    description: {
      ar: "تكلم نفس الناس اللي يبنون موقعك على واتساب أو الإيميل، من أول رسالة لين الإطلاق.",
      en: "Message the same people building your site on WhatsApp or email from day one to launch.",
    },
  },
  {
    number: "02",
    title: { ar: "سعر ومدة واضحين من البداية", en: "Clear price and timeline" },
    description: {
      ar: "تعرف كم بيكلف ومتى يجهز قبل لا نبدأ، بدون رسوم فجأة ولا وعود زايدة.",
      en: "You know the cost and delivery window before we start, with no surprise fees.",
    },
  },
  {
    number: "03",
    title: { ar: "الموقع ملكك وسهل تكبره", en: "You own it and can grow it" },
    description: {
      ar: "بعد التسليم، الموقع والدومين باسمك أنت، وتقدر تضيف صفحات أو ميزات متى ما احتجت.",
      en: "The site and domain belong to you after handover, ready for new pages or features later.",
    },
  },
];
