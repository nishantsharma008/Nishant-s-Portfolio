"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaEye } from "react-icons/fa";

export default function VisitorCounter() {
  const pathname = usePathname();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const controller = new AbortController();

    async function updateCount() {
      try {
        const response = await fetch("/api/visitor-count", {
          method: "POST",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) return;

        const data: unknown = await response.json();

        if (
          typeof data === "object" &&
          data !== null &&
          "count" in data &&
          typeof data.count === "number" &&
          Number.isSafeInteger(data.count) &&
          data.count >= 0
        ) {
          setCount(data.count);
        }
      } catch {
        // Keep the last known count if the service is unavailable.
      }
    }

    void updateCount();

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void updateCount();
      }
    }, 60000);

    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [pathname]);

  if (pathname !== "/" || count === null) return null;

  return (
    <div className="visitor-counter relative z-10 flex justify-start">
      <style data-counter-style-v3>{`
        #contact:is(#contact) [data-counter-tracking] {
          color: #94a3b8 !important;
          font-size: 12px !important;
          line-height: 16px !important;
          font-weight: 400 !important;
          opacity: 0.8 !important;
        }

        @media (max-width: 639px) {
          #contact:is(#contact) [data-counter-views] {
            font-size: 14px !important;
            line-height: 20px !important;
          }

          #contact:is(#contact) [data-counter-views] svg {
            font-size: 16px !important;
          }

          #contact:is(#contact) [data-counter-tracking] {
            font-size: 11px !important;
            line-height: 15px !important;
          }
        }
      `}</style>
      <div className="flex flex-col items-start gap-1">
        <p data-counter-views
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-100 sm:text-base"
          aria-label={`${count.toLocaleString()} approximate unique visitors`}
          title="Approximate unique visitors"
        >
          <FaEye aria-hidden="true" className="text-base text-cyan-300 sm:text-lg" />
          <span>{count.toLocaleString()} Views</span>
        </p>
        <p data-counter-tracking className="inline-flex items-center gap-1.5 text-[11px] font-normal text-slate-400">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] motion-safe:animate-pulse"
          />
          Live Tracking
        </p>
      </div>
    </div>
  );
}