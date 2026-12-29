"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;

    const updateScrolling = () => {
      lenis?.destroy();
      lenis = null;

      if (!motionPreference.matches) {
        lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.18,
          wheelMultiplier: 0.7,
        });
      }
    };

    const handleNavigationClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !lenis
      ) {
        return;
      }

      const clickedElement = event.target;
      if (!(clickedElement instanceof Element)) return;

      const link = clickedElement.closest<HTMLAnchorElement>(
        ".portfolio-nav a, .mobile-navigation a, .hero__actions a.hero__primary, .hero__actions a.hero__secondary"
      );

      if (!link || link.hasAttribute("download") || link.target) return;

      const destination = new URL(link.href, window.location.href);

      // Other pages and external links retain their normal behavior.
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.search !== window.location.search ||
        !destination.hash
      ) {
        return;
      }

      let sectionId: string;
      try {
        sectionId = decodeURIComponent(destination.hash.slice(1));
      } catch {
        return;
      }

      const section = document.getElementById(sectionId);
      if (!section) return;

      event.preventDefault();

      if (window.location.hash !== destination.hash) {
        window.history.pushState(null, "", destination.hash);
      }

      if (sectionId === "home") {
        lenis.scrollTo(0, { duration: 1.3 });
        return;
      }

      // Use the larger existing spacing value, not both added together.
      const rootPadding =
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
        0;
      const sectionMargin =
        parseFloat(getComputedStyle(section).scrollMarginTop) || 0;

      lenis.scrollTo(section, {
        offset: -Math.max(rootPadding, sectionMargin),
        duration: 1.3,
      });
    };

    updateScrolling();
    motionPreference.addEventListener("change", updateScrolling);
    document.addEventListener("click", handleNavigationClick, true);

    return () => {
      motionPreference.removeEventListener("change", updateScrolling);
      document.removeEventListener("click", handleNavigationClick, true);
      lenis?.destroy();
    };
  }, []);

  return null;
}