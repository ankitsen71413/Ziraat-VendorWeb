import { useEffect, useState } from "react";

export default function useIsPhysicalMobile() {
  const [isPhysicalMobile, setIsPhysicalMobile] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || window.opera;

    const isAndroid = /android/i.test(ua);
    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    // IMPORTANT:
    // Chrome responsive mode ❌
    // Real device only ✅
    const isRealMobile =
      (isAndroid || isIOS) && !window.matchMedia("(hover: hover)").matches;

    setIsPhysicalMobile(isRealMobile);
  }, []);

  return isPhysicalMobile;
}
