"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaAward,
  FaExpand,
  FaExternalLinkAlt,
  FaHeart,
  FaTimes,
} from "react-icons/fa";
import {
  HiOutlineBriefcase,
  HiOutlineChatAlt2,
  HiOutlineLightBulb,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from "react-icons/hi";

export default function JobReadyEmployabilityPage() {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  return (
    <main className="infosys-detail jobready-detail bg-[#0B0F1A] text-white min-h-screen relative overflow-x-hidden font-sans">
      {/* Background */}
      <div
        className="fixed inset-0 z-0 bg-gradient-to-br from-[#0B0F1A] via-[#0f172a] to-[#1a103c]"
        aria-hidden="true"
      />

      <div
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-15 bg-pink-600/40 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-15 bg-rose-600/30 blur-3xl" />
      </div>

      {/* Glass navbar */}
      <nav className="infosys-nav" aria-label="Certificate navigation">
        <div className="infosys-nav__inner">
          <div className="infosys-nav__left">
            <Link
              href="/#home"
              className="infosys-nav__logo"
              aria-label="Nishant Sharma — home"
            >
              <Image
                src="/nishant-signature.png"
                alt=""
                width={1880}
                height={640}
                priority
              />
            </Link>

            <Link
              href="/#certificates"
              scroll={false}
              className="infosys-nav__back"
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) return;

                let canRestore = false;

                try {
                  const raw = sessionStorage.getItem("portfolio-certificate-position");

                  if (raw) {
                    const saved = JSON.parse(raw);

                    if (
                      saved.route === window.location.pathname &&
                      typeof saved.top === "number" &&
                      Number.isFinite(saved.top)
                    ) {
                      sessionStorage.setItem(
                        "portfolio-certificate-position",
                        JSON.stringify({ ...saved, returning: true })
                      );
                      canRestore = true;
                    }
                  }
                } catch {
                  // Fall back to normal hash navigation.
                }

                if (!canRestore) {
                  event.preventDefault();
                  window.location.assign("/#certificates");
                }
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5.5 9.5V21h13V9.5M9.5 21v-7h5v7" />
              </svg>
              <span>Back to Certificates</span>
            </Link>
          </div>

          <span className="infosys-nav__label">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2.75H6.75A1.75 1.75 0 0 0 5 4.5v15a1.75 1.75 0 0 0 1.75 1.75h10.5A1.75 1.75 0 0 0 19 19.5V7.75L14 2.75Z" />
              <path d="M14 2.75v5h5M8.5 12h7M8.5 15.5h7M8.5 19h4" />
            </svg>
            <span>Professional Skills</span>
          </span>
        </div>
      </nav>

      {/* Original content */}
      <section className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 mb-6">
          <FaAward
            className="text-pink-300 text-base animate-pulse"
            aria-hidden="true"
          />
          <span className="text-pink-300 text-sm font-medium tracking-wider uppercase">
            Professional Development
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          <span className="jobready-title--pink">Certificate</span>{" "}
          <span className="jobready-title--white">of</span>{" "}
          <span className="jobready-title--blue">Completion</span>{" "}
          <span className="jobready-title--white">of</span>{" "}
          <span className="jobready-title--purple">Employability</span>{" "}
          <span className="jobready-title--cyan">Skills</span>{" "}
          <span className="jobready-title--white">-</span>{" "}
          <span className="jobready-title--pink">JobReady</span>
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-8 text-gray-400">
          <span className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-green-400"
              aria-hidden="true"
            />
            Issued by:{" "}
            <strong className="text-white">Wadhwani Foundation</strong>
          </span>

          <span aria-hidden="true">|</span>

          <span>
            Date: <strong className="text-white">2025</strong>
          </span>
        </div>

        <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-3xl">
          Successfully completed comprehensive employability skills program
          covering professional communication, workplace ethics, problem-solving
          strategies, teamwork collaboration, and career readiness for the
          modern job market.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Certificate image */}
          <div className="relative group order-2 lg:order-1 lg:col-span-1">
            <div
              className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-fuchsia-500/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 md:p-6 shadow-2xl">
              <button
                type="button"
                className="relative block w-full aspect-[1.06/1] rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-pink-500/50 transition-all cursor-pointer hover:scale-[1.02] bg-white"
                onClick={() => setIsImageModalOpen(true)}
                aria-label="View JobReady certificate in full size"
              >
                <Image
                  src="/jobready.jpeg"
                  alt="JobReady Employability Certificate - Wadhwani Foundation"
                  fill
                  sizes="(max-width: 1023px) 90vw, 560px"
                  className="object-contain p-2 sm:p-3 md:p-4"
                  priority
                  quality={95}
                />

                <span
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="flex flex-col items-center gap-2 text-white">
                    <FaExpand className="text-3xl animate-bounce" />
                    <span className="text-sm font-semibold">
                      Click to View Full Size
                    </span>
                  </span>
                </span>
              </button>

              <p className="text-center text-xs text-gray-500 mt-4 italic">
                Click image to view full size
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-pink-300 mb-4">
                Skills Developed
              </h3>

              <div className="infosys-skills jobready-skills">
                <span>
                  <HiOutlineUsers aria-hidden="true" />
                  Soft Skills
                </span>
                <span>
                  <HiOutlineChatAlt2 aria-hidden="true" />
                  Communication
                </span>
                <span>
                  <HiOutlineShieldCheck aria-hidden="true" />
                  Professional Ethics
                </span>
                <span>
                  <HiOutlineLightBulb aria-hidden="true" />
                  Problem Solving
                </span>
                <span>
                  <HiOutlineUserGroup aria-hidden="true" />
                  Teamwork
                </span>
                <span>
                  <HiOutlineBriefcase aria-hidden="true" />
                  Career Readiness
                </span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-blue-300 mb-4">
                Certification Details
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Issuing Organization</span>
                  <span className="text-white text-right">
                    Wadhwani Foundation
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Program Name</span>
                  <span className="text-white text-right">JobReady</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Year Completed</span>
                  <span className="text-white text-right">2025</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Status</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                      aria-hidden="true"
                    />
                    Certified
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3 w-full">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group relative w-full inline-flex items-center justify-center gap-2.5
                  bg-gradient-to-r from-pink-600 to-rose-600
                  px-8 py-3.5 rounded-xl text-white font-bold
                  overflow-hidden transition-all duration-300
                  hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50
                  active:scale-95 text-sm
                "
              >
                <span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"
                  aria-hidden="true"
                />

                <span
                  className="absolute inset-0 bg-pink-400/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                  aria-hidden="true"
                />

                <FaExternalLinkAlt
                  className="relative z-10 text-base group-hover:animate-bounce"
                  aria-hidden="true"
                />

                <span className="relative z-10">Verify Certificate</span>
              </a>

              <Link
                href="/#contact"
                className="
                  w-full px-8 py-3.5 rounded-xl
                  border-2 border-white/25
                  text-white font-bold hover:bg-white/10
                  hover:border-white/40 hover:shadow-lg
                  transition-all duration-300
                  text-center text-sm
                  flex items-center justify-center gap-2
                "
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>

                Questions? Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full-screen image preview */}
      {isImageModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-[fadeIn_0.3s_ease-out_forwards]"
          onClick={() => setIsImageModalOpen(false)}
        >
          <button
            type="button"
            aria-label="Close certificate preview"
            className="absolute top-4 right-4 z-[110] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:rotate-90 hover:scale-110"
            onClick={(event) => {
              event.stopPropagation();
              setIsImageModalOpen(false);
            }}
          >
            <FaTimes className="text-2xl" aria-hidden="true" />
          </button>

          <div className="absolute top-4 left-4 z-[110] px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm">
            Click outside the image to close
          </div>

          <div
            className="relative max-w-6xl max-h-[90vh] w-full animate-[scaleIn_0.3s_ease-out_forwards]"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className="absolute -inset-4 bg-gradient-to-r from-pink-500/30 via-rose-500/30 to-fuchsia-500/30 rounded-3xl blur-2xl opacity-75"
              aria-hidden="true"
            />

            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh]">
              <Image
                src="/jobready.jpeg"
                alt="JobReady Employability Certificate, full size"
                width={1200}
                height={900}
                className="object-contain w-full h-auto max-h-[85vh]"
                priority
                quality={100}
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 pt-8 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center">
            <p className="text-sm text-slate-400">
              &copy; 2026 Nishant Sharma. All Rights Reserved{" "}
              <FaHeart
                className="ml-1 inline text-red-500 animate-pulse"
                aria-hidden="true"
              />
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}