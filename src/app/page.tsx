"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, Mail, Send, Sparkles, MonitorSmartphone, Layers, Palette } from "lucide-react";
import { PARTNER_LEADERS, PORTFOLIO_PROJECTS, PROCESS_STEPS, SERVICE_ROWS, WHY_ITEMS } from "@/data/xlcodex-data";
import { CONTACT_EMAIL, CONTACT_EMAIL_URL, WHATSAPP_URL } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Bi = { ar: string; en: string };

const FAQ: { q: Bi; a: Bi }[] = [
  { q: { ar: "كم تبلغ تكلفة المشروع؟", en: "How much does a project cost?" }, a: { ar: "تعتمد التكلفة على متطلباتك بدقة. بعد أن نستمع إلى فكرتك، نرسل إليك السعر مكتوبًا وواضحًا قبل البدء، دون أي رسوم مخفية.", en: "It depends on what you need. Once we hear your idea, we send a written price before starting, with no hidden fees." } },
  { q: { ar: "كم يستغرق التنفيذ؟", en: "How long does it take?" }, a: { ar: "تُسلَّم معظم المواقع والمتاجر خلال أسبوعين إلى ثلاثة أسابيع، وتستغرق الأنظمة المخصصة نحو أربعة أسابيع.", en: "Most websites and stores launch in two to three weeks. Custom systems take about four." } },
  { q: { ar: "ما الذي تحتاجونه مني للبدء؟", en: "What do you need from me to start?" }, a: { ar: "نبذة موجزة عن نشاطك وأهدافك، وشعارك وصورك إن وُجدت. وما عدا ذلك علينا.", en: "A quick summary of your business and goals, plus any logo or photos you already have. We handle the rest." } },
  { q: { ar: "هل يعمل الموقع بالعربية والإنجليزية؟", en: "Will my site be in Arabic and English?" }, a: { ar: "نعم، نبني الموقع بلغتين منذ البداية، بتنسيق سليم على الجوال وسطح المكتب.", en: "Yes. We build Arabic and English properly from day one, on both phone and desktop." } },
  { q: { ar: "هل يكون الموقع والكود ملكًا لي؟", en: "Do I own the website and code?" }, a: { ar: "بالتأكيد. بعد التسليم، تُسجَّل الملكية باسمك: النطاق والموقع والكود بالكامل.", en: "Yes. When we hand it over, the domain, website, and code belong to you." } },
  { q: { ar: "هل تتابعون الموقع بعد الإطلاق؟", en: "Do you help after launch?" }, a: { ar: "نعم، نتولى أي تحديث أو تعديل أو عطل، مع نسخ احتياطية ومتابعة مستمرة.", en: "Yes. We keep backups, monitor the site, and stay around for updates or fixes." } },
  { q: { ar: "هل تنفذون أنظمة مخصصة لطبيعة عملنا؟", en: "Can you build a custom system?" }, a: { ar: "نعم، مثل أنظمة إدارة العملاء ولوحات المتابعة وربط الخدمات التي تستخدمونها يوميًا.", en: "Yes, like CRMs, dashboards, and integrations with the tools your team already uses." } },
];

const TECH = [
  { name: "Next.js", logo: "/logos/tools/nextjs.svg" },
  { name: "React", logo: "/logos/tools/react.svg" },
  { name: "TypeScript", logo: "/logos/tools/typescript.svg" },
  { name: "Tailwind CSS", logo: "/logos/tools/tailwind.svg" },
  { name: "shadcn/ui", logo: "/logos/tools/shadcnui.svg" },
  { name: "Node.js", logo: "/logos/tools/nodejs.svg" },
  { name: "PostgreSQL", logo: "/logos/tools/postgresql.svg" },
  { name: "Vercel", logo: "/logos/tools/vercel.svg" },
  { name: "Cloudflare", logo: "/logos/tools/cloudflare.svg" },
  { name: "GSAP", logo: "/logos/tools/gsap.svg" },
  { name: "Stripe", logo: "/logos/tools/stripe.svg" },
  { name: "WhatsApp API", logo: "/logos/tools/whatsapp.svg" },
];

const RIBBON = [
  { ar: "مواقع سريعة", en: "Fast websites" },
  { ar: "متاجر إلكترونية", en: "Online stores" },
  { ar: "أنظمة مخصصة", en: "Custom systems" },
  { ar: "حجز العيادات", en: "Clinic booking" },
  { ar: "قائمة طعام رقمية", en: "QR menus" },
  { ar: "تنفيذ نظيف", en: "Clean builds" },
];

const JOURNEY = [
  { ar: "خطة واضحة وسعر مكتوب", en: "Clear plan and written price", time: { ar: "اليوم 1-2", en: "Day 1-2" } },
  { ar: "تصميم أولي تراجعه وتعتمده", en: "First design for your review", time: { ar: "الأسبوع 1", en: "Week 1" } },
  { ar: "بناء الموقع للجوال وسطح المكتب", en: "Site built for phone and desktop", time: { ar: "الأسبوع 2", en: "Week 2" } },
  { ar: "ربط التواصل والدفع أو الحجز", en: "Contact, payments, or booking connected", time: { ar: "الأسبوع 2-3", en: "Week 2-3" } },
  { ar: "مراجعة كل صفحة واختبار كل عنصر", en: "Every page reviewed and tested", time: { ar: "قبل الإطلاق", en: "Before launch" } },
  { ar: "نشر الموقع وتسليمه إليك كاملًا", en: "Site goes live and hands over to you", time: { ar: "يوم الإطلاق", en: "Launch day" } },
];

const SERVICE_ICONS = [MonitorSmartphone, Layers, Sparkles, Palette];

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".lx-reveal"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Compare({ after, before, title }: { after: string; before: string; title: string }) {
  const { t } = useLanguage();
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement | null>(null);
  const move = useCallback((x: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  }, []);
  return (
    <div>
      <div
        ref={ref}
        className="lx-compare"
        role="slider"
        aria-label={t(`مقارنة قبل وبعد لمشروع ${title}`, `Before and after comparison for ${title}`)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e.clientX);
        }}
        onPointerMove={(e) => e.buttons && move(e.clientX)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 5;
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setPos((p) => Math.max(0, p - step));
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            setPos((p) => Math.min(100, p + step));
          } else if (e.key === "Home") {
            e.preventDefault();
            setPos(0);
          } else if (e.key === "End") {
            e.preventDefault();
            setPos(100);
          }
        }}
      >
        <img src={after} alt={t(`الواجهة الرئيسية لمشروع ${title}`, `Main view of ${title}`)} />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={before} alt={t(`واجهة أخرى لمشروع ${title}`, `Secondary view of ${title}`)} className="lx-compare__before" />
        </div>
        <span className="lx-pill lx-compare__lab" style={{ left: 12 }}>{t("عرض ثانوي", "Secondary")}</span>
        <span className="lx-pill lx-pill--g lx-compare__lab" style={{ right: 12 }}>{t("الواجهة الرئيسية", "Main view")}</span>
        <div className="lx-compare__line" style={{ left: `${pos}%` }} />
        <div className="lx-compare__handle" style={{ left: `${pos}%` }}>
          <ChevronLeft size={14} aria-hidden="true" />
          <ChevronRight size={14} aria-hidden="true" />
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--ink-3)", marginTop: 10 }}>
        {t("اسحب يمينًا ويسارًا أو استخدم أسهم لوحة المفاتيح لمقارنة الصفحتين", "Drag left/right or use arrow keys to compare both views")}
      </p>
    </div>
  );
}

function Btn({ href, children, variant = "", className = "" }: { href: string; children: React.ReactNode; variant?: string; className?: string }) {
  return (
    <Link href={href} className={cn("lx-btn", variant, className)}>
      <span>{children}</span>
      <span className="lx-btn__disc" aria-hidden="true">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}

export default function HomePage() {
  const { locale, t } = useLanguage();
  const L = (x: Bi) => (locale === "ar" ? x.ar : x.en);
  const [work, setWork] = useState(0);
  const [need, setNeed] = useState(0);
  const [step, setStep] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  useReveal();

  useEffect(() => {
    const id = setTimeout(() => setStep((s) => (s + 1) % PROCESS_STEPS.length), 5000);
    return () => clearTimeout(id);
  }, [step]);

  const project = PORTFOLIO_PROJECTS[work];
  const svc = SERVICE_ROWS[need];

  return (
    <main className="w-full overflow-x-clip">
      {/* HERO */}
      <section className="lx-hero lx-center">
        <div className="lx-blob" aria-hidden="true" style={{ width: 680, height: 680, top: -240, insetInlineEnd: "-10%", background: "radial-gradient(circle, rgba(0,188,109,0.26) 0%, transparent 68%)" }} />
        <div className="lx-blob" aria-hidden="true" style={{ width: 580, height: 580, top: 80, insetInlineStart: "-8%", background: "radial-gradient(circle, rgba(255,138,61,0.18) 0%, transparent 68%)" }} />
        <div className="lx-shell">
          <div>
            <Link href="/#projects" className="lx-chip">
              <span className="lx-chip__av"><img src="/logos/xlcodex-monogram-light.svg" alt="" /></span>
              <span style={{ textAlign: "start" }}>
                <b>xlcodex</b>
                <small>{t("استوديو، نسلّم مشروعك خلال 2-3 أسابيع", "Studio, delivered in 2-3 weeks")}</small>
              </span>
            </Link>
          </div>

          <h1
            className="lx-h1"
            style={{ marginTop: 32 }}
            aria-label={t("نصمّم موقعك على مقاس عملك.", "We design your site around your business.")}
          >
            {t(
              <>نصمّم موقعك على مقاس{" "}<span className="lx-grad">عملك.</span></>,
              <>We design your site around{" "}<span className="lx-grad">your business.</span></>
            )}
          </h1>
          <p className="lx-lede" style={{ marginTop: 22 }}>
            {t(
              "نصمّم ونبرمج مواقع سريعة ومتاجر إلكترونية وأنظمة مخصصة على مقاس عملك، بكود نظيف ينمو معك.",
              "We design and build fast websites, online stores, and custom systems that grow with your business."
            )}
          </p>
          {/* Hero CTAs are immediately visible and interactive on load */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 32 }}>
            <Btn href="/quote/request" variant="lx-btn--green">{t("ابدأ مشروعك الآن", "Start your project")}</Btn>
            <Btn href="/#projects" variant="lx-btn--light">{t("اطّلع على أعمالنا", "See our work")}</Btn>
          </div>
          <p className="lx-note" style={{ marginTop: 16 }}>
            <Check size={16} color="#00bc6d" aria-hidden="true" />{" "}
            {t("كل شيء واضح قبل البدء، ويُسلَّم إليك الكود والموقع كاملين.", "You get the full plan upfront and own the code on handover.")}
          </p>

          <div style={{ marginTop: "clamp(40px, 6vw, 72px)" }}>
            <p className="lx-kicker" style={{ marginBottom: 0 }}>
              {t("شركات نعتمد على تقنياتها ونعتزّ بها", "Technology & Ecosystem Leaders")}
            </p>
            <ul className="sr-only">
              {PARTNER_LEADERS.map((p) => (
                <li key={p.name}>{p.name}</li>
              ))}
            </ul>
            <div className="lx-ticker" style={{ marginTop: 18 }} aria-hidden="true">
              {[PARTNER_LEADERS.slice(0, 8), PARTNER_LEADERS.slice(8)].map((rowItems, row) => (
                <div key={row} className={cn("lx-ticker__row", row === 1 && "lx-ticker__row--rev")}>
                  {[...rowItems, ...rowItems].map((partner, i) => (
                    <span key={`${row}-${i}`} className="lx-ticker__logo" title={partner.name}>
                      <img src={partner.logo} alt="" loading="lazy" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="projects" className="lx-section scroll-mt-24">
        <div className="lx-shell lx-center">
          <div className="lx-reveal">
            <span className="lx-kicker">{t("نماذج حية وتجريبية", "Live concept demos")}</span>
            <h2
              className="lx-h2"
              aria-label={t("أعمالنا ونماذجنا", "Our work & demos")}
            >
              {t(
                <>أعمالنا{" "}<span className="lx-grad">ونماذجنا</span></>,
                <>Our work &{" "}<span className="lx-grad">demos</span></>
              )}
            </h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>
              {t(
                "جميع المشاريع المعروضة هنا نماذج حية تجريبية، يمكنك فتحها وتجربتها بنفسك.",
                "Every project below is an interactive live concept demo you can open and explore."
              )}
            </p>
          </div>

          <div className="lx-tabs lx-reveal" role="tablist" aria-label={t("قائمة المشاريع", "Projects list")}>
            {PORTFOLIO_PROJECTS.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={work === i}
                className={cn("lx-tab", work === i && "is-on")}
                onClick={() => setWork(i)}
              >
                <em>0{i + 1}</em>
                <span>{L(p.title)}</span>
              </button>
            ))}
          </div>

          <div key={project.slug} className="lx-case" style={{ textAlign: "start" }} role="tabpanel">
            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="lx-pill lx-pill--mint">{L(project.category)}</span>
                {project.isDemo && (
                  <span className="lx-pill">{t("نموذج تجريبي", "Concept Demo")}</span>
                )}
              </div>
              <h3 className="lx-h3">{L(project.headline)}</h3>
              <p style={{ color: "var(--ink-2)" }}>{L(project.story)}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {project.metrics.map((m) => (
                  <span key={m.value.en + m.label.en} className="lx-pill lx-pill--g">{L(m.value)}، {L(m.label)}</span>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", paddingTop: 4 }}>
                <Link href={`/work/${project.slug}`} className="lx-link">
                  <span>{t("تفاصيل المشروع", "View details")}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="lx-link">
                  <span>{t("جرّب الموقع", "Try live demo")}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Link
                  href={`/quote/request?service=${project.quoteServiceId}&project=${project.slug}`}
                  className="lx-link"
                >
                  <span>{t("اطلب مشروعًا مشابهًا", "Request similar")}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Compare
              after={project.coverImage}
              before={project.galleryImages[1] ?? project.coverImage}
              title={L(project.title)}
            />
          </div>
        </div>
      </section>

      {/* NEEDS */}
      <section className="lx-section" style={{ paddingTop: 0 }}>
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("ابدأ بما تحتاجه", "Start with what you need")}</span>
            <h2
              className="lx-h2"
              aria-label={t("ما الذي يحتاجه مشروعك؟", "What does your project need?")}
            >
              {t(
                <>ما الذي يحتاجه{" "}<span className="lx-grad">مشروعك؟</span></>,
                <>What does your{" "}<span className="lx-grad">project need?</span></>
              )}
            </h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>
              {t("اختر الخدمة لتعرف ما ستتسلّمه بالتحديد.", "Pick a service to see what is included.")}
            </p>
          </div>
          <div className="lx-needs lx-reveal">
            <div key={svc.number} className="lx-panel">
              <h3 className="lx-h3" style={{ fontSize: "clamp(26px,3vw,40px)" }}>{L(svc.title)}</h3>
              <p style={{ color: "var(--ink-2)", margin: "16px 0 24px", fontSize: 18 }}>{L(svc.description)}</p>
              <ul style={{ display: "grid", gap: 8, marginBottom: 28 }}>
                {svc.deliverables.map((d) => (
                  <li key={d.en} className="lx-check"><i aria-hidden="true">✓</i>{L(d)}</li>
                ))}
              </ul>
              <Btn href={`/quote/request?service=${svc.serviceId}`}>{t("اطلب هذه الخدمة", "Request this service")}</Btn>
            </div>
            <div className="lx-vtabs" role="tablist" aria-label={t("اختيار الخدمة", "Select service")}>
              {SERVICE_ROWS.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  role="tab"
                  aria-selected={need === i}
                  className={cn("lx-vtab", need === i && "is-on")}
                  onClick={() => setNeed(i)}
                >
                  <span>{L(s.title)}</span>
                  <i aria-hidden="true">{s.number}</i>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RIBBONS */}
      <div className="lx-ribbons" aria-hidden="true">
        {["dark", "green"].map((c) => (
          <div key={c} className={`lx-ribbon lx-ribbon--${c}`}>
            <div className="lx-ribbon__track">
              {[...RIBBON, ...RIBBON, ...RIBBON].map((r, i) => (
                <span key={i}>{L(r)}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SERVICES — strictly the 4 services only */}
      <section id="services" className="lx-section scroll-mt-24">
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("خدماتنا", "Services")}</span>
            <h2
              className="lx-h2"
              aria-label={t("خدمات واضحة لكل نشاط", "Clear services for your business")}
            >
              {t(
                <><span className="lx-mark">خدمات</span>{" "}واضحة لكل نشاط</>,
                <>Clear{" "}<span className="lx-mark">services</span>{" "}for your business</>
              )}
            </h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>
              {t("تعرف ما ستتسلّمه قبل أن نبدأ أي خطوة.", "You know what we are building before work starts.")}
            </p>
          </div>
          <div className="lx-sgrid">
            {SERVICE_ROWS.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <Link
                  key={s.number}
                  href={`/quote/request?service=${s.serviceId}`}
                  className="lx-scard lx-reveal"
                  style={{ transitionDelay: `${(i % 2) * 80}ms` }}
                >
                  <div className="lx-scard__top">
                    <span>{s.number}</span>
                    <span className="lx-scard__ico" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3>{L(s.title)}</h3>
                  <p>{L(s.description)}</p>
                  <span className="lx-link">
                    <span>{t("اطلب الخدمة", "Request service")}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="lx-night lx-reveal scroll-mt-24">
        <div className="lx-shell">
          <span className="lx-kicker">{t("كيف نعمل", "How we work")}</span>
          <h2
            className="lx-h2"
            aria-label={t("من أول رسالة حتى يعمل موقعك", "From first message to a live site")}
          >
            {t(
              <>من أول رسالة<br />حتى{" "}<span className="lx-grad">يعمل موقعك</span></>,
              <>From first message<br />to a{" "}<span className="lx-grad">live site</span></>
            )}
          </h2>
          <p className="lx-lede" style={{ marginTop: 16 }}>
            {t("ست خطوات بسيطة وواضحة. تعرف في كل وقت أين بلغ مشروعك وما الذي ستتسلّمه.", "6 simple steps so you always know where your project stands.")}
          </p>
          <div className="lx-proc">
            <div className="lx-term">
              <div className="lx-term__bar">
                <strong style={{ color: "var(--on-night)", fontSize: 15 }}>{t("رحلة مشروعك", "Your Project Journey")}</strong>
                <b>{t(`خطوة ${step + 1} من ${PROCESS_STEPS.length}`, `Step ${step + 1} of ${PROCESS_STEPS.length}`)}</b>
              </div>
              <div className="lx-term__prog"><i style={{ width: `${((step + 1) / PROCESS_STEPS.length) * 100}%` }} /></div>
              {JOURNEY.map((j, i) => (
                <button
                  key={j.en}
                  type="button"
                  onClick={() => setStep(i)}
                  className={cn("lx-file w-full text-start", i === step && "is-on", i < step && "is-done")}
                >
                  <span className="lx-file__lead">
                    <span className="lx-file__chk" aria-hidden="true">{i <= step ? "✓" : i + 1}</span>
                    <span>{L(j)}</span>
                  </span>
                  <span className="lx-file__time">{L(j.time)}</span>
                </button>
              ))}
            </div>
            <div className="lx-steps">
              {PROCESS_STEPS.map((s, i) => (
                <button key={s.number} type="button" className={cn("lx-step", step === i && "is-on")} onClick={() => setStep(i)}>
                  <span className="lx-step__n" aria-hidden="true">{i + 1}</span>
                  <span>
                    <b>{L(s.title)}</b>
                    <p>{s.bullets.map((b) => L(b)).join("، ")}</p>
                  </span>
                  <span className="lx-step__bar" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY */}
      <section id="why-xlcodex" className="lx-section scroll-mt-24">
        <div className="lx-shell lx-about">
          <div className="lx-reveal">
            <span className="lx-kicker">{t("من يعمل على مشروعك؟", "Who works on your project?")}</span>
            <h2
              className="lx-h2"
              aria-label={t("نحن، بأنفسنا.", "Us, directly.")}
            >
              {t(
                <>نحن،{" "}<span className="lx-grad">بأنفسنا.</span></>,
                <>Us,{" "}<span className="lx-grad">directly.</span></>
              )}
            </h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>
              {t(
                "تتحدث مباشرة مع الفريق نفسه الذي يصمم موقعك ويبنيه، دون وسطاء. نصغي إلى فكرتك، ونعمل عليها بعناية، ونشرح لك كل خطوة ببساطة.",
                "You talk directly with the team designing and building your site. We listen, build carefully, and explain every step in plain language."
              )}
            </p>
            <div className="lx-stats">
              <div className="lx-stat"><b><span dir="ltr">2-3</span></b><span>{t("أسابيع حتى إطلاق موقعك", "weeks until launch")}</span></div>
              <div className="lx-stat lx-stat--mint"><b>100%</b><span>{t("ملكية الموقع لك بالكامل", "yours when we hand over")}</span></div>
            </div>
            <div className="lx-feats">
              {WHY_ITEMS.slice(0, 2).map((w) => (
                <div key={w.number} className="lx-feat"><i aria-hidden="true"><Check size={20} /></i><b>{L(w.title)}</b><small>{L(w.description)}</small></div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Btn href="/#process">{t("كيف نعمل؟", "How we work")}</Btn>
              <Btn href="/quote/request" variant="lx-btn--light">{t("تواصل معنا", "Get in touch")}</Btn>
            </div>
          </div>
          <div className="lx-aphoto lx-reveal" style={{ backgroundImage: "url(/images/bg-closing.jpg)" }}>
            <div style={{ position: "absolute", zIndex: 1, top: "34%", left: "50%", transform: "translate(-50%,-50%)" }}>
              <img src="/logos/xlcodex-monogram-light.svg" alt="xlcodex" className="lx-float" style={{ width: 130, display: "block", filter: "drop-shadow(0 18px 40px rgba(0,188,109,0.45))" }} />
            </div>
            <div className="lx-glass">
              <b><span className="lx-dot" aria-hidden="true" />{t("متاحون لمشروعك القادم", "Open for new projects")}</b>
              <small>{t("نردّ عليك خلال 24 ساعة", "We reply within 24 hours")}</small>
            </div>
          </div>
        </div>
      </section>

      {/* TECH */}
      <section style={{ paddingBottom: 40 }}>
        <p className="lx-center" style={{ color: "var(--ink-3)", fontSize: 14, marginBottom: 20 }}>
          {t("أدوات نعمل بها كل يوم", "Tools we use every day")}
        </p>
        <ul className="sr-only">
          {TECH.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
        <div className="lx-ticker" style={{ marginTop: 0 }} aria-hidden="true">
          <div className="lx-tech">
            {[...TECH, ...TECH].map((item, i) => (
              <span key={i} className="lx-tile" title={item.name}>
                <img src={item.logo} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="lx-section scroll-mt-24">
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("أسئلة شائعة", "FAQ")}</span>
            <h2
              className="lx-h2"
              aria-label={t("هل لديك سؤال؟", "Have a question?")}
            >
              {t(
                <>هل لديك{" "}<span className="lx-grad">سؤال؟</span></>,
                <>Have a{" "}<span className="lx-grad">question?</span></>
              )}
            </h2>
          </div>
          <div className="lx-faq lx-reveal">
            {FAQ.map((f, i) => (
              <div key={i} className={cn("lx-q", faq === i && "is-on")}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                  <span>{L(f.q)}</span>
                  <i aria-hidden="true">+</i>
                </button>
                <div className="lx-q__a"><div><p>{L(f.a)}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="lx-cta lx-on-green lx-reveal">
        <div className="lx-shell lx-cta__grid">
          <div>
            <h2
              className="lx-h2"
              aria-label={t("لنبنِ موقعك سريعًا وجاهزًا.", "Let's get your site live and fast.")}
            >
              {t(
                <>لنبنِ موقعك{" "}<span className="lx-mark">سريعًا وجاهزًا.</span></>,
                <>Let&apos;s get your site{" "}<span className="lx-mark">live and fast.</span></>
              )}
            </h2>
            <p className="lx-lede" style={{ marginTop: 16, color: "var(--emerald-ink)" }}>
              {t("اكتب لنا فكرتك بأسلوبك المعتاد، وسنوضح لك الخطوة التالية.", "Tell us your idea in your own words and we'll map out the next step.")}
            </p>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            {WHATSAPP_URL && (
              <a href={WHATSAPP_URL} className="lx-cbtn" target="_blank" rel="noreferrer">
                <img src="/logos/tools/whatsapp.svg" alt="" width={22} height={22} style={{ flexShrink: 0, filter: "brightness(0)" }} />
                <span>{t("تواصل معنا عبر واتساب", "Chat on WhatsApp")}</span>
              </a>
            )}
            <a href={CONTACT_EMAIL_URL} className="lx-cbtn">
              <Mail size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span dir="ltr">{CONTACT_EMAIL}</span>
            </a>
            <Link href="/quote/request" className="lx-cbtn lx-cbtn--ink">
              <Send size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{t("أرسل طلبك عبر النموذج", "Send a request form")}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
