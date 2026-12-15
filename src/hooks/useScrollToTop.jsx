import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Instantly scrolls the window and any scrollable layout containers to the top
 * when the route (pathname or search) or dependency changes.
 */
export default function useScrollToTop(dep) {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    document.querySelectorAll("main, .overflow-y-auto").forEach((el) => {
      if (el.scrollTop > 0) {
        el.scrollTop = 0;
      }
    });
  }, [pathname, search, dep]);
}
