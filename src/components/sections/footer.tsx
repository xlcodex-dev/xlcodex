"use client";

import React from "react";
import Link from "next/link";
import { BYALAM_NAV, SERVICE_ROWS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { locale, t } = useLanguage();
  const L = (x: { ar: string; en: string }) => (locale === "ar" ? x.ar : x.en);

  const navLinkCls =
    "block py-[5px] text-[15px] text-[var(--ink-2)] transition-all duration-[250ms] ease-[cubic-bezier(.22,1,.36,1)] hover:text-[var(--emerald-deep)] hover:-translate-x-1 ltr:hover:translate-x-1";
  const socCls =
    "grid size-[44px] place-items-center rounded-[14px] border border-[var(--line)] bg-white text-[13px] font-extrabold text-[var(--ink)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-[3px] hover:border-[var(--ink)] hover:shadow-[var(--shadow-soft)] dark:bg-[#131815] dark:hover:border-[var(--emerald)]";

  return (
    <footer className="pt-[clamp(64px,8vw,110px)]">
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group flex min-h-[44px] items-center gap-[10px]">
              <span className="relative grid size-10 place-items-center rounded-[12px] bg-[var(--ink)] shadow-[0_0_0_2px_var(--mint)] transition-transform duration-[350ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-hover:-rotate-[3deg]">
                <img src="/logos/xlcodex-monogram-light.svg" alt="" className="size-full rounded-[12px] object-cover" />
              </span>
              <span>
                <b className="block text-[15px] font-extrabold leading-[1.2]">xlcodex</b>
                <small className="block text-[12px] leading-[1.2] text-[var(--ink-3)]">
                  {t("استوديو مواقع وأنظمة", "Web & Systems Studio")}
                </small>
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch] text-[15px] text-[var(--ink-2)]">
              {t(
                "نصمم ونطوّر المواقع السريعة والمتاجر والأنظمة المخصصة بكود نظيف، ونشرح كل خطوة بلغة واضحة.",
                "We design and engineer fast websites, stores and custom systems with clean code, and explain every step clearly."
              )}
            </p>
            <div className="mt-[18px] flex gap-2">
              <a href="mailto:info@xlcodex.codes" aria-label="Email" className={socCls}>@</a>
              <a href="https://www.facebook.com/xlcodex" target="_blank" rel="noreferrer" aria-label="Facebook" className={socCls}>f</a>
              <a href="https://github.com/xlcodex" target="_blank" rel="noreferrer" aria-label="GitHub" className={socCls}>Gh</a>
              <a href="https://linkedin.com/company/xlcodex" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socCls}>in</a>
              <a href="https://x.com/xlcodex" target="_blank" rel="noreferrer" aria-label="X" className={socCls}>X</a>
            </div>
          </div>

          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("الاستوديو", "Studio")}</h5>
            <nav>
              {BYALAM_NAV.map((n) => (
                <Link key={n.id} href={n.href} className={navLinkCls}>{L(n)}</Link>
              ))}
            </nav>
          </div>
          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("خدماتنا", "Services")}</h5>
            <nav>
              {SERVICE_ROWS.map((s) => (
                <Link key={s.number} href="/#services" className={navLinkCls}>{L(s.title)}</Link>
              ))}
            </nav>
          </div>
          <div>
            <h5 className="mb-[14px] text-[14px] font-extrabold text-[var(--ink-2)]">{t("تواصل", "Contact")}</h5>
            <nav>
              <a href="mailto:info@xlcodex.codes" dir="ltr" className={navLinkCls}>info@xlcodex.codes</a>
              <a href="https://www.facebook.com/xlcodex" target="_blank" rel="noreferrer" className={navLinkCls}>Facebook</a>
              <Link href="/quote/request" className={navLinkCls}>{t("اطلب عرض سعر", "Request a quote")}</Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[var(--line)] py-6 text-[14px] text-[var(--ink-3)]">
          <span>© 2026 xlcodex. {t("نبني مواقع أسرع، ونبقيها مستقرة.", "We build faster sites and keep them stable.")}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition-colors hover:text-[var(--ink)]"
          >
            {t("العودة لأعلى ↑", "Back to top ↑")}
          </button>
        </div>
      </div>
    </footer>
  );
}
