"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function QuoteRequestPage() {
  const { dir, dict } = useLanguage();
  const q = dict.quote;
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [projectType, setProjectType] = useState<"new" | "redesign">("new");
  const [offering, setOffering] = useState("");
  const [brandName, setBrandName] = useState("");
  const [service, setService] = useState("corporate");
  const [timeline, setTimeline] = useState("2-3w");
  const [bilingual, setBilingual] = useState(true);
  const [dualTheme, setDualTheme] = useState(true);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");

  const ArrowNext = dir === "rtl" ? ArrowLeft : ArrowRight;

  const progressPct = submitted ? 100 : step * 25;

  return (
    <main className="container-w py-14 md:py-20">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {q.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-70)] sm:text-base">
            {q.subtitle}
          </p>
        </div>

        {/* 4-Step Wizard Card */}
        <div className="border border-border bg-card p-6 sm:p-8">
          {/* Progress Header */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--ink-70)]">
              <span>
                {submitted ? q.submittedLabel : q.stepOf(step, 4)}
              </span>
              <span className="font-[family-name:var(--font-jetbrains)] text-primary">
                {progressPct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden bg-secondary">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <div className="flex size-12 items-center justify-center bg-primary/15 text-primary">
                <Check className="size-6" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {q.successTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-70)]">
                {q.successDesc}
              </p>
              <div className="mt-2 flex gap-3">
                <Button
                  nativeButton={false}
                  render={<Link href="/" />}
                  className="rounded-none"
                >
                  {q.backToHome}
                </Button>
              </div>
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
              {/* STEP 1 */}
              {step === 1 && (
                <>
                  <div>
                    <label className="mb-3 block text-sm font-bold text-foreground">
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
                          onClick={() => setProjectType(opt.id)}
                          className={cn(
                            "border p-4 text-start text-sm font-bold transition-colors",
                            projectType === opt.id
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background text-[var(--ink-70)] hover:border-primary/40"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-foreground">
                      {q.offeringLabel}
                    </label>
                    <Input
                      required
                      value={offering}
                      onChange={(e) => setOffering(e.target.value)}
                      placeholder={q.offeringPlaceholder}
                      className="rounded-none bg-background"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-foreground">
                      {q.brandLabel}
                    </label>
                    <Input
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder={q.brandPlaceholder}
                      className="rounded-none bg-background"
                    />
                  </div>
                </>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div>
                  <label className="mb-3 block text-sm font-bold text-foreground">
                    {q.serviceLabel}
                  </label>
                  <div className="flex flex-col gap-2.5">
                    {q.services.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setService(opt.id)}
                        className={cn(
                          "flex items-center justify-between border px-4 py-3 text-sm font-bold transition-colors",
                          service === opt.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background text-[var(--ink-70)] hover:border-primary/40"
                        )}
                      >
                        <span>{opt.label}</span>
                        {service === opt.id && <Check className="size-4 text-primary" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="mb-3 block text-sm font-bold text-foreground">
                      {q.timelineLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {q.timelines.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTimeline(opt.id)}
                          className={cn(
                            "border py-3 text-xs font-bold transition-colors",
                            timeline === opt.id
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background text-[var(--ink-70)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-bold text-foreground">
                      {q.interfaceLabel}
                    </label>
                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => setBilingual((v) => !v)}
                        className={cn(
                          "flex items-center justify-between border px-4 py-3 text-sm font-medium",
                          bilingual
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background text-[var(--ink-70)]"
                        )}
                      >
                        <span>{q.bilingualOption}</span>
                        {bilingual && <Check className="size-4 text-primary" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDualTheme((v) => !v)}
                        className={cn(
                          "flex items-center justify-between border px-4 py-3 text-sm font-medium",
                          dualTheme
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background text-[var(--ink-70)]"
                        )}
                      >
                        <span>{q.dualThemeOption}</span>
                        {dualTheme && <Check className="size-4 text-primary" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-foreground">
                      {q.fullNameLabel}
                    </label>
                    <Input
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={q.fullNamePlaceholder}
                      className="rounded-none bg-background"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold text-foreground">
                      {q.contactLabel}
                    </label>
                    <Input
                      required
                      dir="ltr"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={q.contactPlaceholder}
                      className="rounded-none bg-background"
                    />
                  </div>
                </div>
              )}

              {/* Wizard Navigation */}
              <div className="flex items-center justify-between border-t border-border pt-5">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep((s) => s - 1)}
                    className="rounded-none"
                  >
                    {q.back}
                  </Button>
                ) : (
                  <span />
                )}

                <Button type="submit" className="rounded-none px-6 gap-2 font-bold">
                  <span>
                    {step === 4 ? q.submit : q.next}
                  </span>
                  <ArrowNext className="size-4" />
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
