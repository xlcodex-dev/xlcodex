export const CONTACT_EMAIL = "info@xlcodex.codes";
export const CONTACT_EMAIL_URL = `mailto:${CONTACT_EMAIL}`;
export const FACEBOOK_URL = "https://www.facebook.com/xlcodex";
export const GITHUB_URL = "https://github.com/xlcodex";
export const LINKEDIN_URL = "https://linkedin.com/company/xlcodex";
export const X_URL = "https://x.com/xlcodex";

const DEFAULT_WHATSAPP_TEXT = "مرحبًا xlcodex، لدي مشروع وأودّ الاستفسار عنه.";

/**
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only with country code) in your
 * deployment environment to enable direct wa.me links across the site.
 */
const rawWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const WHATSAPP_URL = rawWhatsApp
  ? `https://wa.me/${rawWhatsApp}?text=${encodeURIComponent(DEFAULT_WHATSAPP_TEXT)}`
  : null;
