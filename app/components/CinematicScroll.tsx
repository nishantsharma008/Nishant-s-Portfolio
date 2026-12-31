"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CinematicScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    gsap.registerPlugin(ScrollTrigger);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | null = null;

    const setup = () => {
      context?.revert();
      context = null;

      if (motion.matches) return;

      context = gsap.context(() => {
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

        ids.forEach((id) => {
          const section = document.getElementById(id);
          if (!section) return;

          // Existing About/Skills section effects remain in charge of
          // their outer containers; animate only their headings here.
          const heading = section.querySelector<HTMLElement>("h2");
          const targets: HTMLElement[] = [];

          if (heading) targets.push(heading);

          if (id !== "about" && id !== "skills") {
            const firstParagraph = section.querySelector<HTMLElement>("p");
            if (firstParagraph && !heading?.contains(firstParagraph)) {
              targets.push(firstParagraph);
            }

            // A single main content element gets a subtle scale entrance.
            // Avoid individual interactive cards and their hover transforms.
            const article = section.querySelector<HTMLElement>("article");
            if (article) targets.push(article);
          }

          if (targets.length === 0) return;

          // Do not hide content already visible on load or direct navigation.
          if (
            window.location.hash === `#${id}` ||
            section.getBoundingClientRect().top < window.innerHeight
          ) {
            return;
          }

          ScrollTrigger.create({
            trigger: section,
            start: "top 88%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                targets,
                { opacity: 0, y: 36, scale: 0.985 },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.85,
                  stagger: 0.1,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                }
              );
            },
          });
        });
      });

      ScrollTrigger.refresh();
    };

    setup();
    motion.addEventListener("change", setup);

    return () => {
      motion.removeEventListener("change", setup);
      context?.revert();
    };
  }, [pathname]);

  return null;
}