"use client";

import { useEffect } from "react";

const RETURN_KEY = "portfolio-certificate-return";

export default function CertificateReturnScroll() {
  useEffect(() => {
    let shouldScroll = false;

    try {
      shouldScroll =
        sessionStorage.getItem(RETURN_KEY) === "yes" &&
        window.location.hash === "#certificates";
    } catch {
      return;
    }

    if (!shouldScroll) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.removeItem(RETURN_KEY);
      } catch {
        // Navigation still works if storage is unavailable.
      }

      document.getElementById("certificates")?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
    }, reducedMotion ? 0 : 150);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}