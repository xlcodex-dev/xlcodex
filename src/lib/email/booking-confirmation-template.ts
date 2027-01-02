export interface BookingEmailData {
  name: string;
  email: string;
  phone: string;
  notes: string;
  startIso: string;
  endIso: string;
  timeZone: string;
  durationMinutes: number;
  meetingLink: string;
  locale: "ar" | "en";
  eventId: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeIcs(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function toIcsTimestamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function formatDateTime(iso: string, timeZone: string, locale: "ar" | "en"): string {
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

export function buildBookingIcs(data: BookingEmailData): string {
  const title = `xlcodex — Consultation with ${data.name}`;
  const descriptionParts = [
    `Client: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : "",
    data.notes ? `Notes: ${data.notes}` : "",
    data.meetingLink ? `Meeting link: ${data.meetingLink}` : "",
  ].filter(Boolean);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//xlcodex//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${data.eventId}@xlcodex.codes`,
    `DTSTAMP:${toIcsTimestamp(new Date().toISOString())}`,
    `DTSTART:${toIcsTimestamp(data.startIso)}`,
    `DTEND:${toIcsTimestamp(data.endIso)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(descriptionParts.join("\n"))}`,
    data.meetingLink ? `LOCATION:${escapeIcs(data.meetingLink)}` : "LOCATION:Online",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function buildStudioBookingEmail(data: BookingEmailData): {
  subject: string;
  text: string;
  html: string;
} {
  const formattedWhen = formatDateTime(data.startIso, data.timeZone, "en");
  const subject = `New booking: ${data.name}`;

  const text = [
    "XLCODEX: NEW CONSULTATION BOOKING",
    "",
    `Client: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `When: ${formattedWhen} (${data.timeZone})`,
    `Duration: ${data.durationMinutes} min`,
    data.meetingLink ? `Meeting: ${data.meetingLink}` : "",
    `Notes: ${data.notes || "None"}`,
    "",
    `Locale: ${data.locale === "ar" ? "Arabic" : "English"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const rows: Array<[string, string]> = [
    ["Client", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["When", `${formattedWhen} (${data.timeZone})`],
    ["Duration", `${data.durationMinutes} min`],
    ...(data.meetingLink ? ([["Meeting", data.meetingLink]] as Array<[string, string]>) : []),
    ["Notes", data.notes || "None"],
  ];

  const rowsHtml = rows
    .map(
      ([label, value], i) => `
      <tr>
        <td style="padding:10px 0;${i < rows.length - 1 ? "border-bottom:1px solid #DDE5E0;" : ""}font-size:13px;color:#4A5D52;width:30%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:10px 0;${i < rows.length - 1 ? "border-bottom:1px solid #DDE5E0;" : ""}font-size:14px;color:#0F1A14;font-weight:500;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F4F7F5;font-family:Arial,sans-serif;color:#0F1A14;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #DDE5E0;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;background:#0F1A14;color:#F1F4F2;">
          <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#1DB976;font-weight:700;">xlcodex</div>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:800;">New consultation booking</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            ${rowsHtml}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export function buildClientBookingEmail(data: BookingEmailData): {
  subject: string;
  text: string;
  html: string;
} {
  const isAr = data.locale === "ar";
  const formattedWhen = formatDateTime(data.startIso, data.timeZone, data.locale);

  const subject = isAr ? "تم تأكيد موعدك مع xlcodex" : "Your xlcodex call is confirmed";
  const text = isAr
    ? [
        `أهلاً ${data.name}،`,
        "",
        "تم تأكيد موعدك مع فريق xlcodex.",
        `التوقيت: ${formattedWhen} (${data.timeZone})`,
        `المدة: ${data.durationMinutes} دقيقة`,
        data.meetingLink ? `رابط الاجتماع: ${data.meetingLink}` : "",
        "",
        "أرفقنا ملف تقويم (.ics) لإضافة الموعد إلى تقويمك بضغطة واحدة.",
        "إن أردت تغيير الموعد، فيُرجى الرد على هذا البريد.",
      ]
        .filter(Boolean)
        .join("\n")
    : [
        `Hi ${data.name},`,
        "",
        "Your consultation with xlcodex is confirmed.",
        `When: ${formattedWhen} (${data.timeZone})`,
        `Duration: ${data.durationMinutes} minutes`,
        data.meetingLink ? `Meeting link: ${data.meetingLink}` : "",
        "",
        "A calendar invite (.ics) is attached so you can add it in one click.",
        "Need to reschedule? Just reply to this email.",
      ]
        .filter(Boolean)
        .join("\n");

  const html = `<!doctype html>
<html lang="${isAr ? "ar" : "en"}" dir="${isAr ? "rtl" : "ltr"}">
  <body style="margin:0;padding:24px;background:#F4F7F5;font-family:Arial,sans-serif;color:#0F1A14;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #DDE5E0;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;background:#0F1A14;color:#F1F4F2;">
          <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#1DB976;font-weight:700;">xlcodex</div>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:800;">
            ${isAr ? "تم تأكيد موعدك" : "Your call is confirmed"}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px;font-size:15px;line-height:1.65;">
          <p style="margin:0 0 16px;">${isAr ? `أهلاً ${escapeHtml(data.name)}،` : `Hi ${escapeHtml(data.name)},`}</p>
          <p style="margin:0 0 20px;color:#4A5D52;">
            ${isAr ? "سعداء بالتحدث معك. تفاصيل موعدك:" : "We're looking forward to speaking with you. Here are your details:"}
          </p>
          <div style="padding:16px 20px;border-radius:12px;background:#EEF7F2;border:1px solid #C8E6D6;margin-bottom:20px;">
            <div style="font-weight:700;margin-bottom:4px;">${escapeHtml(formattedWhen)}</div>
            <div style="font-size:13px;color:#3E5548;">${escapeHtml(data.timeZone)} · ${data.durationMinutes} ${isAr ? "دقيقة" : "min"}</div>
          </div>
          ${
            data.meetingLink
              ? `<p style="margin:0 0 20px;"><a href="${escapeHtml(
                  data.meetingLink
                )}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#1DB976;color:#062115;font-weight:700;text-decoration:none;">${
                  isAr ? "انضم إلى الاجتماع" : "Join meeting"
                }</a></p>`
              : ""
          }
          <p style="margin:0;font-size:13px;color:#5D7065;">
            ${
              isAr
                ? "أرفقنا ملف تقويم (.ics) لإضافة الموعد إلى تقويمك بسهولة. إن أردت تعديل الموعد، فيُرجى الرد على هذا البريد."
                : "We attached a calendar file (.ics) so you can save it easily. Reply to this email if you need to reschedule."
            }
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
