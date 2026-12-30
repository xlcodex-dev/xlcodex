export const CONTACT_EMAIL = "info@xlcodex.codes";
export const CONTACT_EMAIL_URL = `mailto:${CONTACT_EMAIL}`;
export const FACEBOOK_URL = "https://www.facebook.com/xlcodex";
export const GITHUB_URL = "https://github.com/xlcodex";
export const LINKEDIN_URL = "https://linkedin.com/company/xlcodex";
export const X_URL = "https://x.com/xlcodex";

/**
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only with country code, e.g. 9665XXXXXXXX)
 * in your deployment environment to enable direct WhatsApp links across the site.
 */
const rawWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const WHATSAPP_URL = rawWhatsApp ? `https://wa.me/${rawWhatsApp}` : null;
