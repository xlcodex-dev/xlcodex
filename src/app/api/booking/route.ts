import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  createCalendarEvent,
  getBookingConfig,
  getBusyPeriods,
  isGoogleCalendarConfigured,
} from "@/lib/google-calendar";
import {
  buildBookingIcs,
  buildClientBookingEmail,
  buildStudioBookingEmail,
} from "@/lib/email/booking-confirmation-template";

interface BookingPayload {
  name?: string;
  email?: string;
  phone?: string;
  notes?: string;
  start?: string;
  locale?: "ar" | "en";
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  if (!isGoogleCalendarConfigured()) {
    return NextResponse.json(
      { error: "Google Calendar is not configured on the server." },
      { status: 503 }
    );
  }

  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const notes = body.notes?.trim() ?? "";
  const startRaw = body.start?.trim() ?? "";
  const locale: "ar" | "en" = body.locale === "en" ? "en" : "ar";

  if (!name || !email || !isValidEmail(email) || !startRaw) {
    return NextResponse.json(
      { error: "Please provide a valid name, email, and time slot." },
      { status: 400 }
    );
  }

  const startDate = new Date(startRaw);
  if (Number.isNaN(startDate.getTime())) {
    return NextResponse.json({ error: "Invalid start time." }, { status: 400 });
  }

  const config = getBookingConfig();
  const earliestAllowedMs = Date.now() + config.minNoticeMinutes * 60_000;
  if (startDate.getTime() < earliestAllowedMs) {
    return NextResponse.json(
      { error: "This time slot is no longer available." },
      { status: 409 }
    );
  }

  const startIso = startDate.toISOString();
  const endIso = new Date(startDate.getTime() + config.durationMinutes * 60_000).toISOString();

  try {
    const busyPeriods = await getBusyPeriods(startIso, endIso, config);
    if (busyPeriods.length > 0) {
      return NextResponse.json(
        { error: "This time slot was just booked. Please pick another time." },
        { status: 409 }
      );
    }

    const descriptionLines = [
      `Client: ${name}`,
      `Email: ${email}`,
      phone ? `Phone / WhatsApp: ${phone}` : "",
      notes ? `Notes: ${notes}` : "",
      config.meetingLink ? `Meeting link: ${config.meetingLink}` : "",
      `Language: ${locale === "ar" ? "Arabic" : "English"}`,
    ].filter(Boolean);

    const event = await createCalendarEvent(
      {
        summary: `Consultation — ${name}`,
        description: descriptionLines.join("\n"),
        startIso,
        endIso,
        location: config.meetingLink || undefined,
      },
      config
    );

    const smtpPassword = process.env.SMTP_PASSWORD;
    if (smtpPassword) {
      const smtpHost = process.env.SMTP_HOST || "mail.spacemail.com";
      const smtpPort = Number(process.env.SMTP_PORT || 465);
      const smtpSecure = process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;
      const smtpUser = process.env.SMTP_USER || "info@xlcodex.codes";
      const recipientEmail = process.env.QUOTE_RECIPIENT_EMAIL || smtpUser;

      const emailData = {
        name,
        email,
        phone,
        notes,
        startIso,
        endIso,
        timeZone: config.timeZone,
        durationMinutes: config.durationMinutes,
        meetingLink: config.meetingLink,
        locale,
        eventId: event.id,
      };

      const icsContent = buildBookingIcs(emailData);
      const studioMail = buildStudioBookingEmail(emailData);
      const clientMail = buildClientBookingEmail(emailData);

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPassword },
      });

      const icsAttachment = {
        filename: "xlcodex-consultation.ics",
        content: icsContent,
        contentType: "text/calendar; charset=utf-8; method=REQUEST",
      };

      await Promise.allSettled([
        transporter.sendMail({
          from: `"xlcodex Studio" <${smtpUser}>`,
          to: recipientEmail,
          replyTo: email,
          subject: studioMail.subject,
          text: studioMail.text,
          html: studioMail.html,
          attachments: [icsAttachment],
        }),
        transporter.sendMail({
          from: `"xlcodex Studio" <${smtpUser}>`,
          to: email,
          replyTo: recipientEmail,
          subject: clientMail.subject,
          text: clientMail.text,
          html: clientMail.html,
          attachments: [icsAttachment],
        }),
      ]);
    }

    return NextResponse.json({
      success: true,
      eventId: event.id,
      start: startIso,
      end: endIso,
      timeZone: config.timeZone,
      durationMinutes: config.durationMinutes,
      meetingLink: config.meetingLink || undefined,
    });
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { error: "Unable to complete booking right now. Please try again." },
      { status: 500 }
    );
  }
}
