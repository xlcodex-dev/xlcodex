"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BYALAM_NAV, SERVICE_ROWS } from "@/data/xlcodex-data";
import { CONTACT_EMAIL, CONTACT_EMAIL_URL, FACEBOOK_URL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL, X_URL } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 12.97c0-3.25-1.74-4.76-4.06-4.76-1.87 0-2.71 1.03-3.18 1.75V8.5H9.83c.04.96 0 10.5 0 10.5h3.37v-5.86c0-.31.02-.63.12-.85.25-.63.82-1.28 1.78-1.28 1.26 0 1.76.96 1.76 2.37V19h3.38l.2-6.03z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
    </svg>
  );
}

export function Footer() {
  const { locale, t } = useLanguage();
  const L = (x: { ar: string; en: string }) => (locale === "ar" ? x.ar : x.en);

  const navLinkCls =
    "block py-[5px] text-[15px] text-[var(--ink-2)] transition-[color,transform] duration-200 hover:text-[var(--emerald-deep)] hover:-translate-x-1 ltr:hover:translate-x-1";
  const socCls =
    "grid size-[44px] place-items-center rounded-[14px] border border-[var(--line)] bg-white text-[var(--ink)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-[var(--emerald)] hover:shadow-[var(--shadow-soft)] dark:bg-[#131815]";

  return (
    <footer className="pt-[clamp(64px,8vw,110px)] pb-28">
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group flex min-h-[44px] items-center gap-[10px]">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-[12px] bg-[var(--ink)] shadow-[0_0_0_2px_var(--mint)] transition-transform duration-300 group-hover:scale-[1.06] group-hover:-rotate-[3deg]">
                <img src="/logos/xlcodex-monogram-light.svg" alt="" className="size-full rounded-[12px] object-cover" />
              </span>
              <span>
                <b className="block text-[15px] font-extrabold leading-[1.2] text-[var(--ink)]">xlcodex</b>
                <small className="block text-[12px] leading-[1.2] text-[var(--ink-3)]">
                  {t("استوديو مواقع وأنظمة", "Web & Systems Studio")}
                </small>
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch] text-[15px] text-[var(--ink-2)]">
              {t(
                "نصمم ونبني مواقع سريعة ومتاجر وأنظمة على مقاس شغلك بكود نظيف، ونشرح لك كل خطوة بوضوح.",
                "We design and build fast websites, stores, and custom systems, and explain every step clearly."
              )}
            </p>
            <div className="mt-[18px] flex flex-wrap gap-2">
              <a href={CONTACT_EMAIL_URL} aria-label={t("راسلنا بالإيميل", "Email us")} className={socCls}>
                <Mail size={18} aria-hidden="true" />
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label={t("صفحة فيسبوك", "Facebook page")} className={socCls}>
                <FacebookIcon />
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label={t("حساب جيت هب", "GitHub profile")} className={socCls}>
                <GithubIcon />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label={t("حساب لينكدإن", "LinkedIn profile")} className={socCls}>
                <LinkedinIcon />
              </a>
              <a href={X_URL} target="_blank" rel="noreferrer" aria-label={t("حساب إكس", "X profile")} className={socCls}>
                <XIcon />
              </a>
            </div>
          </div>

          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("الاستوديو", "Studio")}</h5>
            <nav aria-label={t("روابط الاستوديو", "Studio links")}>
              {BYALAM_NAV.map((n) => (
                <Link key={n.id} href={n.href} className={navLinkCls}>{L(n)}</Link>
              ))}
            </nav>
          </div>
          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("خدماتنا", "Services")}</h5>
            <nav aria-label={t("روابط الخدمات", "Service links")}>
              {SERVICE_ROWS.map((s) => (
                <Link key={s.number} href={`/quote/request?service=${s.serviceId}`} className={navLinkCls}>
                  {L(s.title)}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("تواصل", "Contact")}</h5>
            <nav aria-label={t("روابط التواصل", "Contact links")}>
              {WHATSAPP_URL && (
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={navLinkCls}>
                  {t("كلمنا على واتساب", "Chat on WhatsApp")}
                </a>
              )}
              <a href={CONTACT_EMAIL_URL} dir="ltr" className={navLinkCls}>{CONTACT_EMAIL}</a>
              <Link href="/quote/request" className={navLinkCls}>{t("اطلب عرض سعر", "Request a quote")}</Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-[14px] text-[var(--ink-3)]">
          <span>
            {t(
              "© 2026 xlcodex. نبني مواقع أسرع، ونخليها دايم مستقرة.",
              "© 2026 xlcodex. We build faster sites and keep them stable."
            )}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-[40px] rounded-full px-3 transition-colors hover:text-[var(--ink)]"
          >
            {t("ارجع فوق ↑", "Back to top ↑")}
          </button>
        </div>
      </div>
    </footer>
  );
}
