"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SectionReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      pathname !== "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const ids = [
      "stats",
      "about",
      "skills",
      "projects",
      "experience",
      "research",
      "certificates",
      "contact",
    ];

    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          observer.unobserve(entry.target);

          const animation = entry.target.animate(
            [
              { opacity: 0.35, translate: "0 18px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 700,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            }
          );

          animations.push(animation);
        });
      },
      { threshold: 0 }
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      // Animate a heading where possible, not the whole section.
      // This leaves card hover effects and section positioning intact.
      const target =
        section.querySelector<HTMLElement>("h2") ?? section;

      // Already visible content stays visible, including direct hash visits.
      if (target.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(target);
      }
    });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}