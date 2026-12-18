import { useEffect } from "react";
import type Lenis from "lenis";

/** Smooth wheel and anchor-link scrolling (Lenis). Off for users who prefer reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: Lenis | undefined;
    let cancelled = false;
    import("lenis").then(({ default: LenisCtor }) => {
      if (!cancelled) lenis = new LenisCtor({ autoRaf: true, anchors: true });
    });

    return () => {
      cancelled = true;
      lenis?.destroy();
    };
  }, []);
}
