import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Scroll reveals run as CSS scroll-driven animations where the browser supports
 * them. Elsewhere this adds the same reveals with an IntersectionObserver.
 * Content stays visible without JavaScript or with reduced motion.
 */
export function RevealObserver() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    document.documentElement.dataset["reveal"] = "io";
    document
      .querySelectorAll(".reveal:not(.is-visible), .reveal-clip:not(.is-visible)")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
