import { getCookieConsentValue } from "react-cookie-consent";

export const COOKIE_NAME = "ziraat_cookie_consent";

export function hasConsent() {
  return getCookieConsentValue(COOKIE_NAME) === "true";
}
