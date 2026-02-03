import CookieConsent from "react-cookie-consent";
import { COOKIE_NAME } from "./cookieConsent";

export default function CookieBanner() {
  return (
    <CookieConsent
      location="bottom"
      cookieName={COOKIE_NAME}
      enableDeclineButton
      buttonText="Accept all"
      declineButtonText="Reject non-essential"
      expires={180}
      sameSite="lax"
      cookieSecurity={true}
      overlay
      onAccept={() => {
        console.log("Cookies accepted");
      }}
      onDecline={() => {
        console.log("Cookies declined");
      }}
    >
      We use cookies to improve your experience, analyze traffic, and
      personalize content. You can accept or reject non-essential cookies.
    </CookieConsent>
  );
}
