import CookieConsent from "react-cookie-consent";
import { COOKIE_NAME } from "./cookieConsent";

export default function CookieBanner() {
  return (
    <CookieConsent
      location="bottom"
      cookieName={COOKIE_NAME}
      enableDeclineButton
      buttonText="Accept all"
      declineButtonText="Reject all"
      expires={180}
      sameSite="lax"
      cookieSecurity={true}
      overlay
      style={{
        background: "var(--color-white)",
        color: "var(--color-black)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
        padding: "16px 20px",
        borderTop: "1px solid var(--color-gray)",
      }}
      contentStyle={{
        margin: 0,
        fontSize: "0.85rem",
        lineHeight: 1.5,
      }}
      buttonStyle={{
        background: "var(--color-primary)",
        color: "var(--color-white)",
        fontSize: "0.85rem",
        borderRadius: "8px",
        padding: "8px 14px",
        border: "none",
      }}
      declineButtonStyle={{
        background: "transparent",
        color: "var(--color-black)",
        fontSize: "0.85rem",
        borderRadius: "8px",
        padding: "8px 14px",
        border: "1px solid var(--color-gray)",
      }}
    >
      We use cookies to improve your experience, analyze traffic, and
      personalize content. You can accept or reject non-essential cookies.
    </CookieConsent>
  );
}
