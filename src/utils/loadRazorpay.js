let razorpayPromise = null;

export function loadRazorpayCheckout() {
  if (typeof window !== "undefined" && window.Razorpay) {
    return Promise.resolve(window.Razorpay);
  }

  if (razorpayPromise) {
    return razorpayPromise;
  }

  razorpayPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(window.Razorpay));
      existing.addEventListener("error", () => {
        razorpayPromise = null;
        reject(new Error("Failed to load Razorpay Checkout SDK."));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) {
        resolve(window.Razorpay);
      } else {
        razorpayPromise = null;
        reject(new Error("Razorpay Checkout SDK unavailable."));
      }
    };
    script.onerror = () => {
      razorpayPromise = null;
      reject(new Error("Failed to load Razorpay Checkout SDK."));
    };
    document.body.appendChild(script);
  });

  return razorpayPromise;
}
