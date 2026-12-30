"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";

function CaseStudyContent() {
  const params = useParams<{ slug: string }>();
  const { locale, dir, t } = useLanguage();

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === params.slug);
  const project =
    PORTFOLIO_PROJECTS[currentIdx !== -1 ? currentIdx : 0];
  const nextProject =
    PORTFOLIO_PROJECTS[((currentIdx !== -1 ? currentIdx : 0) + 1) % PORTFOLIO_PROJECTS.length];

  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <main className="w-full">
      {/* Minimal Subpage Top Strip */}
      <div className="border-b border-border bg-card">
        <div className="container-w flex h-14 items-center justify-between text-xs font-semibold">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-foreground transition-opacity hover:opacity-65"
          >
            <BackArrow className="size-4" />
            <span>{t("العودة إلى الأعمال", "Back to Works")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-foreground transition-opacity hover:opacity-75"
              >
                <span>{t("معاينة حية", "Live Preview")}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <Link
              href="/quote/request"
              className="rounded-full bg-primary px-4 py-1.5 text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("نصنع لك مشروعك؟", "Start a Project?")}
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Bleed Dark Hero Cover */}
      <section className="relative flex min-h-[72vh] flex-col justify-end overflow-hidden bg-[#08090C] py-14 text-white">
        <img
          src={project.coverImage}
          alt={locale === "ar" ? project.title.ar : project.title.en}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/45 to-black/30" />

        <div className="container-w relative z-10 flex flex-col gap-10">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {locale === "ar" ? project.title.ar : project.title.en}
          </h1>

          {/* 3 Metadata Columns */}
          <div className="grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div>
              <div className="text-xs text-white/50">{t("العميل", "Client")}</div>
              <div className="mt-1 text-sm font-bold">
                {locale === "ar" ? project.client.ar : project.client.en}
              </div>
            </div>
            <div>
              <div className="text-xs text-white/50">{t("التصنيف", "Category")}</div>
              <div className="mt-1 text-sm font-bold">
                {locale === "ar" ? project.category.ar : project.category.en}
              </div>
            </div>
            <div>
              <div className="text-xs text-white/50">{t("سنة الإنجاز", "Year")}</div>
              <div className="mt-1 font-[family-name:var(--font-jetbrains)] text-sm font-bold">
                {project.year}
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-white/65">
            <span>{t("اسحب للأسفل لمتابعة القصة", "Scroll down to read the story")}</span>
            <ArrowDown className="size-3.5 text-[#4ADE80]" />
          </div>
        </div>
      </section>

      {/* Editorial Narrative & Metrics */}
      <section className="container-w py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {locale === "ar" ? project.headline.ar : project.headline.en}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-70)] sm:text-lg">
              {locale === "ar" ? project.story.ar : project.story.en}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-5">
            {project.metrics.map((m) => (
              <div key={m.label.en} className="border border-border bg-card p-5">
                <div className="font-[family-name:var(--font-jetbrains)] text-2xl font-bold text-primary">
                  {m.value}
                </div>
                <div className="mt-1 text-xs text-[var(--ink-70)]">
                  {locale === "ar" ? m.label.ar : m.label.en}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase Stack */}
        <div className="mt-14 flex flex-col gap-6">
          {project.galleryImages.map((img, i) => (
            <div key={i} className="h-[340px] w-full overflow-hidden bg-[#08090C] sm:h-[520px]">
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Conversion Banner + Next Project Card */}
      <section className="container-w pb-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 border border-border bg-card p-8 lg:col-span-7">
            <h3 className="text-2xl font-bold text-foreground sm:text-4xl">
              {t(
                "نصنع لك موقعاً أو نظاماً بنفس الجودة والوضوح؟",
                "Ready to build your product with the same clarity?"
              )}
            </h3>
            <Link
              href="/quote/request"
              className="inline-flex w-fit items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{t("تواصل معنا", "Start a Project")}</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden bg-[#08090C] p-7 text-white lg:col-span-5"
          >
            <img
              src={nextProject.coverImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative z-10">
              <span className="text-xs text-white/65">{t("المشروع التالي", "Next Project")}</span>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-xl font-bold">
                  {locale === "ar" ? nextProject.title.ar : nextProject.title.en}
                </span>
                <ArrowUpRight className="size-5 text-[#4ADE80]" />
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
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CaseStudyContent />
    </Suspense>
  );
}
