"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  Check,
  Clock,
  Globe,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface TimeSlot {
  start: string;
  end: string;
  label: string;
}

interface SlotsResponse {
  configured?: boolean;
  date?: string;
  timezone?: string;
  durationMinutes?: number;
  availableDates?: string[];
  slots?: TimeSlot[];
  error?: string;
}

interface BookingResult {
  start: string;
  end: string;
  timeZone: string;
  durationMinutes: number;
  meetingLink?: string;
}

function formatDayChip(dateStr: string, locale: "ar" | "en") {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const loc = locale === "ar" ? "ar-EG" : "en-US";
  return {
    weekday: new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" }).format(dt),
    day: new Intl.DateTimeFormat(loc, { day: "numeric", timeZone: "UTC" }).format(dt),
    month: new Intl.DateTimeFormat(loc, { month: "short", timeZone: "UTC" }).format(dt),
  };
}

function formatFullDateTime(iso: string, timeZone: string, locale: "ar" | "en") {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatSlotLabel(iso: string, timeZone: string, locale: "ar" | "en") {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function BookPageContent() {
  const { locale, dict } = useLanguage();
  const b = dict.booking;
  const searchParams = useSearchParams();

  const [configured, setConfigured] = useState<boolean>(true);
  const [timezone, setTimezone] = useState<string>("Africa/Cairo");
  const [durationMinutes, setDurationMinutes] = useState<number>(30);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const [loadingDates, setLoadingDates] = useState<boolean>(true);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [name, setName] = useState(() => searchParams.get("name")?.trim() ?? "");
  const [email, setEmail] = useState(() => searchParams.get("email")?.trim() ?? "");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState(() => searchParams.get("notes")?.trim() ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<BookingResult | null>(null);

  const inputCls =
    "min-h-[48px] rounded-2xl border-[var(--line-2)] bg-white px-4 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-3)] focus-visible:border-[var(--emerald)] focus-visible:ring-[var(--emerald)]/25 dark:bg-[#0f1411] dark:text-[#f1f4f2] dark:placeholder:text-[#8b9891]";

  const fetchSlotsForDate = useCallback(
    async (dateStr: string) => {
      setLoadingSlots(true);
      setLoadError(null);
      setSelectedSlot(null);
      try {
        const res = await fetch(`/api/booking/slots?date=${encodeURIComponent(dateStr)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as SlotsResponse;

        if (data.timezone) setTimezone(data.timezone);
        if (data.durationMinutes) setDurationMinutes(data.durationMinutes);
        if (data.availableDates) setAvailableDates(data.availableDates);

        if (res.status === 503 || data.configured === false) {
          setConfigured(false);
          setSlots([]);
          return;
        }

        if (!res.ok) {
          setLoadError(data.error || b.errorLoad);
          setSlots([]);
          return;
        }

        setConfigured(true);
        setSlots(data.slots ?? []);
      } catch {
        setLoadError(b.errorLoad);
        setSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    },
    [b.errorLoad]
  );

  const fetchInitialDates = useCallback(async () => {
    setLoadingDates(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/booking/slots", { cache: "no-store" });
      const data = (await res.json()) as SlotsResponse;

      if (data.timezone) setTimezone(data.timezone);
      if (data.durationMinutes) setDurationMinutes(data.durationMinutes);

      const dates = data.availableDates ?? [];
      setAvailableDates(dates);

      if (res.status === 503 || data.configured === false) {
        setConfigured(false);
        setLoadingDates(false);
        return;
      }

      if (!res.ok) {
        setLoadError(data.error || b.errorLoad);
        setLoadingDates(false);
        return;
      }

      setConfigured(true);
      if (dates.length > 0) {
        const firstDate = dates[0];
        setSelectedDate(firstDate);
        setLoadingDates(false);
        await fetchSlotsForDate(firstDate);
      } else {
        setLoadingDates(false);
      }
    } catch {
      setLoadError(b.errorLoad);
      setLoadingDates(false);
    }
  }, [b.errorLoad, fetchSlotsForDate]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/booking/slots", { cache: "no-store" });
        const data = (await res.json()) as SlotsResponse;
        if (cancelled) return;

        if (data.timezone) setTimezone(data.timezone);
        if (data.durationMinutes) setDurationMinutes(data.durationMinutes);

        const dates = data.availableDates ?? [];
        setAvailableDates(dates);

        if (res.status === 503 || data.configured === false) {
          setConfigured(false);
          setLoadingDates(false);
          return;
        }

        if (!res.ok) {
          setLoadError(data.error || b.errorLoad);
          setLoadingDates(false);
          return;
        }

        setConfigured(true);
        if (dates.length > 0) {
          const firstDate = dates[0];
          setSelectedDate(firstDate);
          setLoadingDates(false);
          await fetchSlotsForDate(firstDate);
        } else {
          setLoadingDates(false);
        }
      } catch {
        if (!cancelled) {
          setLoadError(b.errorLoad);
          setLoadingDates(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [b.errorLoad, fetchSlotsForDate]);

  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    setSubmitError(null);
    void fetchSlotsForDate(dateStr);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSlot || !name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          start: selectedSlot.start,
          locale,
        }),
      });
      const data = (await res.json()) as Partial<BookingResult> & {
        success?: boolean;
        error?: string;
      };

      if (!res.ok || !data.success || !data.start || !data.end) {
        setSubmitError(data.error || b.submitError);
        if (res.status === 409 && selectedDate) {
          void fetchSlotsForDate(selectedDate);
        }
        return;
      }

      setConfirmed({
        start: data.start,
        end: data.end,
        timeZone: data.timeZone || timezone,
        durationMinutes: data.durationMinutes || durationMinutes,
        meetingLink: data.meetingLink,
      });
    } catch {
      setSubmitError(b.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = Boolean(selectedSlot && name.trim() && email.trim() && !isSubmitting);

  return (
    <main className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-[820px]">
        <div className="mb-8 flex flex-col gap-4">
          <Badge
            variant="outline"
            className="w-fit border-[var(--emerald)]/40 bg-[var(--mint-soft)] px-3 py-1 text-xs font-semibold text-[var(--emerald-deep)]"
          >
            {b.badge}
          </Badge>
          <h1 className="text-3xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
            {b.title}
          </h1>
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-base">
            {b.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--ink-2)] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-[var(--emerald-deep)]" aria-hidden="true" />
              {b.durationLabel(durationMinutes)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="size-4 text-[var(--emerald-deep)]" aria-hidden="true" />
              {b.timezoneLabel}: {timezone}
            </span>
          </div>
        </div>

        <Card className="gap-0 rounded-[28px] border border-[var(--line)] bg-white py-0 shadow-[var(--shadow-soft)] ring-0 dark:bg-[#131815]">
          {confirmed ? (
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:p-8">
              <div className="grid size-12 place-items-center rounded-full bg-[var(--emerald)] text-[#062115]">
                <Check className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-black text-[var(--ink)]">{b.successTitle}</h2>
              <p className="text-sm leading-relaxed text-[var(--ink-2)]">{b.successDesc}</p>

              <div className="w-full rounded-2xl border border-[var(--emerald)]/30 bg-[var(--mint-soft)] p-4">
                <div className="text-xs font-semibold text-[var(--emerald-deep)]">
                  {b.selectedSummary}
                </div>
                <div className="mt-1 text-base font-bold text-[var(--ink)] dark:text-[#f1f4f2]">
                  {formatFullDateTime(confirmed.start, confirmed.timeZone, locale)}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--ink-2)]">
                  {confirmed.timeZone} · {b.durationLabel(confirmed.durationMinutes)}
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-3">
                <Button
                  nativeButton={false}
                  render={<Link href="/" />}
                  className="min-h-[48px] rounded-full bg-[var(--emerald)] px-6 text-sm font-bold text-[#062115] hover:bg-[var(--emerald)]/90"
                >
                  {b.backToHome}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setConfirmed(null);
                    setSelectedSlot(null);
                    setNotes("");
                    if (selectedDate) void fetchSlotsForDate(selectedDate);
                  }}
                  className="min-h-[48px] rounded-full border-[var(--line-2)] px-6 text-sm font-semibold text-[var(--ink)]"
                >
                  {b.bookAnother}
                </Button>
              </div>
            </CardContent>
          ) : !configured ? (
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:p-8">
              <div className="grid size-12 place-items-center rounded-full bg-[var(--paper-2)] text-[var(--ink-2)]">
                <Calendar className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[var(--ink)]">{b.notConfiguredTitle}</h2>
              <p className="max-w-[56ch] text-sm leading-relaxed text-[var(--ink-2)]">
                {b.notConfiguredDesc}
              </p>
              <Button
                nativeButton={false}
                render={<Link href="/quote/request" />}
                className="min-h-[48px] rounded-full bg-[var(--emerald)] px-6 text-sm font-bold text-[#062115] hover:bg-[var(--emerald)]/90"
              >
                {dict.footer.requestQuote}
              </Button>
            </CardContent>
          ) : (
            <form onSubmit={handleSubmit}>
              <CardHeader className="gap-4 px-6 pt-6 pb-4 sm:px-8 sm:pt-8">
                <h2 className="text-base font-bold text-[var(--ink)]">{b.stepDate}</h2>

                {loadingDates ? (
                  <div className="flex items-center gap-2 py-4 text-sm text-[var(--ink-2)]">
                    <Loader2 className="size-4 animate-spin text-[var(--emerald-deep)]" aria-hidden="true" />
                    <span>{b.loadingDates}</span>
                  </div>
                ) : availableDates.length === 0 ? (
                  <p className="rounded-2xl border border-[var(--line-2)] bg-[var(--paper)] p-4 text-sm text-[var(--ink-2)] dark:bg-[#0f1411]">
                    {b.noDates}
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {availableDates.map((dateStr) => {
                      const chip = formatDayChip(dateStr, locale);
                      const isSelected = selectedDate === dateStr;
                      return (
                        <button
                          key={dateStr}
                          type="button"
                          onClick={() => handleSelectDate(dateStr)}
                          className={cn(
                            "flex min-h-[72px] flex-col items-center justify-center gap-0.5 rounded-2xl border px-2 py-3 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald)]",
                            isSelected
                              ? "border-[var(--emerald)] bg-[var(--mint-soft)] text-[var(--ink)] dark:text-[#f1f4f2]"
                              : "border-[var(--line-2)] bg-[var(--paper)] text-[var(--ink-2)] hover:border-[var(--emerald)]/60 dark:bg-[#0f1411] dark:text-[#c4cec8]"
                          )}
                        >
                          <span className="text-[11px] font-semibold opacity-80">
                            {chip.weekday}
                          </span>
                          <span className="text-lg font-black leading-none">{chip.day}</span>
                          <span className="text-[11px] font-medium opacity-80">{chip.month}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </CardHeader>

              <Separator className="bg-[var(--line)]" />

              <CardContent className="flex flex-col gap-4 px-6 py-6 sm:px-8">
                <h2 className="text-base font-bold text-[var(--ink)]">{b.stepTime}</h2>

                {loadError ? (
                  <div className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
                    <div className="flex items-center gap-2 font-medium">
                      <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                      <span>{loadError}</span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        selectedDate
                          ? void fetchSlotsForDate(selectedDate)
                          : void fetchInitialDates()
                      }
                      className="min-h-[40px] rounded-full border-red-300 px-4 text-xs font-semibold text-red-900 dark:border-red-800 dark:text-red-100"
                    >
                      <RefreshCw className="size-3.5" aria-hidden="true" />
                      {b.retry}
                    </Button>
                  </div>
                ) : !selectedDate ? (
                  <p className="text-sm text-[var(--ink-2)]">{b.selectDatePrompt}</p>
                ) : loadingSlots ? (
                  <div className="flex items-center gap-2 py-4 text-sm text-[var(--ink-2)]">
                    <Loader2 className="size-4 animate-spin text-[var(--emerald-deep)]" aria-hidden="true" />
                    <span>{b.loadingSlots}</span>
                  </div>
                ) : slots.length === 0 ? (
                  <p className="rounded-2xl border border-[var(--line-2)] bg-[var(--paper)] p-4 text-sm text-[var(--ink-2)] dark:bg-[#0f1411]">
                    {b.noSlots}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {slots.map((slot) => {
                      const isSelected = selectedSlot?.start === slot.start;
                      return (
                        <button
                          key={slot.start}
                          type="button"
                          onClick={() => {
                            setSelectedSlot(slot);
                            setSubmitError(null);
                          }}
                          className={cn(
                            "min-h-[48px] rounded-2xl border px-3 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald)]",
                            isSelected
                              ? "border-[var(--emerald)] bg-[var(--emerald)] text-[#062115]"
                              : "border-[var(--line-2)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--emerald)]/60 dark:bg-[#0f1411] dark:text-[#f1f4f2]"
                          )}
                        >
                          {formatSlotLabel(slot.start, timezone, locale)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </CardContent>

              <Separator className="bg-[var(--line)]" />

              <CardContent className="flex flex-col gap-4 px-6 py-6 sm:px-8">
                <h2 className="text-base font-bold text-[var(--ink)]">{b.stepDetails}</h2>

                {selectedSlot && (
                  <div className="rounded-2xl border border-[var(--emerald)]/30 bg-[var(--mint-soft)] px-4 py-3 text-sm font-semibold text-[var(--ink)] dark:text-[#f1f4f2]">
                    {b.selectedSummary}:{" "}
                    <span className="font-bold text-[var(--emerald-deep)]">
                      {formatFullDateTime(selectedSlot.start, timezone, locale)}
                    </span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="booking-name" className="text-sm font-semibold text-[var(--ink)]">
                      {b.nameLabel} *
                    </Label>
                    <Input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={b.namePlaceholder}
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="booking-email" className="text-sm font-semibold text-[var(--ink)]">
                      {b.emailLabel} *
                    </Label>
                    <Input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={b.emailPlaceholder}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="booking-phone" className="text-sm font-semibold text-[var(--ink)]">
                    {b.phoneLabel}
                  </Label>
                  <Input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={b.phonePlaceholder}
                    className={inputCls}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="booking-notes" className="text-sm font-semibold text-[var(--ink)]">
                    {b.notesLabel}
                  </Label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={b.notesPlaceholder}
                    className={cn(
                      "w-full rounded-2xl border border-[var(--line-2)] bg-white px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-3)] focus-visible:border-[var(--emerald)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald)]/25 dark:bg-[#0f1411] dark:text-[#f1f4f2] dark:placeholder:text-[#8b9891]"
                    )}
                  />
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="min-h-[48px] w-full rounded-full bg-[var(--emerald)] px-8 text-sm font-bold text-[#062115] hover:bg-[var(--emerald)]/90 disabled:opacity-50 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        {b.submitting}
                      </>
                    ) : (
                      b.submit
                    )}
                  </Button>
                </div>
              </CardContent>
            </form>
          )}
        </Card>
      </div>
    </main>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={null}>
      <BookPageContent />
    </Suspense>
  );
}
