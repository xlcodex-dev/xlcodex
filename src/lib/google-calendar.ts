import crypto from "node:crypto";

export interface BookingConfig {
  calendarId: string;
  timeZone: string;
  durationMinutes: number;
  startHour: number;
  endHour: number;
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  workingDays: number[];
  minNoticeMinutes: number;
  daysAhead: number;
  meetingLink: string;
}

export interface TimeSlot {
  start: string;
  end: string;
  label: string;
}

const DEFAULT_WORKING_DAYS = [0, 1, 2, 3, 4]; // Sun–Thu

function parseWorkingDays(raw?: string): number[] {
  if (!raw) return DEFAULT_WORKING_DAYS;
  const parsed = raw
    .split(",")
    .map((part) => Number(part.trim()))
    .filter((num) => Number.isInteger(num) && num >= 0 && num <= 6);
  return parsed.length > 0 ? Array.from(new Set(parsed)) : DEFAULT_WORKING_DAYS;
}

export function getBookingConfig(): BookingConfig {
  const startHour = Number(process.env.BOOKING_START_HOUR || 10);
  const endHour = Number(process.env.BOOKING_END_HOUR || 18);
  const durationMinutes = Number(process.env.BOOKING_DURATION_MINUTES || 30);
  const minNoticeMinutes = Number(process.env.BOOKING_MIN_NOTICE_MINUTES || 60);
  const daysAhead = Number(process.env.BOOKING_DAYS_AHEAD || 14);

  return {
    calendarId: process.env.GOOGLE_CALENDAR_ID?.trim() || "primary",
    timeZone: process.env.BOOKING_TIMEZONE?.trim() || "Africa/Cairo",
    durationMinutes:
      Number.isFinite(durationMinutes) && durationMinutes >= 15 && durationMinutes <= 180
        ? durationMinutes
        : 30,
    startHour: Number.isFinite(startHour) && startHour >= 0 && startHour <= 23 ? startHour : 10,
    endHour: Number.isFinite(endHour) && endHour >= 1 && endHour <= 24 ? endHour : 18,
    workingDays: parseWorkingDays(process.env.BOOKING_WORKING_DAYS),
    minNoticeMinutes: Number.isFinite(minNoticeMinutes) && minNoticeMinutes >= 0 ? minNoticeMinutes : 60,
    daysAhead: Number.isFinite(daysAhead) && daysAhead >= 1 && daysAhead <= 60 ? daysAhead : 14,
    meetingLink: process.env.BOOKING_MEETING_LINK?.trim() || "",
  };
}

export function isGoogleCalendarConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
      process.env.GOOGLE_PRIVATE_KEY?.trim() &&
      process.env.GOOGLE_CALENDAR_ID?.trim()
  );
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function normalizePrivateKey(rawKey: string): string {
  return rawKey.trim().replace(/^["']|["']$/g, "").replace(/\\n/g, "\n");
}

let cachedToken: { accessToken: string; expiresAtMs: number } | null = null;

async function getAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAtMs > Date.now() + 60_000) {
    return cachedToken.accessToken;
  }

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !rawPrivateKey) {
    throw new Error("Google Calendar service account credentials are not configured.");
  }

  const privateKey = normalizePrivateKey(rawPrivateKey);
  const nowSec = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/calendar",
      aud: "https://oauth2.googleapis.com/token",
      exp: nowSec + 3600,
      iat: nowSec,
    })
  );

  const unsignedJwt = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to obtain Google OAuth token: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    accessToken: data.access_token,
    expiresAtMs: Date.now() + (data.expires_in - 60) * 1000,
  };

  return cachedToken.accessToken;
}

/**
 * Converts a local wall-clock date/time in `timeZone` into a UTC Date.
 */
export function zonedDateTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string
): Date {
  const approxUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const parts = formatter.formatToParts(new Date(approxUtcMs));
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = Number(part.value);
    }
  }
  const normalizedHour = map.hour === 24 ? 0 : map.hour;
  const localAsUtcMs = Date.UTC(
    map.year,
    map.month - 1,
    map.day,
    normalizedHour,
    map.minute,
    map.second,
    0
  );
  const offsetMs = localAsUtcMs - approxUtcMs;
  return new Date(approxUtcMs - offsetMs);
}

export function getTodayDateString(timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function getDayOfWeek(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function getAvailableDateStrings(config = getBookingConfig()): string[] {
  const todayStr = getTodayDateString(config.timeZone);
  const [y, m, d] = todayStr.split("-").map(Number);
  const dates: string[] = [];

  for (let i = 0; i < config.daysAhead; i++) {
    const dt = new Date(Date.UTC(y, m - 1, d + i));
    const dateStr = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(
      2,
      "0"
    )}-${String(dt.getUTCDate()).padStart(2, "0")}`;
    if (config.workingDays.includes(dt.getUTCDay())) {
      dates.push(dateStr);
    }
  }

  return dates;
}

interface BusyPeriod {
  start: string;
  end: string;
}

export async function getBusyPeriods(
  timeMinIso: string,
  timeMaxIso: string,
  config = getBookingConfig()
): Promise<BusyPeriod[]> {
  const accessToken = await getAccessToken();

  const response = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      timeMin: timeMinIso,
      timeMax: timeMaxIso,
      timeZone: config.timeZone,
      items: [{ id: config.calendarId }],
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Google Calendar freeBusy error: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as {
    calendars?: Record<string, { busy?: BusyPeriod[]; errors?: Array<{ reason: string }> }>;
  };

  const cal = data.calendars?.[config.calendarId];
  if (cal?.errors?.length) {
    throw new Error(`Google Calendar freeBusy calendar error: ${cal.errors[0].reason}`);
  }

  return cal?.busy ?? [];
}

function buildDayCandidateSlots(dateStr: string, config: BookingConfig): TimeSlot[] {
  const [year, month, day] = dateStr.split("-").map(Number);
  const dow = getDayOfWeek(dateStr);
  if (!config.workingDays.includes(dow)) return [];

  const slots: TimeSlot[] = [];
  const durationMs = config.durationMinutes * 60_000;
  const startTotalMinutes = config.startHour * 60;
  const endTotalMinutes = config.endHour * 60;

  for (let mins = startTotalMinutes; mins + config.durationMinutes <= endTotalMinutes; mins += config.durationMinutes) {
    const hour = Math.floor(mins / 60);
    const minute = mins % 60;
    const startUtc = zonedDateTimeToUtc(year, month, day, hour, minute, config.timeZone);
    const endUtc = new Date(startUtc.getTime() + durationMs);
    const label = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

    slots.push({
      start: startUtc.toISOString(),
      end: endUtc.toISOString(),
      label,
    });
  }

  return slots;
}

export async function getAvailableSlotsForDate(
  dateStr: string,
  config = getBookingConfig()
): Promise<TimeSlot[]> {
  const candidates = buildDayCandidateSlots(dateStr, config);
  if (candidates.length === 0) return [];

  const earliestAllowedMs = Date.now() + config.minNoticeMinutes * 60_000;
  const futureCandidates = candidates.filter(
    (slot) => new Date(slot.start).getTime() >= earliestAllowedMs
  );
  if (futureCandidates.length === 0) return [];

  const timeMin = futureCandidates[0].start;
  const timeMax = futureCandidates[futureCandidates.length - 1].end;
  const busyPeriods = await getBusyPeriods(timeMin, timeMax, config);

  return futureCandidates.filter((slot) => {
    const slotStart = new Date(slot.start).getTime();
    const slotEnd = new Date(slot.end).getTime();
    return !busyPeriods.some((busy) => {
      const busyStart = new Date(busy.start).getTime();
      const busyEnd = new Date(busy.end).getTime();
      return slotStart < busyEnd && slotEnd > busyStart;
    });
  });
}

export interface CreateCalendarEventInput {
  summary: string;
  description: string;
  startIso: string;
  endIso: string;
  location?: string;
}

export async function createCalendarEvent(
  input: CreateCalendarEventInput,
  config = getBookingConfig()
): Promise<{ id: string; htmlLink?: string }> {
  const accessToken = await getAccessToken();

  const body: Record<string, unknown> = {
    summary: input.summary,
    description: input.description,
    start: {
      dateTime: input.startIso,
      timeZone: config.timeZone,
    },
    end: {
      dateTime: input.endIso,
      timeZone: config.timeZone,
    },
  };

  if (input.location) {
    body.location = input.location;
  }

  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      config.calendarId
    )}/events`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Google Calendar insert event error: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as { id: string; htmlLink?: string };
  return { id: data.id, htmlLink: data.htmlLink };
}
