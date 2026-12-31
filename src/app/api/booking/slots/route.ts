import { NextResponse } from "next/server";
import {
  getAvailableDateStrings,
  getAvailableSlotsForDate,
  getBookingConfig,
  isGoogleCalendarConfigured,
  isValidDateString,
} from "@/lib/google-calendar";

export async function GET(request: Request) {
  const config = getBookingConfig();
  const availableDates = getAvailableDateStrings(config);
  const { searchParams } = new URL(request.url);
  const requestedDate = searchParams.get("date")?.trim();

  if (!isGoogleCalendarConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        timezone: config.timeZone,
        durationMinutes: config.durationMinutes,
        availableDates,
        slots: [],
        error: "Google Calendar is not configured yet.",
      },
      { status: 503 }
    );
  }

  if (!requestedDate) {
    return NextResponse.json({
      configured: true,
      timezone: config.timeZone,
      durationMinutes: config.durationMinutes,
      availableDates,
      slots: [],
    });
  }

  if (!isValidDateString(requestedDate)) {
    return NextResponse.json(
      { error: "Invalid date format. Expected YYYY-MM-DD." },
      { status: 400 }
    );
  }

  try {
    const slots = await getAvailableSlotsForDate(requestedDate, config);
    return NextResponse.json({
      configured: true,
      date: requestedDate,
      timezone: config.timeZone,
      durationMinutes: config.durationMinutes,
      availableDates,
      slots,
    });
  } catch (error) {
    console.error("Failed to fetch booking slots:", error);
    return NextResponse.json(
      { error: "Unable to load available time slots right now." },
      { status: 502 }
    );
  }
}
