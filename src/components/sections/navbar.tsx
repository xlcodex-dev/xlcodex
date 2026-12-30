"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { BYALAM_NAV } from "@/data/xlcodex-data";
import { CONTACT_EMAIL, CONTACT_EMAIL_URL, WHATSAPP_URL } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);
  const activeRef = useRef("home");
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const open = openPath === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    setOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${p})`;
      }

      const nextScrolled = y > 24;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (pathname === "/") {
        const ids = ["projects", "services", "process", "why-xlcodex"];
        let current = "home";
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
            current = id;
          }
        }
        if (current !== activeRef.current) {
          activeRef.current = current;
          setActiveId(current);
        }
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const navItemCls = (active: boolean) =>
    cn(
      "inline-flex min-h-[42px] items-center rounded-full px-[14px] text-[14.5px] font-semibold transition-[background-color,color,transform] duration-200",
      active
        ? "bg-[var(--ink)] text-white shadow-[0_6px_16px_-8px_rgba(11,11,9,0.45)] dark:bg-[var(--emerald)] dark:text-[#062115]"
        : "text-[var(--ink-2)] hover:-translate-y-[1px] hover:bg-[var(--paper)] hover:text-[var(--ink)]"
    );

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full origin-right bg-gradient-to-r from-[var(--emerald-deep)] to-[var(--emerald-bright)] will-change-transform ltr:origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div className="sticky top-3 z-[60] mt-3 px-[clamp(12px,3vw,24px)]">
        <header
          className={cn(
            "mx-auto flex h-[62px] max-w-[1120px] items-center gap-2 rounded-[22px] border px-3 py-[7px] backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200",
            scrolled
              ? "border-[var(--line-2)] bg-white/[0.94] shadow-[0_22px_54px_-26px_rgba(11,11,9,0.28)] dark:bg-[#131815]/[0.94]"
              : "border-[var(--line)] bg-white/[0.84] shadow-[var(--shadow-soft)] dark:bg-[#131815]/[0.84]"
          )}
        >
          <Link href="/" className="group flex min-h-[44px] min-w-0 items-center gap-2.5" aria-label="xlcodex">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-[12px] bg-[var(--ink)] shadow-[0_0_0_2px_var(--mint)] transition-transform duration-300 group-hover:scale-[1.06] group-hover:-rotate-[3deg]">
              <img src="/logos/xlcodex-monogram-light.svg" alt="" className="size-full rounded-[12px] object-cover" />
            </span>
            <span className="truncate">
              <b className="block text-[15px] font-extrabold leading-[1.2] text-[var(--ink)]">xlcodex</b>
              <small className="block truncate text-[11.5px] leading-[1.2] text-[var(--ink-3)]">
                {t("استوديو مواقع وأنظمة", "Web & Systems Studio")}
              </small>
            </span>
          </Link>

          <nav className="mx-auto hidden gap-[2px] min-[1041px]:flex" aria-label={t("القائمة الرئيسية", "Main menu")}>
            <Link href="/" className={navItemCls(pathname === "/" && activeId === "home")}>
              {t("الرئيسية", "Home")}
            </Link>
            {BYALAM_NAV.map((item) => {
              const sectionId = item.href.split("#")[1];
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={navItemCls(pathname === "/" && sectionId === activeId)}
                >
                  {locale === "ar" ? item.ar : item.en}
                </Link>
              );
            })}
          </nav>

          <div className="hidden min-[1041px]:block">
            <Link href="/quote/request" className="lx-btn lx-btn--green lx-btn--sm whitespace-nowrap">
              <span>{t("ابدأ مشروعك", "Start a project")}</span>
              <span className="lx-btn__disc" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={t("تبديل الوضع الداكن", "Toggle dark mode")}
            className="ms-auto grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-[var(--line)] bg-white text-[var(--ink)] transition-[border-color,transform] duration-200 hover:-translate-y-[1px] hover:border-[var(--ink)] dark:bg-[#1a211d] min-[1041px]:ms-0"
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t("تغيير اللغة إلى الإنجليزية", "Switch language to Arabic")}
            className="grid h-[44px] min-w-[44px] shrink-0 place-items-center rounded-[14px] border border-[var(--line)] bg-white px-2.5 text-[13.5px] font-bold text-[var(--ink)] transition-[border-color,transform] duration-200 hover:-translate-y-[1px] hover:border-[var(--ink)] dark:bg-[#1a211d]"
          >
            {locale === "ar" ? "EN" : "عربي"}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("إغلاق القائمة", "Close menu") : t("فتح القائمة", "Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-[44px] shrink-0 place-items-center rounded-[14px] bg-[var(--ink)] text-[var(--paper)] transition-transform duration-200 active:scale-95 min-[1041px]:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </header>

        {open && (
          <div
            id="mobile-menu"
            className="fixed inset-x-3 top-[84px] z-[70] max-h-[calc(100svh-104px)] overflow-y-auto rounded-[24px] border border-[var(--line)] bg-white/[0.98] p-4 shadow-[var(--shadow-float)] backdrop-blur-lg dark:bg-[#131815]/[0.98] min-[1041px]:hidden"
          >
            <nav className="grid gap-1" aria-label={t("قائمة الجوال", "Mobile menu")}>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex min-h-[50px] items-center rounded-[14px] px-4 text-[18px] font-bold text-[var(--ink)] transition-colors hover:bg-[var(--paper)]"
              >
                {t("الرئيسية", "Home")}
              </Link>
              {BYALAM_NAV.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[50px] items-center rounded-[14px] px-4 text-[18px] font-bold text-[var(--ink)] transition-colors hover:bg-[var(--paper)]"
                >
                  {locale === "ar" ? item.ar : item.en}
                </Link>
              ))}
            </nav>

            <div className="my-3 border-t border-[var(--line)] pt-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] border border-[var(--line)] bg-[var(--paper)] text-sm font-bold text-[var(--ink)]"
                >
                  {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                  <span>{isDark ? t("وضع فاتح", "Light") : t("وضع داكن", "Dark")}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="flex min-h-[46px] items-center justify-center rounded-[14px] border border-[var(--line)] bg-[var(--paper)] text-sm font-bold text-[var(--ink)]"
                >
                  {locale === "ar" ? "English" : "العربية"}
                </button>
              </div>
            </div>

            <div className="grid gap-2">
              <a
                href={CONTACT_EMAIL_URL}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] border border-[var(--line)] px-4 text-sm font-semibold text-[var(--ink)]"
              >
                <Mail size={16} aria-hidden="true" />
                <span dir="ltr">{CONTACT_EMAIL}</span>
              </a>
              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] border border-[var(--line)] px-4 text-sm font-bold text-[var(--ink)]"
                >
                  <img src="/logos/tools/whatsapp.svg" alt="" width={18} height={18} />
                  <span>{t("كلمنا على واتساب", "WhatsApp")}</span>
                </a>
              )}
              <Link
                href="/quote/request"
                onClick={() => setOpen(false)}
                className="flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--emerald)] px-5 text-[15px] font-bold text-[#062115]"
              >
                <span>{t("اطلب عرض سعر", "Request a quote")}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
