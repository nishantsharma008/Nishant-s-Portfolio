"use client";


import { Code2 as QuoteSparkles } from "lucide-react";
import ScrollToExplore from "../ScrollToExplore";
import { FaUsers } from "react-icons/fa";
import {
  HiOutlineRocketLaunch,
  HiOutlineCodeBracket,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { MdWorkOutline } from "react-icons/md";

export default function ExperienceSection() {
  const experienceCards = [
    {
      year: "2025 - Present",
      title: "MERN Stack Developer [Freelance]",
      description: "Building modern web applications for clients using React, Node.js, Express.js, and MySQL.",
      tags: ["React", "Node.js", "MySQL", "Tailwind CSS"],
      icon: <HiOutlineRocketLaunch className="text-cyan-300 text-xl" />,
      glow: "from-cyan-500/30 via-blue-500/10 to-transparent",
      border: "border-cyan-500/30",
      badge: "text-cyan-300",
    },
    {
      year: "2023 - 2025",
      title: "Backend Developer Interns",
      description: "Built APIs, managed databases, and implemented authentication systems.",
      tags: ["Node.js", "MySQL", "APIs"],
      icon: <MdWorkOutline className="text-blue-300 text-xl" />,
      glow: "from-blue-500/30 via-indigo-500/10 to-transparent",
      border: "border-blue-500/30",
      badge: "text-blue-300",
    },
    {
      year: "2022 - 2023",
      title: "Frontend Developer Interns",
      description: "Built responsive websites, managed design, and implemented interactivity.",
      tags: ["CSS", "Tailwind", "Bootstrap", "JavaScript"],
      icon: <HiOutlineGlobeAlt className="text-fuchsia-300 text-xl" />,
      glow: "from-fuchsia-500/30 via-purple-500/10 to-transparent",
      border: "border-fuchsia-500/30",
      badge: "text-fuchsia-300",
    },
    {
      year: "2021 - 2022",
      title: "Started Coding Journey",
      description: "Began with C and HTML, CSS, and built small projects.",
      tags: ["C", "HTML", "CSS Framework"],
      icon: <HiOutlineCodeBracket className="text-emerald-300 text-xl" />,
      glow: "from-emerald-500/30 via-cyan-500/10 to-transparent",
      border: "border-emerald-500/30",
      badge: "text-emerald-300",
    },
  ];



  return (
    <>
      <section id="experience" className="relative max-w-6xl mx-auto px-6 py-24 z-10">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
            <MdWorkOutline className="text-cyan-300 text-sm" />
            <span className="text-cyan-300 text-sm font-medium tracking-wider uppercase">My Journey</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Professional <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 text-transparent bg-clip-text">Experience</span>
          </h2>

          <p className="text-gray-400 max-w-2xl text-lg leading-relaxed">
            A timeline of my professional and learning experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)] gap-14 xl:gap-20 items-start">
          <div className="relative">
            <div className="absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/80 via-blue-500/40 to-transparent"></div>

            <div className="space-y-6">
              {experienceCards.map((card, index) => (
                <div key={card.year} className="relative pl-12">
                  <div className="absolute left-0 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/60 bg-[#090f1d] shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                    <div className="absolute inset-1 rounded-full border border-white/10 bg-cyan-400/10"></div>
                    <div className="relative">{card.icon}</div>
                  </div>

                  <article className={`group relative overflow-hidden rounded-[26px] border bg-white/5 backdrop-blur-xl p-6 shadow-[0_24px_80px_rgba(3,7,18,0.45)] transition-all duration-500 hover:-translate-y-1 hover:bg-white/10 ${card.border}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.glow} opacity-70 transition-opacity duration-500 group-hover:opacity-100`}></div>
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/10 blur-3xl opacity-20"></div>

                    <div className="relative z-10">
                      <p className={`mb-3 text-sm font-semibold tracking-[0.25em] uppercase ${card.badge}`}>
                        {card.year}
                      </p>

                      <h3 className="text-2xl font-bold text-white mb-3">
                        {card.title}
                      </h3>

                      <p className="text-gray-300 leading-relaxed mb-5 max-w-2xl">
                        {card.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs font-medium text-gray-200 backdrop-blur-md transition-colors duration-300 group-hover:border-cyan-400/30 group-hover:text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className="absolute bottom-5 right-5 text-5xl font-black text-white/5"
                      aria-hidden="true"
                    >
                      0{experienceCards.length - index}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:sticky lg:top-24 space-y-6 lg:pl-6 xl:pl-10">
            <div className="experience-showcase group relative overflow-hidden rounded-[32px] border border-cyan-400/20 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),rgba(7,10,22,0.96)_52%)] p-6 shadow-[0_30px_120px_rgba(2,6,23,0.55)]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),transparent_40%,rgba(59,130,246,0.08))]"></div>
              <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-cyan-500/20 blur-3xl"></div>
              <div className="absolute -right-10 bottom-10 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-3xl"></div>

              <div className="relative z-10 mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Creative Lab</p>
                  <h3 className="mt-2 text-2xl font-bold text-white">Building in Motion</h3>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
                  Live Growth
                </div>
              </div>

              <div className="relative mx-auto mb-6 flex h-[320px] max-w-[360px] items-center justify-center">
                <div className="absolute h-60 w-60 rounded-full border border-cyan-300/35 experience-orbit experience-orbit-slow"></div>
                <div className="absolute h-44 w-44 rounded-full border border-blue-300/30 experience-orbit experience-orbit-fast"></div>
                <div className="absolute h-52 w-52 rounded-full border border-rose-400/28 experience-orbit experience-orbit-red-one"></div>
                <div className="absolute h-68 w-68 rounded-full border border-red-400/24 experience-orbit experience-orbit-red-two"></div>
                <div className="absolute h-72 w-72 rounded-full bg-cyan-500/16 blur-3xl"></div>

                <div className="experience-float experience-float-one absolute left-10 top-8 rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">Frontend</p>
                  <p className="mt-1 text-sm font-semibold text-white">Responsive UI</p>
                </div>

                <div
                  className="experience-float experience-float-two absolute right-6 sm:right-8 md:right-8 lg:right-10 top-28 sm:top-24 md:top-26 lg:top-28 xl:top-30 rounded-2xl border border-white/12 bg-white/10 px-3 sm:px-4 py-2.5 sm:py-3 backdrop-blur-md"
                >
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-fuchsia-300/80">
                    Backend
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-white">
                    APIs & Auth
                  </p>
                </div>

                <div className="experience-float experience-float-three absolute bottom-10 left-8 rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-300/80">Database</p>
                  <p className="mt-1 text-sm font-semibold text-white">MySQL Systems</p>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: "3+", subtitle: "Projects", icon: <HiOutlineRocketLaunch className="text-cyan-300 text-lg" /> },
                  { title: "2+", subtitle: "Internships", icon: <MdWorkOutline className="text-blue-300 text-lg" /> },
                  { title: "Clients", subtitle: "Soon.....", icon: <FaUsers className="text-fuchsia-300 text-lg" /> },
                ].map((item) => (
                  <div key={item.subtitle} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/8">
                    <div className="mb-3 flex justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/6 shadow-[0_10px_30px_rgba(15,23,42,0.25)]">
                        {item.icon}
                      </div>
                    </div>
                    <p className="text-lg font-bold text-white">{item.title}</p>
                    <p className="mt-1 break-words text-[11px] uppercase tracking-[0.14em] text-gray-400 sm:text-[10px] md:text-[11px]">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="quote-card-shell relative overflow-hidden rounded-[30px] border border-fuchsia-400/45 bg-gradient-to-br from-[#171733] via-[#1d1d3d] to-[#2a1845] px-6 py-5 shadow-[0_24px_80px_rgba(76,29,149,0.34),0_0_0_1px_rgba(192,132,252,0.12)] backdrop-blur-md">
              <div className="absolute inset-0 rounded-[30px] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_50%)]"></div>
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-fuchsia-400/20 blur-3xl"></div>
              <div className="absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-indigo-300/16 blur-3xl"></div>
              <div className="quote-card-glow absolute inset-0 rounded-[30px] pointer-events-none"></div>
              <div className="relative">
                <p className="max-w-[380px] text-[1.45rem] leading-[1.45] font-semibold text-white/95 md:text-[1.7rem]">
                  I believe in consistency, curiosity, and continuous improvement.
                </p>
                <div className="quote-card-icon mt-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-fuchsia-300/40 bg-[#0b1220]/70 text-fuchsia-200 shadow-[0_0_28px_rgba(192,132,252,0.26)]">
                  <QuoteSparkles className="text-xl" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 flex justify-center">
          <ScrollToExplore href="#research" />
        </div>
      </section>

      <style jsx>{`
.experience-orbit {
          border-style: dashed;
          transform-style: preserve-3d;
          border-width: 1.5px;
          filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.22));
          transition: transform 400ms ease, opacity 400ms ease, filter 400ms ease;
        }

        @keyframes experience-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .experience-orbit-slow {
          animation: experience-orbit 18s linear infinite;
        }

        .experience-orbit-fast {
          animation: experience-orbit 10s linear infinite reverse;
        }

        .experience-orbit-red-one {
          animation: experience-orbit 14s linear infinite;
          filter: drop-shadow(0 0 12px rgba(251, 113, 133, 0.2));
        }

        .experience-orbit-red-two {
          animation: experience-orbit 22s linear infinite reverse;
          filter: drop-shadow(0 0 14px rgba(248, 113, 113, 0.18));
        }

        .experience-showcase:hover .experience-orbit {
          opacity: 1;
          filter: drop-shadow(0 0 16px rgba(34, 211, 238, 0.35));
        }

        @keyframes experience-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }

        .experience-float {
          animation: experience-float 6.8s cubic-bezier(0.37, 0, 0.2, 1) infinite;
          will-change: transform;
          transform: translateZ(0);
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.24);
          transition: transform 240ms ease, border-color 240ms ease, background-color 240ms ease, box-shadow 240ms ease;
        }

        .experience-showcase:hover .experience-float {
          border-color: rgba(255, 255, 255, 0.18);
          background-color: rgba(255, 255, 255, 0.12);
          box-shadow: 0 22px 60px rgba(15, 23, 42, 0.34);
        }

        .experience-float:hover {
          transform: translate3d(0, -4px, 0) scale(1.02);
        }

        .experience-float-one {
          animation-duration: 7.2s;
          animation-delay: 0s;
        }

        .experience-float-two {
          animation-duration: 6.4s;
          animation-delay: 0.8s;
        }

        .experience-float-three {
          animation-duration: 7.8s;
          animation-delay: 1.4s;
        }

        @keyframes quote-card-glow {
          0%, 100% {
            box-shadow:
              inset 0 0 0 1px rgba(192, 132, 252, 0.08),
              0 0 0 rgba(192, 132, 252, 0);
            opacity: 0.75;
          }
          50% {
            box-shadow:
              inset 0 0 0 1px rgba(216, 180, 254, 0.16),
              0 0 32px rgba(192, 132, 252, 0.14);
            opacity: 1;
          }
        }

        .quote-card-glow {
          animation: quote-card-glow 4.5s ease-in-out infinite;
        }

        .quote-card-shell {
          cursor: pointer;
          transform: translateZ(0);
          transition:
            transform 260ms ease,
            border-color 260ms ease,
            box-shadow 260ms ease;
        }

        .quote-card-shell:hover,
        .quote-card-shell:active {
          border-color: rgba(232, 121, 249, 0.82);
          box-shadow:
            0 28px 90px rgba(126, 34, 206, 0.42),
            0 0 44px rgba(217, 70, 239, 0.34),
            0 0 0 1px rgba(240, 171, 252, 0.28);
          transform: translateY(-4px) scale(1.015);
        }

        .quote-card-shell:hover .quote-card-glow,
        .quote-card-shell:active .quote-card-glow {
          animation-duration: 1.8s;
          box-shadow:
            inset 0 0 0 1px rgba(250, 232, 255, 0.24),
            inset 0 0 38px rgba(217, 70, 239, 0.16),
            0 0 54px rgba(217, 70, 239, 0.38),
            0 0 92px rgba(129, 140, 248, 0.22);
          opacity: 1;
        }

        .quote-card-icon {
          transition:
            transform 260ms ease,
            border-color 260ms ease,
            box-shadow 260ms ease,
            color 260ms ease;
        }

        .quote-card-shell:hover .quote-card-icon,
        .quote-card-shell:active .quote-card-icon {
          border-color: rgba(250, 232, 255, 0.74);
          color: rgb(250, 232, 255);
          box-shadow:
            0 0 30px rgba(217, 70, 239, 0.42),
            0 0 54px rgba(129, 140, 248, 0.24);
          transform: translateY(-2px) scale(1.08);
        }

        
      `}</style>
    </>
  );
}