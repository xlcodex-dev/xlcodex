"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ArrowLeft, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/xlcodex-data";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const VALID_SERVICES = new Set(["corporate", "ecommerce", "clinic", "custom", "branding"]);

function QuoteRequestForm() {
  const { locale, dir, dict } = useLanguage();
  const q = dict.quote;
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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

  const optionCls = (selected: boolean) =>
    cn(
      "h-auto min-h-[52px] w-full justify-start rounded-2xl border p-4 text-start text-sm font-semibold whitespace-normal transition-all",
      selected
        ? "border-[var(--emerald)] bg-[var(--mint-soft)] text-[var(--ink)] hover:bg-[var(--mint-soft)] dark:text-[#f1f4f2]"
        : "border-[var(--line-2)] bg-[var(--paper)] text-[var(--ink-2)] hover:border-[var(--emerald)]/60 hover:bg-[var(--paper)] dark:bg-[#0f1411] dark:text-[#c4cec8]"
    );

  const inputCls =
    "min-h-[48px] rounded-2xl border-[var(--line-2)] bg-white px-4 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-3)] focus-visible:border-[var(--emerald)] focus-visible:ring-[var(--emerald)]/25 dark:bg-[#0f1411] dark:text-[#f1f4f2] dark:placeholder:text-[#8b9891]";

  return (
    <main className="mx-auto w-full max-w-[1280px] px-[clamp(16px,4vw,44px)] py-12 md:py-20">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-8 flex flex-col gap-3">
          {matchedProject && (
            <Badge
              variant="outline"
              className="w-fit border-[var(--emerald)]/40 bg-[var(--mint-soft)] px-3 py-1 text-xs font-semibold text-[var(--emerald-deep)]"
            >
              {matchedProject.title[locale]}
            </Badge>
          )}
          <h1 className="text-3xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
            {q.title}
          </h1>
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-base">
            {q.subtitle}
          </p>
        </div>

        <Card className="gap-0 rounded-[28px] border border-[var(--line)] bg-white py-0 shadow-[var(--shadow-soft)] ring-0 dark:bg-[#131815]">
          <CardHeader className="gap-3 px-6 pt-6 pb-4 sm:px-8 sm:pt-8">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--ink-2)]">
              <span>{submitted ? q.submittedLabel : q.stepOf(step, 4)}</span>
              <span className="font-[family-name:var(--font-jetbrains)] text-[var(--emerald-deep)]">
                {progressPct}%
              </span>
            </div>
            <Progress
              value={progressPct}
              className="w-full [&_[data-slot=progress-indicator]]:bg-[var(--emerald)] [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-[var(--paper-2)]"
            />
          </CardHeader>

          {submitted ? (
            <CardContent className="flex flex-col items-start gap-4 px-6 pt-2 pb-8 sm:px-8">
              <div className="grid size-12 place-items-center rounded-full bg-[var(--emerald)] text-[#062115]">
                <Check className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-black text-[var(--ink)]">{q.successTitle}</h2>
              <p className="text-sm leading-relaxed text-[var(--ink-2)]">{q.successDesc}</p>
              <div className="mt-2 w-full rounded-2xl border border-[var(--emerald)]/30 bg-[var(--mint-soft)] p-5">
                <h3 className="text-base font-bold text-[var(--ink)] dark:text-[#f1f4f2]">
                  {dict.booking.quotePromptTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">
                  {dict.booking.quotePromptDesc}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    nativeButton={false}
                    render={
                      <Link
                        href={(() => {
                          const params = new URLSearchParams();
                          if (contactName.trim()) params.set("name", contactName.trim());
                          if (contactEmail.trim() && contactEmail.includes("@")) {
                            params.set("email", contactEmail.trim());
                          }
                          if (offering.trim()) params.set("notes", offering.trim());
                          const qs = params.toString();
                          return qs ? `/book?${qs}` : "/book";
                        })()}
                      />
                    }
                    className="min-h-[48px] rounded-full bg-[var(--emerald)] px-6 text-sm font-bold text-[#062115] hover:bg-[var(--emerald)]/90"
                  >
                    {dict.booking.quotePromptYes}
                    <ArrowNext className="size-4" aria-hidden="true" />
                  </Button>
                  <Button
                    nativeButton={false}
                    variant="outline"
                    render={<Link href="/" />}
                    className="min-h-[48px] rounded-full border-[var(--line-2)] bg-white px-6 text-sm font-semibold text-[var(--ink)] dark:bg-[#0f1411] dark:text-[#f1f4f2]"
                  >
                    {dict.booking.quotePromptNo}
                  </Button>
                </div>
              </div>
            </CardContent>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (step < 4) {
                  setStep((s) => s + 1);
                  return;
                }

                if (isSubmitting) return;
                setIsSubmitting(true);
                setSubmitError(null);

                try {
                  const res = await fetch("/api/quote", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      projectType,
                      offering,
                      brandName,
                      service,
                      timeline,
                      bilingual,
                      dualTheme,
                      contactName,
                      contactEmail,
                      matchedProjectSlug: matchedProject?.slug ?? "",
                      matchedProjectTitle: matchedProject
                        ? matchedProject.title[locale]
                        : "",
                      locale,
                    }),
                  });

                  if (!res.ok) {
                    const data = (await res.json().catch(() => null)) as {
                      error?: string;
                    } | null;
                    setSubmitError(data?.error || q.submitError);
                    return;
                  }

                  setSubmitted(true);
                } catch {
                  setSubmitError(q.submitError);
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              <CardContent className="flex flex-col gap-6 px-6 pb-6 sm:px-8">
                {step === 1 && (
                  <>
                    <div className="flex flex-col gap-3">
                      <Label className="text-sm font-bold text-[var(--ink)]">
                        {q.projectStage}
                      </Label>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {(
                          [
                            { id: "new", label: q.stageNew },
                            { id: "redesign", label: q.stageRedesign },
                          ] as const
                        ).map((opt) => (
                          <Button
                            key={opt.id}
                            type="button"
                            variant="outline"
                            aria-pressed={projectType === opt.id}
                            onClick={() => setProjectType(opt.id)}
                            className={optionCls(projectType === opt.id)}
                          >
                            {opt.label}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label htmlFor="quote-offering" className="text-sm font-bold text-[var(--ink)]">
                        {q.offeringLabel}
                      </Label>
                      <Input
                        id="quote-offering"
                        required
                        value={offering}
                        onChange={(e) => setOffering(e.target.value)}
                        placeholder={q.offeringPlaceholder}
                        className={inputCls}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label htmlFor="quote-brand" className="text-sm font-bold text-[var(--ink)]">
                        {q.brandLabel}
                      </Label>
                      <Input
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
                  <div className="flex flex-col gap-3">
                    <Label className="text-sm font-bold text-[var(--ink)]">
                      {q.serviceLabel}
                    </Label>
                    <div className="flex flex-col gap-2.5">
                      {q.services.map((opt) => (
                        <Button
                          key={opt.id}
                          type="button"
                          variant="outline"
                          aria-pressed={service === opt.id}
                          onClick={() => setService(opt.id)}
                          className={cn(optionCls(service === opt.id), "justify-between")}
                        >
                          <span>{opt.label}</span>
                          {service === opt.id && (
                            <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                      <Label className="text-sm font-bold text-[var(--ink)]">
                        {q.timelineLabel}
                      </Label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {q.timelines.map((opt) => (
                          <Button
                            key={opt.id}
                            type="button"
                            variant="outline"
                            aria-pressed={timeline === opt.id}
                            onClick={() => setTimeline(opt.id)}
                            className={cn(optionCls(timeline === opt.id), "justify-center text-center text-xs sm:text-sm")}
                          >
                            {opt.label}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Label className="text-sm font-bold text-[var(--ink)]">
                        {q.interfaceLabel}
                      </Label>
                      <div className="flex flex-col gap-2.5">
                        <Button
                          type="button"
                          variant="outline"
                          aria-pressed={bilingual}
                          onClick={() => setBilingual((v) => !v)}
                          className={cn(optionCls(bilingual), "justify-between")}
                        >
                          <span>{q.bilingualOption}</span>
                          {bilingual && <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          aria-pressed={dualTheme}
                          onClick={() => setDualTheme((v) => !v)}
                          className={cn(optionCls(dualTheme), "justify-between")}
                        >
                          <span>{q.dualThemeOption}</span>
                          {dualTheme && <Check className="size-4 shrink-0 text-[var(--emerald-deep)]" aria-hidden="true" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="quote-name" className="text-sm font-bold text-[var(--ink)]">
                        {q.fullNameLabel}
                      </Label>
                      <Input
                        id="quote-name"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={q.fullNamePlaceholder}
                        className={inputCls}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="quote-contact" className="text-sm font-bold text-[var(--ink)]">
                        {q.contactLabel}
                      </Label>
                      <Input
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

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}
              </CardContent>

              <Separator className="bg-[var(--line)]" />

              <CardFooter className="flex items-center justify-between gap-3 rounded-b-[28px] border-t-0 bg-transparent px-6 py-5 sm:px-8">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    onClick={() => {
                      setSubmitError(null);
                      setStep((s) => s - 1);
                    }}
                    className="min-h-[48px] rounded-full border-[var(--line-2)] px-6 text-sm font-bold text-[var(--ink)] hover:bg-[var(--paper-2)]"
                  >
                    {q.back}
                  </Button>
                ) : (
                  <span />
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] gap-2 rounded-full bg-[var(--emerald)] px-7 text-sm font-bold text-[#062115] hover:bg-[var(--emerald)]/90"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      <span>{q.submitting}</span>
                    </>
                  ) : (
                    <>
                      <span>{step === 4 ? q.submit : q.next}</span>
                      <ArrowNext className="size-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          )}
        </Card>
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
