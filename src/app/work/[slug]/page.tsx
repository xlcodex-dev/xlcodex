"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";

function CaseStudyContent() {
  const params = useParams<{ slug: string }>();
  const { locale, dir, t } = useLanguage();
  const L = (x: { ar: string; en: string }) => (locale === "ar" ? x.ar : x.en);

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === params.slug);
  const project = PORTFOLIO_PROJECTS[currentIdx !== -1 ? currentIdx : 0];
  const nextProject =
    PORTFOLIO_PROJECTS[((currentIdx !== -1 ? currentIdx : 0) + 1) % PORTFOLIO_PROJECTS.length];

  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;
  const quoteHref = `/quote/request?service=${project.quoteServiceId}&project=${project.slug}`;

  return (
    <main className="w-full">
      {/* Subpage Top Strip */}
      <div className="border-b border-[var(--line)] bg-[var(--paper-2)]">
        <div className="mx-auto flex min-h-14 w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-[clamp(16px,4vw,44px)] py-2 text-xs font-semibold">
          <Link
            href="/#projects"
            className="inline-flex min-h-[40px] items-center gap-2 text-[var(--ink)] transition-opacity hover:opacity-70"
          >
            <BackArrow className="size-4" aria-hidden="true" />
            <span>{t("العودة إلى الأعمال", "Back to Works")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--line-2)] bg-white px-4 py-1.5 text-[#0b0b09] transition-opacity hover:opacity-80 dark:bg-[#1a221e] dark:text-[#f1f4f2]"
            >
              <span>{t("جرّب الموقع", "Try live demo")}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <Link
              href={quoteHref}
              className="inline-flex min-h-[40px] items-center rounded-full bg-[var(--emerald)] px-4 py-1.5 font-bold text-[#062115] transition-opacity hover:opacity-90"
            >
              {t("اطلب مشروعًا مشابهًا", "Request similar")}
            </Link>
          </div>
        </div>
      </div>

      {/* Dark Hero Cover */}
      <section className="relative flex min-h-[58vh] flex-col justify-end overflow-hidden bg-[#08090C] py-14 text-white">
        <img
          src={project.coverImage}
          alt={L(project.title)}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/60 to-black/35" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-[clamp(16px,4vw,44px)]">
          <div className="flex flex-wrap gap-2">
            {project.isDemo && (
              <span className="inline-flex items-center rounded-full bg-[var(--emerald)] px-3.5 py-1 text-xs font-extrabold text-[#062115]">
                {t("نموذج تجريبي حي", "Live Concept Demo")}
              </span>
            )}
            <span className="inline-flex items-center rounded-full border border-white/25 bg-black/35 px-3.5 py-1 text-xs font-bold text-white">
              {L(project.category)}
            </span>
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            {L(project.title)}
          </h1>

          <div className="grid grid-cols-1 gap-6 border-t border-white/20 pt-6 sm:grid-cols-3">
            <div>
              <div className="text-xs text-white/65">{t("النوع", "Type")}</div>
              <div className="mt-1 text-sm font-bold text-white">{L(project.client)}</div>
            </div>
            <div>
              <div className="text-xs text-white/65">{t("التصنيف", "Category")}</div>
              <div className="mt-1 text-sm font-bold text-white">{L(project.category)}</div>
            </div>
            <div>
              <div className="text-xs text-white/65">{t("السنة", "Year")}</div>
              <div className="mt-1 font-[family-name:var(--font-jetbrains)] text-sm font-bold text-white">
                {project.year}
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-white/75">
            <span>{t("مرّر للأسفل لعرض التفاصيل", "Scroll down for full details")}</span>
            <ArrowDown className="size-3.5 text-[#34d399]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Problem, Build, Features, Tech */}
      <section className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)] py-14 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-black text-[var(--ink)] sm:text-4xl">
                {L(project.headline)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">
                {L(project.story)}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[var(--line)] bg-white p-6 dark:bg-[#131815]">
                <h3 className="text-base font-extrabold text-[var(--ink)]">
                  {t("المشكلة", "The problem")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                  {L(project.problem)}
                </p>
              </div>
              <div className="rounded-[24px] border border-[var(--line)] bg-white p-6 dark:bg-[#131815]">
                <h3 className="text-base font-extrabold text-[var(--ink)]">
                  {t("ما بنيناه", "What we built")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                  {L(project.build)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[24px] border border-[var(--line)] bg-white p-6 dark:bg-[#131815]">
              <h3 className="text-base font-extrabold text-[var(--ink)]">
                {t("أبرز المميزات", "Key features")}
              </h3>
              <ul className="mt-4 space-y-3">
                {project.features.map((f) => (
                  <li key={f.en} className="flex items-start gap-2.5 text-sm text-[var(--ink-2)]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--emerald)]" aria-hidden="true" />
                    <span>{L(f)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-[var(--line)] bg-white p-6 dark:bg-[#131815]">
              <h3 className="text-base font-extrabold text-[var(--ink)]">
                {t("التقنيات المستخدمة", "Technologies")}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    dir="ltr"
                    className="rounded-full border border-[var(--line)] bg-[var(--paper-2)] px-3 py-1 font-[family-name:var(--font-jetbrains)] text-xs font-semibold text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Screenshots */}
        <div className="mt-12 grid grid-cols-1 gap-6">
          {project.galleryImages.map((img, i) => (
            <div
              key={img}
              className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-[#08090C]"
            >
              <img
                src={img}
                alt={t(`لقطة ${i + 1} من ${L(project.title)}`, `Screenshot ${i + 1} of ${L(project.title)}`)}
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Conversion Banner + Next Project Card */}
      <section className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)] pb-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-[var(--line)] bg-white p-8 dark:bg-[#131815] lg:col-span-7">
            <h3 className="text-2xl font-black text-[var(--ink)] sm:text-3xl">
              {t(
                "هل تريد موقعًا أو نظامًا بالوضوح والترتيب نفسيهما؟",
                "Want a site or system built with the same clarity?"
              )}
            </h3>
            <div className="flex flex-wrap gap-3">
              <Link
                href={quoteHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--emerald)] px-6 py-2.5 text-sm font-bold text-[#062115] transition-opacity hover:opacity-90"
              >
                <span>{t("اطلب مشروعًا مشابهًا", "Request similar")}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--line-2)] px-6 py-2.5 text-sm font-bold text-[var(--ink)] transition-opacity hover:opacity-80"
              >
                <span>{t("جرّب الموقع", "Try live demo")}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#08090C] p-7 text-white lg:col-span-5"
          >
            <img
              src={nextProject.coverImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="relative z-10">
              <span className="text-xs text-white/75">{t("المشروع التالي", "Next project")}</span>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-xl font-bold">{L(nextProject.title)}</span>
                <ArrowUpRight className="size-5 shrink-0 text-[#34d399]" aria-hidden="true" />
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function CaseStudyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--paper)]" />}>
      <CaseStudyContent />
    </Suspense>
  );
}
