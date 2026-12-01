export const COOKIE_CONSENT_KEY = "axiler-cookie-consent";

export type CookieConsentChoice = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export function readCookieConsent(): CookieConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookieConsentChoice;
  } catch {
    return null;
  }
}

export function writeCookieConsent(choice: Omit<CookieConsentChoice, "updatedAt">) {
  const payload: CookieConsentChoice = {
    ...choice,
    essential: true,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent("axiler:cookie-consent", { detail: payload }));
  return payload;
}
