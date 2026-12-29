"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  '[role="button"]',
].join(", ");

const EDITABLE_SELECTOR = [
  "input",
  "textarea",
  "select",
  '[contenteditable]:not([contenteditable="false"])',
].join(", ");

export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    let cleanup: (() => void) | undefined;

    const setup = () => {
      cleanup?.();
      cleanup = undefined;

      if (!preference.matches) return;

      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      let mouseX = 0;
      let mouseY = 0;
      let ringX = 0;
      let ringY = 0;
      let activeTarget: Element | null = null;
      let frame = 0;
      let visible = false;

      const setVisible = (show: boolean) => {
        visible = show;
        dot.style.opacity = show ? "1" : "0";
        ring.style.opacity = show ? "1" : "0";

        document.documentElement.classList.toggle(
          "magnetic-cursor-active",
          show
        );
      };

      const moveDot = () => {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      };

      const moveRing = () => {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      };

      const animate = () => {
        frame = 0;

        if (!visible) return;

        let targetX = mouseX;
        let targetY = mouseY;

        if (activeTarget?.isConnected) {
          const rect = activeTarget.getBoundingClientRect();

          // Subtle attraction without pulling too far from the pointer.
          targetX += (rect.left + rect.width / 2 - mouseX) * 0.12;
          targetY += (rect.top + rect.height / 2 - mouseY) * 0.12;
        }

        ringX += (targetX - ringX) * 0.35;
        ringY += (targetY - ringY) * 0.35;

        const remaining = Math.hypot(targetX - ringX, targetY - ringY);

        if (remaining < 0.2) {
          ringX = targetX;
          ringY = targetY;
        }

        moveRing();

        if (remaining >= 0.2) {
          frame = requestAnimationFrame(animate);
        }
      };

      const scheduleAnimation = () => {
        if (!frame) {
          frame = requestAnimationFrame(animate);
        }
      };

      const hideCursor = () => {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }

        activeTarget = null;
        ring.classList.remove("is-magnetic");
        setVisible(false);
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") {
          hideCursor();
          return;
        }

        const target = event.target;

        // Let the native text/input cursor work normally.
        if (target instanceof Element && target.closest(EDITABLE_SELECTOR)) {
          hideCursor();
          return;
        }

        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!visible) {
          ringX = mouseX;
          ringY = mouseY;
          moveDot();
          moveRing();
          setVisible(true);
        } else {
          moveDot();
        }

        activeTarget =
          target instanceof Element
            ? target.closest(INTERACTIVE_SELECTOR)
            : null;

        ring.classList.toggle("is-magnetic", Boolean(activeTarget));
        scheduleAnimation();
      };

      const onPointerOut = (event: PointerEvent) => {
        if (!event.relatedTarget) hideCursor();
      };

      const onVisibilityChange = () => {
        if (document.hidden) hideCursor();
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerout", onPointerOut);
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("blur", hideCursor);

      cleanup = () => {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        window.removeEventListener("blur", hideCursor);
        hideCursor();
      };
    };

    setup();
    preference.addEventListener("change", setup);

    return () => {
      preference.removeEventListener("change", setup);
      cleanup?.();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="magnetic-cursor__dot"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="magnetic-cursor__ring"
        aria-hidden="true"
      />
    </>
  );
}