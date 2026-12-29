"use client";

import ScrollToExplore from "../ScrollToExplore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLayoutEffect } from "react";
import { FaExternalLinkAlt, FaReact, FaStar } from "react-icons/fa";
import { SiInfosys } from "react-icons/si";
import { PiCertificateBold } from "react-icons/pi";

const certificates = [
  {
    title: "Infoysis Course Completion Certificate In Backend Python",
    issuer: "Infoysis",
    date: "April 2026",
    badge: "",
    icon: <SiInfosys className="text-blue-500 text-2xl" />,
    accent: "from-white to-blue-50",
    iconBg: "bg-white",
    iconText: "text-blue-500",
    route: "/certificates/infosys",
  },
  {
    title: "ICISFT Rayat Bahra Research Paper 2026",
    issuer: "ICISFT",
    date: "March 2026",
    badge: "",
    icon: (
      <span className="text-[9px] font-black tracking-tight text-cyan-200">
        ICISFT
      </span>
    ),
    accent: "from-cyan-950 to-[#071b2f]",
    iconBg: "bg-cyan-950/80",
    iconText: "text-cyan-200",
    route: "/certificates/ICISFT",
  },
  {
    title: "Completion of my Intern In Full Stack Development Certificated",
    issuer: "Full Stack Development",
    date: "2024",
    badge: "",
    icon: <FaReact className="text-fuchsia-300 text-2xl" />,
    accent: "from-fuchsia-950 to-[#240b2d]",
    iconBg: "bg-fuchsia-950/80",
    iconText: "text-fuchsia-300",
    route: "/certificates/interfullstack",
  },
  {
    title: "Certificate of Completion of Employability Skills - JobReady",
    issuer: "Wadhwani Foundation",
    date: "2025",
    badge: "",
    logoSrc: "/wadhwani-foundation-logo.png",
    icon: null,
    accent: "from-white to-sky-50",
    iconBg: "bg-white",
    iconText: "text-sky-600",
    route: "/certificates/JobReady",
  },
];

export default function CertificatesSection() {
  const router = useRouter();

  useLayoutEffect(() => {
    let saved: { route: string; top: number; returning?: boolean };

    try {
      const raw = sessionStorage.getItem("portfolio-certificate-position");
      if (!raw) return;
      saved = JSON.parse(raw);
      if (!saved.returning || typeof saved.top !== "number") return;
    } catch {
      return;
    }

    const card = Array.from(
      document.querySelectorAll<HTMLElement>("[data-certificate-route]")
    ).find((item) => item.dataset.certificateRoute === saved.route);

    if (!card) return;

    const restore = () => {
      const target = window.scrollY + card.getBoundingClientRect().top - saved.top;
      window.scrollTo({ top: Math.max(0, target), behavior: "instant" });
    };

    restore();

    const frame = requestAnimationFrame(() => {
      restore();

      try {
        sessionStorage.removeItem("portfolio-certificate-position");
      } catch {
        // Position was already restored.
      }

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        card.animate(
          [
            { boxShadow: "0 0 0 0 rgba(167, 139, 250, 0)" },
            { boxShadow: "0 0 25px 3px rgba(167, 139, 250, 0.45)" },
            { boxShadow: "0 0 0 0 rgba(167, 139, 250, 0)" }
          ],
          { duration: 1400, easing: "ease-out" }
        );
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);



  return (
    <section
      id="certificates"
      className="relative max-w-6xl mx-auto px-6 py-24 z-10"
    >
      <div className="absolute inset-x-0 top-16 mx-auto h-72 max-w-4xl rounded-full bg-purple-600/10 blur-3xl" />
      <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-violet-500/12 blur-3xl" />
      <div className="absolute left-0 bottom-16 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mb-8 flex items-start justify-between gap-6">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2">
            <PiCertificateBold className="text-violet-300 text-sm" />
            <span className="text-violet-200 text-sm font-medium tracking-wider uppercase">
              My Achievements
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
            Certificates
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Here are some of my certifications and achievements.
          </p>
        </div>

        <div className="hidden shrink-0 items-center justify-center sm:flex">
          <div className="relative h-32 w-32">
            <div className="absolute inset-4 rounded-full bg-amber-400/25 blur-2xl" />
            <div className="absolute left-7 top-20 h-14 w-6 rotate-12 rounded-b-md bg-slate-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
            <div className="absolute right-7 top-20 h-14 w-6 -rotate-12 rounded-b-md bg-slate-950 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
            <div className="absolute inset-2 rounded-full border border-white/15 bg-gradient-to-br from-slate-700 via-slate-900 to-black p-3 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-amber-300/30 bg-gradient-to-br from-slate-800 to-slate-950">
                <FaStar className="text-4xl text-amber-300 drop-shadow-[0_0_18px_rgba(251,191,36,0.8)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mb-6 flex">
        <button className="rounded-lg border border-violet-400/50 bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(139,92,246,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(139,92,246,0.38)]">
          All
        </button>
      </div>

      <div className="relative z-10 space-y-4">
        {certificates.map((certificate) => (
          <article
            key={certificate.title}
            data-certificate-route={certificate.route}
            className="group relative overflow-hidden rounded-xl border border-white/8 bg-[#0c1426]/86 p-4 shadow-[0_16px_45px_rgba(0,0,0,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/35 hover:bg-[#111a31]/92 hover:shadow-[0_20px_60px_rgba(88,28,135,0.26)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-violet-500/0 to-violet-500/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative flex items-start gap-3 sm:items-center sm:gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${certificate.accent} ${certificate.iconText} shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_12px_28px_rgba(0,0,0,0.28)] sm:h-16 sm:w-16`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-md ${certificate.iconBg} sm:h-11 sm:w-11`}
                >
                  {certificate.badge ? (
                    <span className="text-sm font-black">
                      {certificate.badge}
                    </span>
                  ) : certificate.logoSrc ? (
                    <Image
                      src={certificate.logoSrc}
                      alt={`${certificate.issuer} logo`}
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                  ) : (
                    certificate.icon
                  )}
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold leading-snug text-white sm:text-lg">
                  {certificate.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                  {certificate.issuer}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Issued: {certificate.date}
                </p>
              </div>

              <button
                onClick={(event) => {
                  const card = event.currentTarget.closest("article");
                  try {
                    if (card) {
                      sessionStorage.setItem(
                        "portfolio-certificate-position",
                        JSON.stringify({
                          route: certificate.route,
                          top: card.getBoundingClientRect().top
                        })
                      );
                    }
                  } catch {
                    // Navigation still works without storage.
                  }
                  router.push(certificate.route);
                }}
                className="absolute bottom-0 right-0 inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-indigo-300 transition-colors duration-300 hover:bg-indigo-500/10 hover:text-indigo-200 sm:static sm:px-3 sm:py-2 sm:text-sm cursor-pointer"
              >
                Visit
                <FaExternalLinkAlt className="text-[10px]" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="relative z-10 mt-8 flex justify-center">
        <button
          onClick={() => {
            const certSection = document.getElementById("certificates");
            if (certSection) {
              certSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="group inline-flex min-w-[15.5rem] items-center justify-center gap-3 rounded-[1.35rem] bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-500 px-7 py-4 text-base font-extrabold text-white shadow-[0_18px_42px_rgba(124,58,237,0.42)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(124,58,237,0.55)] sm:min-w-[18rem] sm:px-9 sm:text-lg"
        >
          View All Certificates
          <PiCertificateBold className="text-xl transition-transform duration-300 group-hover:rotate-12 sm:text-2xl" />
        </button>
      </div>

      <div className="mt-20 flex justify-center">
        <ScrollToExplore href="#contact" />
      </div>
    </section>
  );
}