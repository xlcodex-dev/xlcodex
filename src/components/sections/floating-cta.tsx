"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function FloatingCta() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/quote/request"
      aria-label={t("تحتاج إلى مساعدة؟", "Need help?")}
      className={cn(
        "fixed bottom-[22px] end-[22px] z-50 inline-flex h-[58px] items-center gap-[10px] rounded-full bg-[var(--ink)] py-[7px] pe-5 ps-2 text-[15px] font-bold text-white shadow-[0_18px_40px_-16px_rgba(11,11,9,0.65)] transition-all duration-[380ms] ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[0_24px_46px_-16px_rgba(0,188,109,0.45)] dark:bg-[#1a221e] dark:border dark:border-[var(--line-2)]",
        !visible && "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <span className="relative grid size-[42px] shrink-0 place-items-center rounded-full bg-[#1b221e]">
        <img src="/logos/xlcodex-monogram-light.svg" alt="" className="size-full rounded-full object-cover" />
      </span>
      <span>{t("تحتاج إلى مساعدة؟", "Need help?")}</span>
    </Link>
  );
}
