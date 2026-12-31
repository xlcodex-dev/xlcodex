export interface QuoteEmailData {
  contactName: string;
  contactEmail: string;
  stageLabel: string;
  serviceLabel: string;
  offering: string;
  brandName: string;
  referenceProject: string;
  timelineLabel: string;
  bilingual: boolean;
  dualTheme: boolean;
  locale: "ar" | "en";
  submittedAt: string;
  hasValidReplyEmail: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}...`;
}

export function buildQuoteInquiryEmail(data: QuoteEmailData): {
  subject: string;
  text: string;
  html: string;
} {
  const {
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
    submittedAt,
    hasValidReplyEmail,
  } = data;

  // Subject <= 45 chars, no em/en dashes
  const subject = truncate(`New quote: ${contactName}`, 45);

  // Preheader <= 90 chars, adds new info beyond subject
  const preheader = truncate(
    `${serviceLabel}, ${timelineLabel} target, ${contactEmail}`,
    90
  );

  const interfaceSummary = `${
    bilingual ? "Bilingual AR/EN" : "Single language"
  }, ${dualTheme ? "Light and dark mode" : "Single theme"}`;

  const text = [
    "XLCODEX: NEW QUOTE REQUEST",
    "",
    `${contactName} requested ${serviceLabel} (${timelineLabel} target).`,
    `Contact: ${contactEmail}`,
    "",
    "PROJECT DETAILS",
    `Stage: ${stageLabel}`,
    `Scope: ${offering}`,
    `Brand: ${brandName || "Not provided"}`,
    `Reference: ${referenceProject}`,
    `Interface: ${interfaceSummary}`,
    `Locale: ${locale === "ar" ? "Arabic" : "English"}`,
    `Submitted: ${submittedAt}`,
    "",
    "xlcodex.codes | info@xlcodex.codes",
  ].join("\n");

  const specs: Array<[string, string]> = [
    ["Client", contactName],
    ["Contact", contactEmail],
    ["Service", serviceLabel],
    ["Timeline", timelineLabel],
    ["Stage", stageLabel],
    ["Scope", offering],
    ["Brand", brandName || "Not provided"],
    ["Reference", referenceProject],
    ["Interface", interfaceSummary],
    ["Locale", locale === "ar" ? "Arabic (AR)" : "English (EN)"],
    ["Submitted", submittedAt],
  ];

  const specRowsHtml = specs
    .map(
      ([label, value], index) => `
      <tr>
        <td style="padding:12px 0;${
          index < specs.length - 1 ? "border-bottom:1px solid #DDE5E0;" : ""
        }font-size:13px;font-weight:500;color:#4A5D52;width:32%;vertical-align:top;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:12px 0;${
          index < specs.length - 1 ? "border-bottom:1px solid #DDE5E0;" : ""
        }font-size:14px;font-weight:500;color:#0F1A14;line-height:1.55;vertical-align:top;">
          ${escapeHtml(value)}
        </td>
      </tr>`
    )
    .join("");

  const replyCtaHtml = hasValidReplyEmail
    ? `
          <tr>
            <td style="padding:0 32px 36px;">
              <a href="mailto:${escapeHtml(contactEmail)}?subject=${encodeURIComponent(
                `Re: ${subject}`
              )}" style="display:inline-block;min-height:44px;line-height:44px;background-color:#059669;color:#FCFDFC;font-size:14px;font-weight:600;text-decoration:none;padding:0 24px;border-radius:999px;">
                Reply to ${escapeHtml(contactName)}
              </a>
            </td>
          </tr>`
    : "";

  // Single-column Minimal Lux layout (520px), tinted neutrals (#F3F6F4 / #FCFDFC / #0F1A14), one accent (#059669)
  const html = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F1A14;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F3F6F4;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#FCFDFC;border:1px solid #DDE5E0;border-radius:12px;">

          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 20px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:999px;background-color:#059669;margin-right:8px;vertical-align:middle;"></span>
              <span style="font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0F1A14;vertical-align:middle;">xlcodex</span>
            </td>
          </tr>

          <!-- Inverted-pyramid lead -->
          <tr>
            <td style="padding:0 32px 24px;">
              <h1 style="margin:0 0 10px;font-size:24px;font-weight:700;letter-spacing:-0.02em;line-height:1.25;color:#0F1A14;">
                ${escapeHtml(contactName)} requested ${escapeHtml(serviceLabel)}.
              </h1>
              <p style="margin:0;font-size:15px;line-height:1.6;color:#4A5D52;max-width:56ch;">
                Target launch is ${escapeHtml(timelineLabel)}. Reach out at ${escapeHtml(contactEmail)}.
              </p>
            </td>
          </tr>

          <!-- Single divider + Specifications -->
          <tr>
            <td style="padding:0 32px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #0F1A14;border-collapse:collapse;">
                <tbody>
                  ${specRowsHtml}
                </tbody>
              </table>
            </td>
          </tr>

          ${replyCtaHtml}

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px 24px;background-color:#EDF2EE;border-top:1px solid #DDE5E0;border-bottom-left-radius:12px;border-bottom-right-radius:12px;">
              <p style="margin:0 0 6px;font-size:12px;font-weight:600;color:#0F1A14;">
                xlcodex Web &amp; Systems Studio
              </p>
              <p style="margin:0;font-size:12px;line-height:1.5;color:#4A5D52;">
                <a href="https://xlcodex.codes" style="color:#4A5D52;text-decoration:none;">xlcodex.codes</a>
                &nbsp;&middot;&nbsp;
                <a href="https://github.com/xlcodex" style="color:#4A5D52;text-decoration:none;">GitHub</a>
                &nbsp;&middot;&nbsp;
                <a href="https://linkedin.com/company/xlcodex" style="color:#4A5D52;text-decoration:none;">LinkedIn</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:info@xlcodex.codes" style="color:#4A5D52;text-decoration:none;">info@xlcodex.codes</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
