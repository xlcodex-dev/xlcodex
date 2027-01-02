import type { Locale } from "./i18n";

export interface TranslationDict {
  meta: {
    title: string;
  };
  nav: {
    studioSubtitle: string;
    mainMenu: string;
    home: string;
    startProject: string;
    menu: string;
    langSwitch: string;
  };
  fab: {
    needHelp: string;
  };
  hero: {
    badgeSubtitle: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    partnersLabel: string;
  };
  work: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    before: string;
    after: string;
    dragHint: string;
    viewCaseStudy: string;
    livePreview: string;
    backToWorks: string;
    startProject: string;
    client: string;
    category: string;
    year: string;
    scrollStory: string;
  };
  needs: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    requestService: string;
  };
  services: {
    kicker: string;
    titlePrefix: string;
    titleMark: string;
    titleSuffix: string;
    subtitle: string;
    details: string;
  };
  process: {
    kicker: string;
    titleLine1: string;
    titleLine2Start: string;
    titleLine2Accent: string;
    subtitle: string;
    building: string;
  };
  about: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    stat1Label: string;
    stat2Label: string;
    approachCta: string;
    contactCta: string;
    studioLabel: string;
  };
  tech: {
    title: string;
  };
  faq: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    items: { q: string; a: string }[];
  };
  cta: {
    titleStart: string;
    titleMark: string;
    subtitle: string;
    whatsapp: string;
    form: string;
  };
  footer: {
    studioSubtitle: string;
    description: string;
    studioHeading: string;
    servicesHeading: string;
    contactHeading: string;
    requestQuote: string;
    copyright: string;
    backToTop: string;
  };
  quote: {
    title: string;
    subtitle: string;
    submittedLabel: string;
    stepOf: (step: number, total: number) => string;
    successTitle: string;
    successDesc: string;
    backToHome: string;
    projectStage: string;
    stageNew: string;
    stageRedesign: string;
    offeringLabel: string;
    offeringPlaceholder: string;
    brandLabel: string;
    brandPlaceholder: string;
    serviceLabel: string;
    services: { id: string; label: string }[];
    timelineLabel: string;
    timelines: { id: string; label: string }[];
    interfaceLabel: string;
    bilingualOption: string;
    dualThemeOption: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    back: string;
    next: string;
    submit: string;
    submitting: string;
    submitError: string;
  };
  booking: {
    badge: string;
    title: string;
    subtitle: string;
    durationLabel: (minutes: number) => string;
    timezoneLabel: string;
    stepDate: string;
    stepTime: string;
    stepDetails: string;
    loadingDates: string;
    loadingSlots: string;
    noDates: string;
    noSlots: string;
    notConfiguredTitle: string;
    notConfiguredDesc: string;
    errorLoad: string;
    retry: string;
    selectDatePrompt: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    submitting: string;
    submitError: string;
    successTitle: string;
    successDesc: string;
    selectedSummary: string;
    bookAnother: string;
    backToHome: string;
    quoteCta: string;
    quotePromptTitle: string;
    quotePromptDesc: string;
    quotePromptYes: string;
    quotePromptNo: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  ar: {
    meta: {
      title: "xlcodex — استوديو تصميم وتطوير المواقع والأنظمة الرقمية",
    },
    nav: {
      studioSubtitle: "استوديو مواقع وأنظمة",
      mainMenu: "القائمة الرئيسية",
      home: "الرئيسية",
      startProject: "ابدأ مشروعك",
      menu: "القائمة",
      langSwitch: "EN",
    },
    fab: {
      needHelp: "تحتاج إلى مساعدة؟",
    },
    hero: {
      badgeSubtitle: "استوديو، تسليم خلال 2-3 أسابيع",
      titleStart: "نصمّم موقعك على مقاس ",
      titleAccent: "عملك.",
      description:
        "نصمّم ونبرمج مواقع سريعة ومتاجر إلكترونية وأنظمة مخصصة على مقاس عملك، بكود نظيف ينمو معك.",
      primaryCta: "ابدأ مشروعك الآن",
      secondaryCta: "اطّلع على أعمالنا",
      note: "كل شيء واضح قبل البدء، ويُسلَّم إليك الكود والموقع كاملين.",
      partnersLabel: "شركاء نعتزّ بهم",
    },
    work: {
      kicker: "نتائج حقيقية",
      titleStart: "قبل المشروع ",
      titleAccent: "وبعده",
      subtitle: "اختر المشروع، ثم اسحب المؤشر لترى الفرق بنفسك.",
      before: "قبل",
      after: "بعد",
      dragHint: "اسحب للمقارنة بين قبل وبعد",
      viewCaseStudy: "تفاصيل المشروع",
      livePreview: "معاينة حية",
      backToWorks: "العودة إلى الأعمال",
      startProject: "هل نبني مشروعك؟",
      client: "العميل",
      category: "التصنيف",
      year: "سنة الإنجاز",
      scrollStory: "اسحب للأسفل لمتابعة القصة",
    },
    needs: {
      kicker: "ابدأ من احتياجك",
      titleStart: "ماذا يحتاج ",
      titleAccent: "مشروعك؟",
      subtitle: "اختر ما يناسبك وستعرف ما سنسلّمه لك.",
      requestService: "اطلب هذه الخدمة",
    },
    services: {
      kicker: "خدماتنا",
      titlePrefix: "",
      titleMark: "خدمة",
      titleSuffix: " واضحة لكل احتياج",
      subtitle: "لكل احتياج نطاق واضح: تعرف ما ستحصل عليه قبل أن نبدأ.",
      details: "التفاصيل",
    },
    process: {
      kicker: "طريقة العمل",
      titleLine1: "من فكرتك الأولى",
      titleLine2Start: "إلى ",
      titleLine2Accent: "موقع يعمل",
      subtitle: "منهجية من 6 مراحل تضمن لك الوضوح الكامل قبل الإطلاق.",
      building: "جارٍ البناء",
    },
    about: {
      kicker: "من سيعمل على مشروعك؟",
      titleStart: "نحن، ",
      titleAccent: "بأنفسنا.",
      subtitle:
        "نبني كل مشروع بكود مخصص بدل القوالب الجاهزة، لذلك نعرف كل سطر فيه ونستطيع تطويره في أي وقت.",
      stat1Label: "مشروعًا حقيقيًا منشورًا",
      stat2Label: "مؤشر سرعة على الجوال",
      approachCta: "تعرّف على منهجنا",
      contactCta: "تواصل معنا",
      studioLabel: "استوديو مواقع وأنظمة",
    },
    tech: {
      title: "تقنيات نعمل بها يوميًا",
    },
    faq: {
      kicker: "أسئلة شائعة",
      titleStart: "لديك ",
      titleAccent: "سؤال؟",
      items: [
        {
          q: "كم تكلفة المشروع؟",
          a: "تختلف حسب النطاق. بعد فهم احتياجك نرسل عرض سعر واضح ومكتوب قبل أن نبدأ، دون رسوم مخفية.",
        },
        {
          q: "كم يستغرق التنفيذ؟",
          a: "معظم المواقع والمتاجر تُطلق خلال أسبوعين إلى ثلاثة أسابيع، والأنظمة المخصصة قرابة أربعة أسابيع.",
        },
        {
          q: "ما الذي تحتاجه مني لأبدأ؟",
          a: "وصف بسيط لنشاطك وأهدافك، وأي شعار أو محتوى متوفر. الباقي نتولاه نحن.",
        },
        {
          q: "هل يدعم الموقع العربية والإنجليزية؟",
          a: "نعم، نبني كل مشروع بتخطيط عربي أصيل RTL وإنجليزي LTR مع وضعين فاتح وداكن عند الحاجة.",
        },
        {
          q: "هل تسلّمون الكود المصدري؟",
          a: "نعم، تسليم كامل للكود المصدري والنطاق، وهما ملك لك بالكامل.",
        },
        {
          q: "هل تتابعون الموقع بعد الإطلاق؟",
          a: "نعم، نوفر نسخًا احتياطيًا ومراقبة وتحديثات أمنية ودعمًا فنيًا مستمرًا.",
        },
        {
          q: "هل تعملون على أنظمة مخصصة؟",
          a: "نعم، مثل أنظمة CRM ولوحات التحكم وربط الـ API حسب طريقة عمل شركتك.",
        },
      ],
    },
    cta: {
      titleStart: "لنبنِ موقعك ",
      titleMark: "سريعًا وجاهزًا.",
      subtitle:
        "صف لنا فكرتك بكلماتك، دون مصطلحات تقنية، وسنخبرك بالخطوة التالية بوضوح.",
      whatsapp: "راسلنا عبر واتساب",
      form: "أرسل طلبك عبر النموذج",
    },
    footer: {
      studioSubtitle: "استوديو مواقع وأنظمة",
      description:
        "نصمم ونبني مواقع سريعة ومتاجر وأنظمة على مقاس عملك بكود نظيف، ونشرح لك كل خطوة بوضوح.",
      studioHeading: "الاستوديو",
      servicesHeading: "خدماتنا",
      contactHeading: "تواصل",
      requestQuote: "اطلب عرض سعر",
      copyright: "نبني مواقع أسرع ونُبقيها مستقرة دائمًا.",
      backToTop: "العودة إلى الأعلى ↑",
    },
    quote: {
      title: "ابدأ مشروعك",
      subtitle: "أربع خطوات سريعة نفهم فيها احتياجك ونرسل إليك خطة واضحة.",
      submittedLabel: "تم الإرسال",
      stepOf: (step, total) => `الخطوة ${step} من ${total}`,
      successTitle: "وصلتنا تفاصيل مشروعك",
      successDesc:
        "شكرًا لتواصلك معنا. سنراجع طلبك ونردّ عليك بخطة العمل والتكلفة التقديرية خلال 24 ساعة.",
      backToHome: "العودة إلى الرئيسية",
      projectStage: "حالة المشروع",
      stageNew: "مشروع جديد",
      stageRedesign: "تطوير موقع أو نظام موجود",
      offeringLabel: "ماذا تقدّم ولمن؟",
      offeringPlaceholder: "مثال: عيادة أسنان، متجر قهوة، شركة شحن...",
      brandLabel: "اسم العلامة (اختياري)",
      brandPlaceholder: "اسم شركتك أو مشروعك",
      serviceLabel: "ما الخدمة الأساسية التي تحتاجها؟",
      services: [
        { id: "corporate", label: "موقع شركة تعريفي" },
        { id: "ecommerce", label: "متجر إلكتروني متكامل" },
        { id: "clinic", label: "نظام حجز للعيادات أو الصالونات أو قائمة طعام رقمية" },
        { id: "custom", label: "نظام خاص أو لوحة تحكم" },
        { id: "branding", label: "هوية بصرية وموقع إطلاق" },
      ],
      timelineLabel: "متى تريد الإطلاق؟",
      timelines: [
        { id: "2w", label: "أسبوعان" },
        { id: "2-3w", label: "3 أسابيع" },
        { id: "1m+", label: "شهر وأكثر" },
      ],
      interfaceLabel: "تفضيلات الواجهة",
      bilingualOption: "عربي وإنجليزي متناسقين من البداية",
      dualThemeOption: "دعم الوضعين الفاتح والداكن",
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "اكتب اسمك",
      contactLabel: "البريد الإلكتروني أو رقم الجوال للتواصل",
      contactPlaceholder: "name@company.com",
      back: "السابق",
      next: "التالي",
      submit: "أرسل الطلب",
      submitting: "جاري الإرسال...",
      submitError: "حدثت مشكلة أثناء إرسال الطلب. حاول مرة أخرى أو تواصل معنا مباشرة.",
    },
    booking: {
      badge: "مكالمة استشارية مجانية",
      title: "احجز موعدك",
      subtitle: "اختر اليوم والوقت المناسبين لك، وسنؤكد الموعد على بريدك الإلكتروني فورًا.",
      durationLabel: (minutes) => `${minutes} دقيقة`,
      timezoneLabel: "التوقيت",
      stepDate: "1. اختر اليوم",
      stepTime: "2. اختر الوقت",
      stepDetails: "3. بياناتك",
      loadingDates: "جاري تحميل الأيام المتاحة...",
      loadingSlots: "جاري تحميل الأوقات المتاحة...",
      noDates: "لا توجد أيام متاحة حاليًا. حاول لاحقًا أو تواصل معنا مباشرة.",
      noSlots: "كل مواعيد اليوم محجوزة. جرّب يومًا آخر.",
      notConfiguredTitle: "الحجز المباشر قيد التفعيل",
      notConfiguredDesc:
        "اربط بيانات Google Calendar في متغيرات البيئة لتفعيل عرض المواعيد الشاغرة والحجز المباشر.",
      errorLoad: "حدثت مشكلة أثناء تحميل المواعيد.",
      retry: "إعادة المحاولة",
      selectDatePrompt: "اختر يومًا أولًا لعرض الأوقات المتاحة.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اكتب اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "name@company.com",
      phoneLabel: "رقم الجوال / واتساب (اختياري)",
      phonePlaceholder: "+20 10 0000 0000",
      notesLabel: "نبذة عن مشروعك (اختياري)",
      notesPlaceholder: "أخبرنا باختصار عمّا تودّ أن نتحدث...",
      submit: "تأكيد الحجز",
      submitting: "جاري تأكيد الحجز...",
      submitError: "تعذّر تأكيد الحجز حاليًا. حاول مرة أخرى أو اختر وقتًا آخر.",
      successTitle: "تم تأكيد موعدك",
      successDesc:
        "أرسلنا إليك بريد تأكيد بالتفاصيل، ومعه ملف تقويم (.ics) لإضافة الموعد بضغطة واحدة.",
      selectedSummary: "الموعد المختار",
      bookAnother: "احجز موعدًا آخر",
      backToHome: "العودة إلى الرئيسية",
      quoteCta: "أو احجز موعد مكالمة",
      quotePromptTitle: "هل تودّ حجز موعد مكالمة الآن؟",
      quotePromptDesc:
        "يمكننا مناقشة تفاصيل مشروعك في مكالمة سريعة، ونجهّز لك الخطة والتكلفة بشكل أوضح.",
      quotePromptYes: "نعم، احجز موعدًا",
      quotePromptNo: "لا، العودة إلى الرئيسية",
    },
  },
  en: {
    meta: {
      title: "xlcodex — Web Design & Development Studio",
    },
    nav: {
      studioSubtitle: "Web & Systems Studio",
      mainMenu: "Main menu",
      home: "Home",
      startProject: "Start a project",
      menu: "Menu",
      langSwitch: "عربي",
    },
    fab: {
      needHelp: "Need help?",
    },
    hero: {
      badgeSubtitle: "Studio, shipped in 2-3 weeks",
      titleStart: "We design your site around ",
      titleAccent: "your business.",
      description:
        "We design and engineer fast websites, online stores and custom systems with clean code built to scale, never generic templates.",
      primaryCta: "Start your project",
      secondaryCta: "See our work",
      note: "Everything explained upfront, with full code handoff.",
      partnersLabel: "Partner Leaders",
    },
    work: {
      kicker: "Real results",
      titleStart: "Before and ",
      titleAccent: "after",
      subtitle: "Pick a project, then drag the handle to see the difference yourself.",
      before: "Before",
      after: "After",
      dragHint: "Drag to compare before and after",
      viewCaseStudy: "View case study",
      livePreview: "Live preview",
      backToWorks: "Back to Works",
      startProject: "Start a Project?",
      client: "Client",
      category: "Category",
      year: "Year",
      scrollStory: "Scroll down to read the story",
    },
    needs: {
      kicker: "Start from your need",
      titleStart: "What does your ",
      titleAccent: "project need?",
      subtitle: "Choose what fits and see what we deliver.",
      requestService: "Request this service",
    },
    services: {
      kicker: "Services",
      titlePrefix: "A clear ",
      titleMark: "service",
      titleSuffix: " for every need",
      subtitle: "Every need has a clear scope: you know what you get before we start.",
      details: "Details",
    },
    process: {
      kicker: "How we work",
      titleLine1: "From your first message",
      titleLine2Start: "to a ",
      titleLine2Accent: "live site",
      subtitle: "A 6-stage workflow that gives you full clarity before launch.",
      building: "Building",
    },
    about: {
      kicker: "Who builds your project?",
      titleStart: "Us, ",
      titleAccent: "personally.",
      subtitle:
        "We build every project with custom code instead of templates, so we know every line and can evolve it anytime.",
      stat1Label: "live deployed projects",
      stat2Label: "mobile speed score",
      approachCta: "Our approach",
      contactCta: "Contact us",
      studioLabel: "Web & Systems Studio",
    },
    tech: {
      title: "Tools we use every day",
    },
    faq: {
      kicker: "FAQ",
      titleStart: "Got a ",
      titleAccent: "question?",
      items: [
        {
          q: "How much does a project cost?",
          a: "It depends on scope. After understanding your needs we send a clear written quote before we start, with no hidden fees.",
        },
        {
          q: "How long does it take?",
          a: "Most sites and stores launch in two to three weeks; custom systems take about four.",
        },
        {
          q: "What do you need from me to start?",
          a: "A simple description of your business and goals, plus any logo or content you have. We handle the rest.",
        },
        {
          q: "Is the site bilingual?",
          a: "Yes. Every project ships with native Arabic RTL and English LTR layouts.",
        },
        {
          q: "Do you hand over the source code?",
          a: "Yes, full source code and domain handoff. It is entirely yours.",
        },
        {
          q: "Do you support the site after launch?",
          a: "Yes: backups, monitoring, security updates and ongoing technical support.",
        },
        {
          q: "Do you build custom systems?",
          a: "Yes, such as CRMs, dashboards and API integrations shaped around your workflow.",
        },
      ],
    },
    cta: {
      titleStart: "Let's build your site ",
      titleMark: "fast and ready.",
      subtitle:
        "Describe your idea in your own words, no jargon, and we will tell you the next step clearly.",
      whatsapp: "Message us on WhatsApp",
      form: "Send your request via the form",
    },
    footer: {
      studioSubtitle: "Web & Systems Studio",
      description:
        "We design and engineer fast websites, stores and custom systems with clean code, and explain every step clearly.",
      studioHeading: "Studio",
      servicesHeading: "Services",
      contactHeading: "Contact",
      requestQuote: "Request a quote",
      copyright: "We build faster sites and keep them stable.",
      backToTop: "Back to top ↑",
    },
    quote: {
      title: "Start Your Project",
      subtitle: "Four short steps to understand your project and send a clear roadmap.",
      submittedLabel: "Submitted",
      stepOf: (step, total) => `Step ${step} of ${total}`,
      successTitle: "We Received Your Project Brief",
      successDesc:
        "Thank you for reaching out to xlcodex. Our team will review your brief and send a clear roadmap within 24 hours.",
      backToHome: "Back to Home",
      projectStage: "Project Stage",
      stageNew: "New Project",
      stageRedesign: "Upgrade Existing",
      offeringLabel: "What do you offer, and to whom?",
      offeringPlaceholder: "e.g. Dental clinic, coffee store, B2B agency...",
      brandLabel: "Brand Name (Optional)",
      brandPlaceholder: "Your company or project name",
      serviceLabel: "What primary service do you need?",
      services: [
        { id: "corporate", label: "Corporate Website" },
        { id: "ecommerce", label: "E-Commerce Store" },
        { id: "clinic", label: "Clinic Booking / QR Menu" },
        { id: "custom", label: "Custom System / CRM" },
        { id: "branding", label: "Brand Identity + Website" },
      ],
      timelineLabel: "Target Launch Timeline",
      timelines: [
        { id: "2w", label: "2 Weeks" },
        { id: "2-3w", label: "3 Weeks" },
        { id: "1m+", label: "1 Month+" },
      ],
      interfaceLabel: "Interface Preferences",
      bilingualOption: "Bilingual Arabic & English (RTL/LTR)",
      dualThemeOption: "Light & Dark Mode Support",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Your name",
      contactLabel: "Email or WhatsApp",
      contactPlaceholder: "name@company.com",
      back: "Back",
      next: "Next",
      submit: "Submit Request",
      submitting: "Sending...",
      submitError: "Something went wrong while sending your request. Please try again.",
    },
    booking: {
      badge: "Free Consultation",
      title: "Book a Call",
      subtitle: "Pick a day and time that works for you and get an instant confirmation email.",
      durationLabel: (minutes) => `${minutes} min`,
      timezoneLabel: "Time zone",
      stepDate: "1. Choose a day",
      stepTime: "2. Choose a time",
      stepDetails: "3. Your details",
      loadingDates: "Loading available days...",
      loadingSlots: "Loading available times...",
      noDates: "No days are available right now. Please check back later.",
      noSlots: "No times left on this day. Please pick another day.",
      notConfiguredTitle: "Online booking is almost ready",
      notConfiguredDesc:
        "Connect your Google Calendar credentials in the environment variables to enable live slot availability and booking.",
      errorLoad: "Could not load available slots.",
      retry: "Try again",
      selectDatePrompt: "Select a day first to view available times.",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Email address",
      emailPlaceholder: "name@company.com",
      phoneLabel: "Phone / WhatsApp (optional)",
      phonePlaceholder: "+20 10 0000 0000",
      notesLabel: "Project notes (optional)",
      notesPlaceholder: "Tell us briefly what you'd like to discuss...",
      submit: "Confirm booking",
      submitting: "Confirming...",
      submitError: "Could not confirm your booking. Please try again or choose another slot.",
      successTitle: "Your call is confirmed",
      successDesc:
        "We sent a confirmation email with the details and a calendar invite (.ics) you can add in one click.",
      selectedSummary: "Selected time",
      bookAnother: "Book another call",
      backToHome: "Back to Home",
      quoteCta: "Or book a call",
      quotePromptTitle: "Would you like to book a call now?",
      quotePromptDesc:
        "We can walk through your project in a quick call and clarify the roadmap and estimate.",
      quotePromptYes: "Yes, book a call",
      quotePromptNo: "No, back to home",
    },
  },
};
