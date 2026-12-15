const API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "").trim();

let loadPromise = null;
let googleMapsFailed = false;
const failureListeners = new Set();

function notifyFailure() {
  googleMapsFailed = true;
  failureListeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore listener errors
    }
  });
}

if (typeof window !== "undefined") {
  const prevAuthFailure = window.gm_authFailure;
  window.gm_authFailure = function gmAuthFailureHandler(...args) {
    notifyFailure();
    if (typeof prevAuthFailure === "function") {
      prevAuthFailure.apply(this, args);
    }
  };
}

export function hasGoogleMapsKey() {
  return Boolean(API_KEY);
}

export function isGoogleMapsAvailable() {
  return (
    Boolean(API_KEY) &&
    !googleMapsFailed &&
    typeof window !== "undefined" &&
    Boolean(window.google?.maps?.Map)
  );
}

export function onGoogleMapsFailure(listener) {
  failureListeners.add(listener);
  return () => failureListeners.delete(listener);
}

export function markGoogleMapsFailed() {
  notifyFailure();
}

export function loadGoogleMaps() {
  if (!API_KEY || googleMapsFailed || typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.google?.maps?.Map) {
    return Promise.resolve(true);
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-ziraat-gmaps="true"]');
    if (existing) {
      if (window.google?.maps?.Map) {
        resolve(true);
        return;
      }
      existing.addEventListener("load", () =>
        resolve(!googleMapsFailed && Boolean(window.google?.maps?.Map)),
      );
      existing.addEventListener("error", () => {
        notifyFailure();
        resolve(false);
      });
      return;
    }

    const script = document.createElement("script");
    script.dataset.ziraatGmaps = "true";
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      API_KEY,
    )}&libraries=places`;

    const timeoutId = window.setTimeout(() => {
      if (!window.google?.maps?.Map) {
        notifyFailure();
        resolve(false);
      }
    }, 7000);

    script.onload = () => {
      window.clearTimeout(timeoutId);
      const ok = !googleMapsFailed && Boolean(window.google?.maps?.Map);
      if (!ok) {
        notifyFailure();
      }
      resolve(ok);
    };

    script.onerror = () => {
      window.clearTimeout(timeoutId);
      notifyFailure();
      resolve(false);
    };

    document.head.appendChild(script);
  });

  return loadPromise;
}
