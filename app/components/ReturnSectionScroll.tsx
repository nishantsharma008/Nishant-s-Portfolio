"use client";

import { useEffect } from "react";

export default function ReturnSectionScroll() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const target = url.searchParams.get("returnTo");

    if (target !== "about" && target !== "certificates") return;

    const section = document.getElementById(target);
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Remove only our temporary parameter while preserving other URL data.
    url.searchParams.delete("returnTo");
    url.hash = target;
    window.history.replaceState(
      window.history.state,
      "",
      url.pathname + url.search + url.hash
    );

    if (reducedMotion) {
      section.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }

    // Start at the top, then animate once the homepage is painted.
    window.scrollTo({ top: 0, behavior: "instant" });

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  return null;
}