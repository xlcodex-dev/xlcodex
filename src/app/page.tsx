"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, Mail, Send } from "lucide-react";
import { PARTNER_LEADERS, PORTFOLIO_PROJECTS, PROCESS_STEPS, SERVICE_ROWS, WHY_ITEMS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Bi = { ar: string; en: string };

const FAQ: { q: Bi; a: Bi }[] = [
  { q: { ar: "كم يكلف المشروع؟", en: "How much does a project cost?" }, a: { ar: "يعتمد على وش تحتاج بالضبط. بعد ما نسمع فكرتك، نرسل لك السعر مكتوب وواضح قبل لا نبدأ، وما فيه أي رسوم مخفية.", en: "It depends on what you need. Once we hear your idea, we send a written price before starting, with no hidden fees." } },
  { q: { ar: "كم ياخذ وقت عشان يجهز؟", en: "How long does it take?" }, a: { ar: "أغلب المواقع والمتاجر تجهز خلال أسبوعين إلى ثلاثة، والأنظمة الخاصة تاخذ حول أربعة أسابيع.", en: "Most websites and stores launch in two to three weeks. Custom systems take about four." } },
  { q: { ar: "وش تحتاجون مني عشان نبدأ؟", en: "What do you need from me to start?" }, a: { ar: "فكرة بسيطة عن شغلك وهدفك، وإذا عندك شعار أو صور ارسلها لنا. والباقي علينا.", en: "A quick summary of your business and goals, plus any logo or photos you already have. We handle the rest." } },
  { q: { ar: "الموقع يشتغل عربي وإنجليزي؟", en: "Will my site be in Arabic and English?" }, a: { ar: "إيه، نبني لك الموقع عربي وإنجليزي مضبوط من البداية، ومرتب على الجوال والكمبيوتر.", en: "Yes. We build Arabic and English properly from day one, on both phone and desktop." } },
  { q: { ar: "هل الموقع والكود يصيرون ملكي؟", en: "Do I own the website and code?" }, a: { ar: "أكيد. بعد التسليم، الدومين والموقع والكود كله باسمك أنت.", en: "Yes. When we hand it over, the domain, website, and code belong to you." } },
  { q: { ar: "تتابعون الموقع بعد ما يطلق؟", en: "Do you help after launch?" }, a: { ar: "إيه، موجودين لأي تحديث أو تعديل أو مشكلة، ومعنا نسخ احتياطية ومتابعة مستمرة.", en: "Yes. We keep backups, monitor the site, and stay around for updates or fixes." } },
  { q: { ar: "تسوون أنظمة خاصة حسب شغلنا؟", en: "Can you build a custom system?" }, a: { ar: "إيه، مثل أنظمة إدارة العملاء ولوحات المتابعة وربط الخدمات اللي تستخدمونها يوميًا.", en: "Yes, like CRMs, dashboards, and integrations with the tools your team already uses." } },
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
  { ar: "أنظمة خاصة", en: "Custom systems" },
  { ar: "حجز العيادات", en: "Clinic booking" },
  { ar: "منيو QR", en: "QR menus" },
  { ar: "شغل نظيف", en: "Clean builds" },
];

const JOURNEY = [
  { ar: "خطة واضحة مع السعر مكتوب", en: "Clear plan and written price", time: { ar: "اليوم 1–2", en: "Day 1–2" } },
  { ar: "تصميم مبدئي تشوفه وتعتمد عليه", en: "First design for your review", time: { ar: "الأسبوع 1", en: "Week 1" } },
  { ar: "الموقع يجهز على الجوال والكمبيوتر", en: "Site built for phone and desktop", time: { ar: "الأسبوع 2", en: "Week 2" } },
  { ar: "نشبك لك واتساب والدفع أو الحجز", en: "WhatsApp, payments, or booking connected", time: { ar: "الأسبوع 2–3", en: "Week 2–3" } },
  { ar: "نراجع كل صفحة ونجرب كل شي", en: "Every page reviewed and tested", time: { ar: "قبل الإطلاق", en: "Before launch" } },
  { ar: "ننشر الموقع ونسلمه لك كامل", en: "Site goes live and hands over to you", time: { ar: "يوم الإطلاق", en: "Launch day" } },
];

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

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref as React.RefObject<HTMLElement>}>+{n}{suffix}</b>;
}

function Compare({ after, before }: { after: string; before: string }) {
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
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
        }}
      >
        <img src={after} alt="" />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={before} alt="" className="lx-compare__before" />
        </div>
        <span className="lx-pill lx-compare__lab" style={{ left: 12 }}>{t("قبل", "Before")}</span>
        <span className="lx-pill lx-pill--g lx-compare__lab" style={{ right: 12 }}>{t("بعد", "After")}</span>
        <div className="lx-compare__line" style={{ left: `${pos}%` }} />
        <div className="lx-compare__handle" style={{ left: `${pos}%` }}>
          <ChevronLeft size={14} />
          <ChevronRight size={14} />
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--ink-3)", marginTop: 10 }}>
        {t("اسحب يمين ويسار عشان تشوف الفرق", "Drag left or right to compare")}
      </p>
    </div>
  );
}

function Btn({ href, children, variant = "", className = "" }: { href: string; children: React.ReactNode; variant?: string; className?: string }) {
  return (
    <Link href={href} className={cn("lx-btn", variant, className)}>
      <span>{children}</span>
      <span className="lx-btn__disc">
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

  // stepper auto-advance (progress bar is 5s)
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
        <div className="lx-blob" style={{ width: 680, height: 680, top: -240, insetInlineEnd: "-10%", background: "radial-gradient(circle, rgba(0,188,109,0.26) 0%, transparent 68%)" }} />
        <div className="lx-blob" style={{ width: 580, height: 580, top: 80, insetInlineStart: "-8%", background: "radial-gradient(circle, rgba(255,138,61,0.18) 0%, transparent 68%)" }} />
        <div className="lx-shell">
          <div className="lx-rise" style={{ animationDelay: ".02s" }}>
            <Link href="/#projects" className="lx-chip">
              <span className="lx-chip__av"><img src="/logos/xlcodex-monogram-light.svg" alt="" /></span>
              <span style={{ textAlign: "start" }}>
                <b>xlcodex</b>
                <small>{t("استوديو · نُسلّمك خلال 2–3 أسابيع", "Studio · delivered in 2–3 weeks")}</small>
              </span>
            </Link>
          </div>

          <h1 className="lx-h1 lx-rise" style={{ marginTop: 36, animationDelay: ".08s" }}>
            {t(
              <>نُصمّم موقعك على مقاس <span className="lx-grad">شُغلك.</span></>,
              <>We design your site around <span className="lx-grad">your business.</span></>
            )}
          </h1>
          <p className="lx-lede lx-rise" style={{ marginTop: 24, animationDelay: ".18s" }}>
            {t(
              "نُصمّم ونُبرمج مواقع سريعة، متاجر إلكترونية، وأنظمة على مقاس شُغلك بكود نظيف يَكبَر معك.",
              "We design and build fast websites, online stores, and custom systems that grow with your business."
            )}
          </p>
          <div className="lx-rise" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 34, animationDelay: ".28s" }}>
            <Btn href="/quote/request" variant="lx-btn--green">{t("ابدأ مشروعك الحين", "Start your project")}</Btn>
            <Btn href="/#projects" variant="lx-btn--light">{t("شُف أعمالنا", "See our work")}</Btn>
          </div>
          <p className="lx-note lx-rise" style={{ marginTop: 16, animationDelay: ".36s" }}>
            <Check size={16} color="#00bc6d" /> {t("كل شي واضح قبل لا نبدأ، والكود والموقع يتسلّمون لك كاملين.", "You get the full plan upfront and own the code on handover.")}
          </p>

          <div style={{ marginTop: "clamp(40px, 6vw, 72px)" }}>
            <p className="lx-kicker" style={{ marginBottom: 0 }}>
              {t("شركاء نعتز فيهم", "Partner Leaders")}
            </p>
            <div className="lx-ticker" style={{ marginTop: 18 }}>
              {[PARTNER_LEADERS.slice(0, 8), PARTNER_LEADERS.slice(8)].map((rowItems, row) => (
                <div key={row} className={cn("lx-ticker__row", row === 1 && "lx-ticker__row--rev")}>
                  {[...rowItems, ...rowItems].map((partner, i) => (
                    <span key={`${row}-${i}`} className="lx-ticker__logo" title={partner.name}>
                      <img src={partner.logo} alt={partner.name} loading="lazy" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="projects" className="lx-section">
        <div className="lx-shell lx-center">
          <div className="lx-reveal">
            <span className="lx-kicker">{t("شغل حقيقي", "Real work")}</span>
            <h2 className="lx-h2">{t(<>قبل المشروع <span className="lx-grad">وبعده</span></>, <>Before and <span className="lx-grad">after</span></>)}</h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>{t("اختَر أي مشروع واسحب المؤشر عشان تشوف الفرق.", "Pick a project and drag the slider to compare.")}</p>
          </div>

          <div className="lx-tabs lx-reveal" role="tablist">
            {PORTFOLIO_PROJECTS.map((p, i) => (
              <button key={p.slug} role="tab" aria-selected={work === i} className={cn("lx-tab", work === i && "is-on")} onClick={() => setWork(i)}>
                <em>0{i + 1}</em>{L(p.title)}
              </button>
            ))}
          </div>

          <div key={project.slug} className="lx-case" style={{ textAlign: "start" }}>
            <div style={{ display: "grid", gap: 14 }}>
              <span className="lx-pill lx-pill--mint" style={{ justifySelf: "start" }}>{L(project.category)}</span>
              <h3 className="lx-h3">{L(project.headline)}</h3>
              <p style={{ color: "var(--ink-2)" }}>{L(project.story)}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {project.metrics.map((m) => (
                  <span key={m.value + m.label.en} className="lx-pill lx-pill--g">{m.value} · {L(m.label)}</span>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
                <Link href={`/work/${project.slug}`} className="lx-link">{t("تفاصيل المشروع", "Read more")} <ArrowUpRight size={16} /></Link>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="lx-link">
                    {t("جرب الموقع", "Live preview")} <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
            <Compare after={project.coverImage} before={project.galleryImages[1] ?? project.coverImage} />
          </div>
        </div>
      </section>

      {/* NEEDS */}
      <section className="lx-section" style={{ paddingTop: 0 }}>
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("ابدأ باللي تحتاجه", "Start with what you need")}</span>
            <h2 className="lx-h2">{t(<>وش يحتاج <span className="lx-grad">مشروعك؟</span></>, <>What does your <span className="lx-grad">project need?</span></>)}</h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>{t("اختَر الخدمة وشوف وش بتستلم بالضبط.", "Pick a service to see what is included.")}</p>
          </div>
          <div className="lx-needs lx-reveal">
            <div key={svc.number} className="lx-panel">
              <h3 className="lx-h3" style={{ fontSize: "clamp(26px,3vw,40px)" }}>{L(svc.title)}</h3>
              <p style={{ color: "var(--ink-2)", margin: "16px 0 24px", fontSize: 18 }}>{L(svc.description)}</p>
              <ul style={{ display: "grid", gap: 8, marginBottom: 28 }}>
                {svc.deliverables.map((d) => (
                  <li key={d.en} className="lx-check"><i>✓</i>{L(d)}</li>
                ))}
              </ul>
              <Btn href="/quote/request">{t("اطلب هذه الخدمة", "Request this service")}</Btn>
            </div>
            <div className="lx-vtabs">
              {SERVICE_ROWS.map((s, i) => (
                <button key={s.number} className={cn("lx-vtab", need === i && "is-on")} onClick={() => setNeed(i)}>
                  <span>{L(s.title)}</span><i>{s.number}</i>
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
              {[...RIBBON, ...RIBBON, ...RIBBON, ...RIBBON].map((r, i) => (
                <span key={i}>{L(r)} ✦</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section id="services" className="lx-section">
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("خدماتنا", "Services")}</span>
            <h2 className="lx-h2">{t(<><span className="lx-mark">خدمة</span> واضحة لكل شغل</>, <>Clear <span className="lx-mark">services</span> for your business</>)}</h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>{t("تعرف وش بتستلم قبل لا نبدأ بأي خطوة.", "You know what we are building before work starts.")}</p>
          </div>
          <div className="lx-sgrid">
            {[...SERVICE_ROWS, ...PORTFOLIO_PROJECTS.slice(0, 2).map((p, i) => ({ number: `0${SERVICE_ROWS.length + i + 1}`, title: p.title, description: p.headline, deliverables: [], slug: p.slug }))].slice(0, 6).map((s, i) => (
              <Link key={s.number} href={"slug" in s ? `/work/${s.slug}` : "/quote/request"} className="lx-scard lx-reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <div className="lx-scard__top"><span>{s.number}</span><span className="lx-scard__ico">{["◧", "◉", "▦", "✦", "◈", "◎"][i]}</span></div>
                <h3>{L(s.title)}</h3>
                <p>{L(s.description)}</p>
                <span className="lx-link">{t("التفاصيل", "Details")} <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="lx-night lx-reveal">
        <div className="lx-shell">
          <span className="lx-kicker">{t("كيف نشتغل", "How we work")}</span>
          <h2 className="lx-h2">{t(<>من أول رسالة<br />لين <span className="lx-grad">موقعك يشتغل</span></>, <>From first message<br />to a <span className="lx-grad">live site</span></>)}</h2>
          <p className="lx-lede" style={{ marginTop: 16 }}>{t("6 خطوات بسيطة وواضحة. طول الوقت تعرف وين وصل شغلك ووش بتستلم.", "6 simple steps so you always know where your project stands.")}</p>
          <div className="lx-proc">
            <div className="lx-term">
              <div className="lx-term__bar">
                <strong style={{ color: "var(--on-night)", fontSize: 15 }}>{t("رحلة مشروعك", "Your Project Journey")}</strong>
                <b>{t(`خطوة ${step + 1} من ${PROCESS_STEPS.length}`, `Step ${step + 1} of ${PROCESS_STEPS.length}`)}</b>
              </div>
              <div className="lx-term__prog"><i style={{ width: `${((step + 1) / PROCESS_STEPS.length) * 100}%` }} /></div>
              {JOURNEY.map((j, i) => (
                <div
                  key={j.en}
                  onClick={() => setStep(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setStep(i)}
                  className={cn("lx-file", i === step && "is-on", i < step && "is-done")}
                >
                  <span className="lx-file__lead">
                    <span className="lx-file__chk">{i <= step ? "✓" : i + 1}</span>
                    <span>{L(j)}</span>
                  </span>
                  <span className="lx-file__time">{L(j.time)}</span>
                </div>
              ))}
            </div>
            <div className="lx-steps">
              {PROCESS_STEPS.map((s, i) => (
                <button key={s.number} className={cn("lx-step", step === i && "is-on")} onClick={() => setStep(i)}>
                  <span className="lx-step__n">{i + 1}</span>
                  <span>
                    <b>{L(s.title)}</b>
                    <p>{s.bullets.map((b) => L(b)).join(" · ")}</p>
                  </span>
                  <span className="lx-step__bar" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY */}
      <section id="why-xlcodex" className="lx-section">
        <div className="lx-shell lx-about">
          <div className="lx-reveal">
            <span className="lx-kicker">{t("مين يشتغل على مشروعك؟", "Who works on your project?")}</span>
            <h2 className="lx-h2">{t(<>حنا، <span className="lx-grad">بأنفسنا.</span></>, <>Us, <span className="lx-grad">directly.</span></>)}</h2>
            <p className="lx-lede" style={{ marginTop: 16 }}>{t("تتكلم مع نفس الفريق اللي يصمم ويبني موقعك، بدون وسطاء. نسمع فكرتك، نشتغل عليها بعناية، ونشرح لك كل خطوة ببساطة.", "You talk directly with the team designing and building your site. We listen, build carefully, and explain every step in plain language.")}</p>
            <div className="lx-stats">
              <div className="lx-stat"><b><span dir="ltr">2–3</span></b><span>{t("أسابيع لين يطلق موقعك", "weeks until launch")}</span></div>
              <div className="lx-stat lx-stat--mint"><b>100%</b><span>{t("الموقع ملكك بالكامل", "yours when we hand over")}</span></div>
            </div>
            <div className="lx-feats">
              {WHY_ITEMS.slice(0, 2).map((w) => (
                <div key={w.number} className="lx-feat"><i>✦</i><b>{L(w.title)}</b><small>{L(w.description)}</small></div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Btn href="/#process">{t("كيف نشتغل؟", "How we work")}</Btn>
              <Btn href="/quote/request" variant="lx-btn--light">{t("تواصل معنا", "Get in touch")}</Btn>
            </div>
          </div>
          <div className="lx-aphoto lx-reveal" style={{ backgroundImage: "url(/images/bg-closing.jpg)" }}>
            <div style={{ position: "absolute", zIndex: 1, top: "34%", left: "50%", transform: "translate(-50%,-50%)" }}>
              <img src="/logos/xlcodex-monogram-light.svg" alt="xlcodex" className="lx-float" style={{ width: 130, display: "block", filter: "drop-shadow(0 18px 40px rgba(0,188,109,0.45))" }} />
            </div>
            <div className="lx-glass">
              <b><span className="lx-dot" />{t("فاضين لمشروعك الجاي", "Open for new projects")}</b>
              <small>{t("نرد عليك خلال 24 ساعة", "We reply within 24 hours")}</small>
            </div>
          </div>
        </div>
      </section>

      {/* TECH */}
      <section style={{ paddingBottom: 40 }}>
        <p className="lx-center" style={{ color: "var(--ink-3)", fontSize: 14, marginBottom: 20 }}>{t("أدوات نشتغل عليها كل يوم", "Tools we use every day")}</p>
        <div className="lx-ticker" style={{ marginTop: 0 }}>
          <div className="lx-tech">
            {[...TECH, ...TECH].map((item, i) => (
              <span key={i} className="lx-tile" title={item.name}>
                <img src={item.logo} alt={item.name} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lx-section">
        <div className="lx-shell">
          <div className="lx-center lx-reveal">
            <span className="lx-kicker">{t("أسئلة تتكرر", "FAQ")}</span>
            <h2 className="lx-h2">{t(<>عندك <span className="lx-grad">سؤال؟</span></>, <>Have a <span className="lx-grad">question?</span></>)}</h2>
          </div>
          <div className="lx-faq lx-reveal">
            {FAQ.map((f, i) => (
              <div key={i} className={cn("lx-q", faq === i && "is-on")}>
                <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                  {L(f.q)}<i>+</i>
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
            <h2 className="lx-h2">{t(<>خلنا نبني موقعك <span className="lx-mark">سريع وجاهز.</span></>, <>Let&apos;s get your site <span className="lx-mark">live and fast.</span></>)}</h2>
            <p className="lx-lede" style={{ marginTop: 16, color: "var(--emerald-ink)" }}>{t("اكتب لنا فكرتك بأسلوبك العادي، وحنا بنوضح لك الخطوة الجاية.", "Tell us your idea in your own words and we'll map out the next step.")}</p>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            <a href="https://wa.me/" className="lx-cbtn" target="_blank" rel="noreferrer">
              <img src="/logos/tools/whatsapp.svg" alt="" width={22} height={22} style={{ flexShrink: 0, filter: "brightness(0)" }} />
              <span>{t("كلمنا على واتساب", "Chat on WhatsApp")}</span>
            </a>
            <a href="mailto:info@xlcodex.codes" className="lx-cbtn">
              <Mail size={20} style={{ flexShrink: 0 }} />
              <span dir="ltr">info@xlcodex.codes</span>
            </a>
            <Link href="/quote/request" className="lx-cbtn lx-cbtn--ink">
              <Send size={19} style={{ flexShrink: 0 }} />
              <span>{t("ارسل طلبك من النموذج", "Send a request form")}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
