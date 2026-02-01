import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls to top when:
 * 1. Route changes (pathname or search)
 * 2. Dependency changes (page number, filter, etc.)
 */
export default function useScrollToTop(dep) {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, search, dep]);
}
