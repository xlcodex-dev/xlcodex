"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const VALID_SERVICES = new Set(["corporate", "ecommerce", "clinic", "custom", "branding"]);

function QuoteRequestForm() {
  const { locale, dir, dict } = useLanguage();
  const q = dict.quote;
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const preService = searchParams.get("service");
  const preProject = searchParams.get("project");
  const initialService = preService && VALID_SERVICES.has(preService) ? preService : "corporate";
  const matchedProject = preProject
    ? PORTFOLIO_PROJECTS.find((p) => p.slug === preProject)
    : undefined;
  const initialOffering = matchedProject
    ? locale === "ar"
      ? `مشروع مشابه لنموذج: ${matchedProject.title.ar}`
      : `Project similar to: ${matchedProject.title.en}`
    : "";

  const [projectType, setProjectType] = useState<"new" | "redesign">("new");
  const [offering, setOffering] = useState(initialOffering);
  const [brandName, setBrandName] = useState("");
  const [service, setService] = useState(initialService);
  const [timeline, setTimeline] = useState("2-3w");
  const [bilingual, setBilingual] = useState(true);
  const [dualTheme, setDualTheme] = useState(true);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");

  const ArrowNext = dir === "rtl" ? ArrowLeft : ArrowRight;
  const progressPct = submitted ? 100 : step * 25;

  const inputCls =
    "w-full min-h-[48px] rounded-[14px] border border-[var(--line-2)] bg-white px-4 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-[border-color,box-shadow] focus:border-[var(--emerald)] focus:ring-2 focus:ring-[var(--emerald)]/25 dark:bg-[#0f1411] dark:text-[#f1f4f2] dark:placeholder:text-[#8b9891]";

  const optionCls = (selected: boolean) =>
    cn(
      "min-h-[50px] rounded-[14px] border p-4 text-start text-sm font-bold transition-[border-color,background-color,color]",
      selected
        ? "border-[var(--emerald)] bg-[var(--mint-soft)] text-[var(--ink)] dark:text-[#f1f4f2]"
        : "border-[var(--line-2)] bg-[var(--paper)] text-[var(--ink-2)] hover:border-[var(--emerald)]/60 dark:bg-[#0f1411] dark:text-[#c4cec8]"
    );

  return (
    <main className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)] py-12 md:py-20">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
            {q.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-base">
            {q.subtitle}
          </p>
        </div>

        <div className="rounded-[28px] border border-[var(--line)] bg-white p-6 shadow-[var(--shadow-soft)] dark:bg-[#131815] sm:p-8">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-[var(--ink-2)]">
              <span>{submitted ? q.submittedLabel : q.stepOf(step, 4)}</span>
              <span className="font-[family-name:var(--font-jetbrains)] text-[var(--emerald-deep)]">
                {progressPct}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--paper-2)]">
              <div
                className="h-full rounded-full bg-[var(--emerald)] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <div className="grid size-12 place-items-center rounded-full bg-[var(--emerald)] text-[#062115]">
                <Check className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-black text-[var(--ink)]">{q.successTitle}</h2>
              <p className="text-sm leading-relaxed text-[var(--ink-2)]">{q.successDesc}</p>
              <Link
                href="/"
                className="mt-2 inline-flex min-h-[48px] items-center rounded-full bg-[var(--emerald)] px-6 text-sm font-bold text-[#062115] transition-opacity hover:opacity-90"
              >
                {q.backToHome}
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step < 4) {
                  setStep((s) => s + 1);
                } else {
                  setSubmitted(true);
                }
              }}
              className="flex flex-col gap-6"
            >
              {step === 1 && (
                <>
                  <div>
                    <label className="mb-3 block text-sm font-bold text-[var(--ink)]">
                      {q.projectStage}
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(
                        [
                          { id: "new", label: q.stageNew },
                          { id: "redesign", label: q.stageRedesign },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={projectType === opt.id}
                          onClick={() => setProjectType(opt.id)}
                          className={optionCls(projectType === opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-offering" className="mb-2 block text-sm font-bold text-[var(--ink)]">
                      {q.offeringLabel}
                    </label>
                    <input
                      id="quote-offering"
                      required
                      value={offering}
                      onChange={(e) => setOffering(e.target.value)}
                      placeholder={q.offeringPlaceholder}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-brand" className="mb-2 block text-sm font-bold text-[var(--ink)]">
                      {q.brandLabel}
                    </label>
                    <input
                      id="quote-brand"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder={q.brandPlaceholder}
                      className={inputCls}
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <div>
                  <label className="mb-3 block text-sm font-bold text-[var(--ink)]">
                    {q.serviceLabel}
                  </label>
                  <div className="flex flex-col gap-2.5">
                    {q.services.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={service === opt.id}
                        onClick={() => setService(opt.id)}
                        className={cn(optionCls(service === opt.id), "flex items-center justify-between")}
                      >
                        <span>{opt.label}</span>
                        {service === opt.id && (
                          <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="mb-3 block text-sm font-bold text-[var(--ink)]">
                      {q.timelineLabel}
                    </label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {q.timelines.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={timeline === opt.id}
                          onClick={() => setTimeline(opt.id)}
                          className={cn(optionCls(timeline === opt.id), "text-center text-xs sm:text-sm")}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-bold text-[var(--ink)]">
                      {q.interfaceLabel}
                    </label>
                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        aria-pressed={bilingual}
                        onClick={() => setBilingual((v) => !v)}
                        className={cn(optionCls(bilingual), "flex items-center justify-between")}
                      >
                        <span>{q.bilingualOption}</span>
                        {bilingual && <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />}
                      </button>
                      <button
                        type="button"
                        aria-pressed={dualTheme}
                        onClick={() => setDualTheme((v) => !v)}
                        className={cn(optionCls(dualTheme), "flex items-center justify-between")}
                      >
                        <span>{q.dualThemeOption}</span>
                        {dualTheme && <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="quote-name" className="mb-2 block text-sm font-bold text-[var(--ink)]">
                      {q.fullNameLabel}
                    </label>
                    <input
                      id="quote-name"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={q.fullNamePlaceholder}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-contact" className="mb-2 block text-sm font-bold text-[var(--ink)]">
                      {q.contactLabel}
                    </label>
                    <input
                      id="quote-contact"
                      required
                      dir="ltr"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={q.contactPlaceholder}
                      className={inputCls}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--line-2)] px-6 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[var(--paper-2)]"
                  >
                    {q.back}
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--emerald)] px-7 text-sm font-bold text-[#062115] transition-opacity hover:opacity-90"
                >
                  <span>{step === 4 ? q.submit : q.next}</span>
                  <ArrowNext className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default function QuoteRequestPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--paper)]" />}>
      <QuoteRequestForm />
    </Suspense>
  );
}
