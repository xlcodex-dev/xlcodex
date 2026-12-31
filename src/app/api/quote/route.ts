import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { TRANSLATIONS } from "@/lib/translations";
import { buildQuoteInquiryEmail } from "@/lib/email/quote-inquiry-template";

interface QuotePayload {
  projectType?: "new" | "redesign";
  offering?: string;
  brandName?: string;
  service?: string;
  timeline?: string;
  bilingual?: boolean;
  dualTheme?: boolean;
  contactName?: string;
  contactEmail?: string;
  matchedProjectSlug?: string;
  matchedProjectTitle?: string;
  locale?: "ar" | "en";
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const offering = body.offering?.trim() ?? "";
  const contactName = body.contactName?.trim() ?? "";
  const contactEmail = body.contactEmail?.trim() ?? "";
  const brandName = body.brandName?.trim() ?? "";
  const projectType = body.projectType === "redesign" ? "redesign" : "new";
  const serviceId = body.service?.trim() || "corporate";
  const timelineId = body.timeline?.trim() || "2-3w";
  const bilingual = Boolean(body.bilingual);
  const dualTheme = Boolean(body.dualTheme);
  const matchedProjectSlug = body.matchedProjectSlug?.trim() || "";
  const matchedProjectTitle = body.matchedProjectTitle?.trim() || "";
  const locale = body.locale === "en" ? "en" : "ar";

  if (!offering || !contactName || !contactEmail) {
    return NextResponse.json(
      { error: "Missing required project or contact fields." },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST || "mail.spacemail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : smtpPort === 465;
  const smtpUser = process.env.SMTP_USER || "info@xlcodex.codes";
  const smtpPassword = process.env.SMTP_PASSWORD;
  const recipientEmail = process.env.QUOTE_RECIPIENT_EMAIL || smtpUser;

  if (!smtpPassword) {
    console.error("SMTP_PASSWORD environment variable is not set.");
    return NextResponse.json(
      { error: "Email service is not configured on the server." },
      { status: 500 }
    );
  }

  const enQuote = TRANSLATIONS.en.quote;

  const serviceLabel =
    enQuote.services.find((s) => s.id === serviceId)?.label ?? serviceId;

  const timelineLabel =
    enQuote.timelines.find((t) => t.id === timelineId)?.label ?? timelineId;

  const stageLabel =
    projectType === "redesign" ? enQuote.stageRedesign : enQuote.stageNew;

  const referenceProject = matchedProjectTitle
    ? `${matchedProjectTitle}${matchedProjectSlug ? ` (${matchedProjectSlug})` : ""}`
    : matchedProjectSlug || "None selected";

  const hasValidReplyEmail = isValidEmail(contactEmail);

  const { subject, text, html } = buildQuoteInquiryEmail({
    contactName,
    contactEmail,
    stageLabel,
    serviceLabel,
    offering,
    brandName,
    referenceProject,
    timelineLabel,
    bilingual,
    dualTheme,
    locale,
    submittedAt: new Date().toUTCString(),
    hasValidReplyEmail,
  });

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    await transporter.sendMail({
      from: `"xlcodex Studio" <${smtpUser}>`,
      to: recipientEmail,
      ...(hasValidReplyEmail ? { replyTo: contactEmail } : {}),
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send quote email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
