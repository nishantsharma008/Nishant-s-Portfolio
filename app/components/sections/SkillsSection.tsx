"use client";
import { useEffect } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaJava,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiExpress,
} from "react-icons/si";
import { HiOutlineCodeBracket } from "react-icons/hi2";
import { OtherSkills, SkillsQuote } from "./SkillsExtras";
import ScrollToExplore from "../ScrollToExplore";

export default function SkillsSection() {
  useEffect(() => {
    const section = document.getElementById("skills");
    if (!section || !("IntersectionObserver" in window)) return;

    const radars = Array.from(
      section.querySelectorAll<SVGSVGElement>(
        'svg[viewBox="-92 -54 398 388"], svg[viewBox="-108 -61 475 403"]'
      )
    );
    const visible = new Set<SVGSVGElement>();

    const syncAnimations = () => {
      radars.forEach((radar) => {
        if (visible.has(radar) && !document.hidden) {
          radar.unpauseAnimations();
        } else {
          radar.pauseAnimations();
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const radar = entry.target as SVGSVGElement;
          if (entry.isIntersecting) visible.add(radar);
          else visible.delete(radar);
        });
        syncAnimations();
      },
      { rootMargin: "150px 0px" }
    );

    syncAnimations();
    radars.forEach((radar) => observer.observe(radar));
    document.addEventListener("visibilitychange", syncAnimations);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncAnimations);
      radars.forEach((radar) => radar.unpauseAnimations());
    };
  }, []);

  return (
    <section id="skills" className="relative max-w-6xl mx-auto px-6 py-24 z-10 scroll-animate">
    
            {/* HEADER SECTION */}
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
                <HiOutlineCodeBracket className="text-cyan-400 text-sm" />
                <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">My Expertise</span>
              </div>
    
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                Technical <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Skills</span>
              </h2>
    
              <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
                I work with a variety of technologies to build modern, efficient web applications.
              </p>
            </div>
    
            {/* MOBILE RADAR - 55% LARGER - ERROR FIXED */}
            <div className="lg:hidden flex justify-center items-center mb-12">
              <div className="relative bg-gradient-to-br from-black via-slate-950 to-blue-950 border-2 border-cyan-500/40 rounded-3xl px-4 py-4 overflow-visible w-full max-w-[400px] shadow-2xl shadow-cyan-500/20 group hover:border-cyan-400/60 hover:shadow-cyan-400/30 transition-all duration-700">
    
                {/* Corner Brackets */}
                <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-lg corner-bracket-hud"></div>
                <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-cyan-400/70 rounded-tr-lg corner-bracket-hud-delayed"></div>
                <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-cyan-400/70 rounded-bl-lg corner-bracket-hud"></div>
                <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-cyan-400/70 rounded-br-lg corner-bracket-hud-delayed"></div>
    
                {/* Background Effects */}
                <div className="absolute inset-0 pointer-events-none opacity-5 scanlines-overlay"></div>
                <div className="absolute inset-0 opacity-[0.03] hud-grid-pattern"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-cyan-500/20 via-cyan-500/5 to-transparent blur-2xl hud-glow-top"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-gradient-to-t from-blue-600/15 via-blue-600/5 to-transparent blur-2xl hud-glow-bottom"></div>
    
                {/* Particles */}
                <div className="absolute top-12 left-10 w-1.5 h-1.5 bg-cyan-400 rounded-full particle-float-1 shadow-lg shadow-cyan-400/80"></div>
                <div className="absolute top-20 right-14 w-1 h-1 bg-blue-400 rounded-full particle-float-2 shadow-lg shadow-blue-400/80"></div>
                <div className="absolute bottom-20 left-16 w-1.5 h-1.5 bg-cyan-300 rounded-full particle-float-3 shadow-lg shadow-cyan-300/80"></div>
                <div className="absolute bottom-16 right-12 w-1 h-1 bg-blue-300 rounded-full particle-float-4 shadow-lg shadow-blue-400/80"></div>
    
                {/* Title */}
                <div className="relative z-10 mb-1">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/90 hud-status-dot"></div>
                    <h3 className="text-xl font-bold text-cyan-300 tracking-wider uppercase drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] hud-title-glow">
                      Skills Overview
                    </h3>
                    <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/90 hud-status-dot-delayed"></div>
                  </div>
                  <div className="mt-2 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent hud-subtitle-line"></div>
                </div>
    
                {/* SVG Container */}
                <div className="relative w-full pt-0 pb-8 px-1 max-w-[392px] mx-auto relative z-10 overflow-visible">
                  <svg viewBox="-92 -54 398 388"
                    className="w-full h-full relative z-10 hover:scale-[1.02] transition-transform duration-500"
                    style={{ overflow: 'visible' }}
                    preserveAspectRatio="xMidYMid meet">
                    <defs>
                      <linearGradient id="hudFillGradientMobile" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.75">
                          <animate attributeName="stop-color" values="#06b6d4;#0ea5e9;#06b6d4" dur="3s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.55">
                          <animate attributeName="stop-color" values="#3b82f6;#2563eb;#3b82f6" dur="3s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#1e40af" stopOpacity="0.45" />
                      </linearGradient>
    
                      <linearGradient id="hudStrokeGradientMobile" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
                        <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
                      </linearGradient>
    
                      <filter id="hudGlowMobile" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="7" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
    
                      <filter id="intenseGlowMobile" x="-100%" y="-100%" width="300%" height="300%">
                        <feGaussianBlur stdDeviation="9" result="blur" />
                        <feComponentTransfer in="blur" result="boost">
                          <feFuncA type="linear" slope="1.7" />
                        </feComponentTransfer>
                        <feMerge>
                          <feMergeNode in="boost" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
    
                    {/* Grid Polygons */}
                    {[0.18, 0.36, 0.54, 0.72, 0.9, 1].map((scale, i) => (
                      <polygon
                        key={`grid-mobile-${i}`}
                        points="116,19 238,104 200,306 26,306 -16,104"
                        fill="none"
                        stroke={`rgba(6, 182, 212, ${0.06 + i * 0.04})`}
                        strokeWidth={i === 5 ? "4" : i >= 3 ? "2" : "1.1"}
                        transform={`translate(110 163) scale(${scale}) translate(-110 -163)`}
                        className={i >= 4 ? 'hud-grid-pulse' : ''}
                      />
                    ))}
    
                    {/* Axis Lines */}
                    {[[116, 19], [238, 104], [200, 306], [26, 306], [-16, 104]].map(([x, y], i) => (
                      <line
                        key={`axis-mobile-${i}`}
                        x1="110"
                        y1="163"
                        x2={x}
                        y2={y}
                        stroke="rgba(34, 211, 238, 0.28)"
                        strokeWidth="1.7"
                        className="hud-axis-glow"
                        style={{ animationDelay: `${i * 0.25}s` }}
                      />
                    ))}
    
                    {/* Data Polygon */}
                    <polygon
                      points="110,56 216,116 184,270 36,270 4,116"
                      fill="url(#hudFillGradientMobile)"
                      stroke="url(#hudStrokeGradientMobile)"
                      strokeWidth="4.2"
                      strokeLinejoin="round"
                      className="hud-data-polygon"
                      style={{ filter: 'drop-shadow(0 0 30px rgba(6, 182, 212, 0.9)) url(#hudGlowMobile)' }}
                    >
                      <animate
                        attributeName="points"
                        values="110,56 216,116 184,270 36,270 4,116;110,51 220,114 190,280 30,280 0,114;110,56 216,116 184,270 36,270 4,116"
                        dur="4s"
                        repeatCount="indefinite"
                      />
                    </polygon>
    
                    {/* ✅✅✅ Data Points - FIXED SYNTAX ✅✅✅ */}
                    {
                      [[110, 56], [216, 116], [184, 270], [36, 270], [4, 116]].map(([x, y], idx) => (
                        <g key={`pt-mobile-${idx}`} className="cursor-pointer group/hud-point">
                          <circle cx={x} cy={y} r="19" fill="none" stroke="#22d3ee" strokeWidth="2.3" opacity="0.5" className="hud-point-outer-ring" style={{ animationDelay: `${idx * 0.35}s` }}>
                            <animate attributeName="r" values="17;25;17" dur="2.5s" repeatCount="indefinite" begin={`${idx * 0.35}`} />
                            <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2.5s" repeatCount="indefinite" begin={`${idx * 0.35}`} />
                          </circle>
                          <circle cx={x} cy={y} r="11.5" fill="none" stroke="#3b82f6" strokeWidth="2.8" opacity="0.65" className="hud-point-middle-ring" style={{ animationDelay: `${idx * 0.35 + 0.15}` }}>
                            <animate attributeName="r" values="10;14;10" dur="2s" repeatCount="indefinite" begin={`${idx * 0.35 + 0.15}`} />
                          </circle>
                          <circle cx={x} cy={y} r="8" fill="#22d3ee" className="hud-point-core" style={{ filter: 'url(#intenseGlowMobile)', animationDelay: `${idx * 0.2}` }}>
                            <animate attributeName="r" values="7;10;7" dur="1.8s" repeatCount="indefinite" begin={`${idx * 0.2}`} />
                          </circle>
                          <circle cx={x} cy={y} r="3.5" fill="white" opacity="0.95" />
                        </g>
                      ))
                    }
    
                    {/* All 5 Labels */}
                    <text x="110" y="-1" textAnchor="middle" fill="#e0f2fe" fontSize="15" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))' }}>Frontend</text>
    
                    <text x="248" y="112" textAnchor="start" fill="#e0f2fe" fontSize="15" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.15s', filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))' }}>Backend</text>
    
                    <text x="208" y="344" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.3s', filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))' }}>Database</text>
    
                    <text x="18" y="344" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.45s', filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))' }}>Tools</text>
    
                    <text x="-36" y="112" textAnchor="end" fill="#e0f2fe" fontSize="15" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.6s', filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))' }}>Solving</text>
    
                    {/* Center Line */}
                    <line x1="110" y1="163" x2="110" y2="19" stroke="url(#hudStrokeGradientMobile)" strokeWidth="4" opacity="0.74" className="hud-sweep-line" style={{ transformOrigin: '110px 163px', filter: 'drop-shadow(0 0 18px rgba(34, 211, 238, 1))' }} />
    
                    {/* Center Point */}
                    <circle cx="110" cy="163" r="15" fill="black" stroke="#22d3ee" strokeWidth="4.5" className="hud-center-core" style={{ filter: 'drop-shadow(0 0 25px rgba(34, 211, 238, 1)) url(#intenseGlowMobile)' }} />
                    <circle cx="110" cy="163" r="6.5" fill="#22d3ee" opacity="1" className="hud-center-inner" />
                  </svg>
                </div>
    
                {/* Stats Section */}
                <div className="mt-4 relative z-10">
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mb-3 hud-stats-divider"></div>
                  <div className="grid grid-cols-5 gap-2 px-1">
                    {[
                      { label: 'FE', value: '90%', delay: '0s' },
                      { label: 'BE', value: '85%', delay: '0.1s' },
                      { label: 'DB', value: '80%', delay: '0.2s' },
                      { label: 'SV', value: '88%', delay: '0.3s' },
                      { label: 'TL', value: '92%', delay: '0.4s' }
                    ].map((stat, i) => (
                      <div key={i} className="text-center group/hud-stat">
                        <div className="text-sm font-mono font-black text-cyan-300 group-hover/hud-stat:text-cyan-200 transition-colors duration-300 hud-stat-value" style={{ animationDelay: stat.delay, textShadow: '0 0 13px rgba(34, 211, 238, 0.8)', filter: `drop-shadow(0 0 ${i % 2 === 0 ? '11' : '9'}px rgba(34, 211, 238, 0.7))` }}>
                          {stat.value}
                        </div>
                        <div className="text-[9px] font-mono font-bold text-blue-400/70 mt-1 tracking-wider hud-stat-label">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
    
              </div>
            </div>
    
            {/* DESKTOP GRID LAYOUT */}
            <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-start">
    
              {/* LEFT COLUMN - Skills Content */}
              <div className="space-y-8">
    
                <div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-cyan-400">
                    <div className="w-10 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                    Tech Stack
                  </h3>
    
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaHtml5 className="text-4xl text-orange-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">HTML5</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaCss3Alt className="text-4xl text-blue-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">CSS3</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaJs className="text-4xl text-yellow-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">JavaScript</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-600/50 hover:bg-blue-600/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <SiTypescript className="text-4xl text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">TypeScript</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaReact className="text-4xl text-cyan-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">React</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-black/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <SiNextdotjs className="text-4xl text-white mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Next.js</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-green-500/50 hover:bg-green-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaNodeJs className="text-4xl text-green-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Node.js</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-gray-400/50 hover:bg-gray-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <SiExpress className="text-4xl text-gray-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Express.js</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-400/50 hover:bg-blue-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <SiMysql className="text-4xl text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">MySQL</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <SiTailwindcss className="text-4xl text-cyan-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Tailwind CSS</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-orange-600/50 hover:bg-orange-600/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaGitAlt className="text-4xl text-orange-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Git</p>
                    </div>
    
                    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                      <FaJava className="text-4xl text-red-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-xs text-center text-gray-300 font-medium">Java</p>
                    </div>
                  </div>
                </div>
    
                <OtherSkills />
    
              </div>
    
              {/* RIGHT COLUMN - DESKTOP RADAR - MOVED RIGHT (CORRECT) */}
              <div className="lg:sticky lg:top-24 flex justify-end items-start -mt-28 translate-x-6 sm:translate-x-10 lg:translate-x-16 xl:translate-x-24 2xl:translate-x-32">
    
                <div className="relative bg-gradient-to-br from-black via-slate-950 to-blue-950 border-2 border-cyan-500/40 rounded-3xl px-5 py-5 md:px-6 md:py-6 overflow-visible w-full max-w-[520px] shadow-2xl shadow-cyan-500/20 group hover:border-cyan-400/60 hover:shadow-cyan-400/30 transition-all duration-700">
    
                  {/* Corner Brackets */}
                  <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-lg corner-bracket-hud"></div>
                  <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-cyan-400/70 rounded-tr-lg corner-bracket-hud-delayed"></div>
                  <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-cyan-400/70 rounded-bl-lg corner-bracket-hud"></div>
                  <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-cyan-400/70 rounded-br-lg corner-bracket-hud-delayed"></div>
    
                  {/* Background Effects */}
                  <div className="absolute inset-0 pointer-events-none opacity-5 scanlines-overlay"></div>
                  <div className="absolute inset-0 opacity-[0.03] hud-grid-pattern"></div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-cyan-500/20 via-cyan-500/5 to-transparent blur-2xl hud-glow-top"></div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-gradient-to-t from-blue-600/15 via-blue-600/5 to-transparent blur-2xl hud-glow-bottom"></div>
    
                  {/* Particles */}
                  <div className="absolute top-12 left-10 w-1.5 h-1.5 bg-cyan-400 rounded-full particle-float-1 shadow-lg shadow-cyan-400/80"></div>
                  <div className="absolute top-20 right-14 w-1 h-1 bg-blue-400 rounded-full particle-float-2 shadow-lg shadow-blue-400/80"></div>
                  <div className="absolute bottom-20 left-16 w-1.5 h-1.5 bg-cyan-300 rounded-full particle-float-3 shadow-lg shadow-cyan-300/80"></div>
                  <div className="absolute bottom-16 right-12 w-1 h-1 bg-blue-300 rounded-full particle-float-4 shadow-lg shadow-blue-400/80"></div>
    
                  {/* Title */}
                  <div className="relative z-10 mb-2">
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/90 hud-status-dot"></div>
                      <h3 className="text-xl font-bold text-cyan-300 tracking-wider uppercase drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] hud-title-glow">
                        Skills Overview
                      </h3>
                      <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/90 hud-status-dot-delayed"></div>
                    </div>
                    <div className="mt-2 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent hud-subtitle-line"></div>
                  </div>
    
                  {/* SVG Container */}
                  <div className="relative w-full pt-0 pb-8 px-3 max-w-[508px] mx-auto relative z-10 overflow-visible">
                    <svg viewBox="-108 -61 475 403"
                      className="w-full h-full relative z-10 hover:scale-[1.01] transition-transform duration-500"
                      style={{ overflow: 'visible' }}
                      preserveAspectRatio="xMidYMid meet">
    
                      <defs>
                        <linearGradient id="hudFillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.75">
                            <animate attributeName="stop-color" values="#06b6d4;#0ea5e9;#06b6d4" dur="3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.55">
                            <animate attributeName="stop-color" values="#3b82f6;#2563eb;#3b82f6" dur="3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.45" />
                        </linearGradient>
    
                        <linearGradient id="hudStrokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
                          <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
                        </linearGradient>
    
                        <filter id="hudGlow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="6.5" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
    
                        <filter id="intenseGlow" x="-100%" y="-100%" width="300%" height="300%">
                          <feGaussianBlur stdDeviation="8.5" result="blur" />
                          <feComponentTransfer in="blur" result="boost">
                            <feFuncA type="linear" slope="1.65" />
                          </feComponentTransfer>
                          <feMerge>
                            <feMergeNode in="boost" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
    
                      {/* Grid Polygons */}
                      {[0.18, 0.36, 0.54, 0.72, 0.9, 1].map((scale, i) => (
                        <polygon
                          key={`grid-${i}`}
                          points="140,19 290,125 243,301 37,301 -10,125"
                          fill="none"
                          stroke={`rgba(6, 182, 212, ${0.06 + i * 0.04})`}
                          strokeWidth={i === 5 ? "3.8" : i >= 3 ? "1.9" : "1.1"}
                          transform={`translate(140 160) scale(${scale}) translate(-140 -160)`}
                          className={i >= 4 ? 'hud-grid-pulse' : ''}
                          style={{ filter: i === 5 ? 'drop-shadow(0 0 7px rgba(6, 182, 212, 0.68))' : 'none' }}
                        />
                      ))}
    
                      {/* Axis Lines */}
                      {[[140, 19], [290, 125], [243, 301], [37, 301], [-10, 125]].map(([x, y], i) => (
                        <line
                          key={`axis-${i}`}
                          x1="140"
                          y1="160"
                          x2={x}
                          y2={y}
                          stroke="rgba(34, 211, 238, 0.29)"
                          strokeWidth="1.7"
                          className="hud-axis-glow"
                          style={{ animationDelay: `${i * 0.25}s` }}
                        />
                      ))}
    
                      {/* Data Polygon */}
                      <polygon
                        points="140,47 264,135 224,269 56,269 16,135"
                        fill="url(#hudFillGradient)"
                        stroke="url(#hudStrokeGradient)"
                        strokeWidth="4.2"
                        strokeLinejoin="round"
                        className="hud-data-polygon"
                        style={{ filter: 'drop-shadow(0 0 30px rgba(6, 182, 212, 0.88)) url(#hudGlow)' }}
                      >
                        <animate
                          attributeName="points"
                          values="140,47 264,135 224,269 56,269 16,135;140,42 268,131 230,278 50,278 12,131;140,47 264,135 224,269 56,269 16,135"
                          dur="4s"
                          repeatCount="indefinite"
                        />
                      </polygon>
    
                      {/* Data Points */}
                      {
                        [[140, 47], [264, 135], [224, 269], [56, 269], [16, 135]].map(([x, y], idx) => (
                          <g key={`pt-${idx}`} className="cursor-pointer group/hud-point">
                            <circle cx={x} cy={y} r="20" fill="none" stroke="#22d3ee" strokeWidth="2.3" opacity="0.5" className="hud-point-outer-ring" style={{ animationDelay: `${idx * 0.35}s` }}>
                              <animate attributeName="r" values="18;26;18" dur="2.5s" repeatCount="indefinite" begin={`${idx * 0.35}`} />
                              <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2.5s" repeatCount="indefinite" begin={`${idx * 0.35}`} />
                            </circle>
                            <circle cx={x} cy={y} r="12" fill="none" stroke="#3b82f6" strokeWidth="2.9" opacity="0.65" className="hud-point-middle-ring" style={{ animationDelay: `${idx * 0.35 + 0.15}` }}>
                              <animate attributeName="r" values="11;15;11" dur="2s" repeatCount="indefinite" begin={`${idx * 0.35 + 0.15}`} />
                            </circle>
                            <circle cx={x} cy={y} r="8.5" fill="#22d3ee" className="hud-point-core" style={{ filter: 'url(#intenseGlow)', animationDelay: `${idx * 0.2}` }}>
                              <animate attributeName="r" values="7.5;10.5;7.5" dur="1.8s" repeatCount="indefinite" begin={`${idx * 0.2}`} />
                            </circle>
                            <circle cx={x} cy={y} r="3.8" fill="white" opacity="0.95" />
                          </g>
                        ))
                      }
    
                      {/* Labels */}
                      <text x="140" y="-1" textAnchor="middle" fill="#e0f2fe" fontSize="17" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 1))' }}>Frontend</text>
    
                      <text x="302" y="131" textAnchor="start" fill="#e0f2fe" fontSize="17" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.15s', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 1))' }}>Backend</text>
    
                      <text x="252" y="335" textAnchor="middle" fill="#e0f2fe" fontSize="16" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.3s', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 1))' }}>Database</text>
    
                      <text x="26" y="335" textAnchor="middle" fill="#e0f2fe" fontSize="16" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.45s', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 1))' }}>Tools</text>
    
                      <text x="-38" y="131" textAnchor="end" fill="#e0f2fe" fontSize="17" fontFamily="Arial, sans-serif" fontWeight="800" className="hud-label-fade" style={{ animationDelay: '0.6s', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 1))' }}>Solving</text>
    
                      {/* Center Line */}
                      <line x1="140" y1="160" x2="140" y2="19" stroke="url(#hudStrokeGradient)" strokeWidth="3.8" opacity="0.74" className="hud-sweep-line" style={{ transformOrigin: '140px 160px', filter: 'drop-shadow(0 0 19px rgba(34, 211, 238, 1))' }} />
    
                      {/* Center Point */}
                      <circle cx="140" cy="160" r="15" fill="black" stroke="#22d3ee" strokeWidth="4.8" className="hud-center-core" style={{ filter: 'drop-shadow(0 0 26px rgba(34, 211, 238, 1)) url(#intenseGlow)' }} />
                      <circle cx="140" cy="160" r="7" fill="#22d3fe" opacity="1" className="hud-center-inner" />
                    </svg>
                  </div>
    
                  {/* Stats Section */}
                  <div className="mt-4 relative z-10">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mb-3 hud-stats-divider"></div>
                    <div className="grid grid-cols-5 gap-2 px-1">
                      {[
                        { label: 'FE', value: '90%', delay: '0s' },
                        { label: 'BE', value: '85%', delay: '0.1s' },
                        { label: 'DB', value: '80%', delay: '0.2s' },
                        { label: 'SV', value: '88%', delay: '0.3s' },
                        { label: 'TL', value: '92%', delay: '0.4s' }
                      ].map((stat, i) => (
                        <div key={i} className="text-center group/hud-stat">
                          <div className="text-sm font-mono font-black text-cyan-300 group-hover/hud-stat:text-cyan-200 transition-colors duration-300 hud-stat-value" style={{ animationDelay: stat.delay, textShadow: '0 0 13px rgba(34, 211, 238, 0.75)', filter: `drop-shadow(0 0 ${i % 2 === 0 ? '11' : '9'}px rgba(34, 211, 238, 0.65))` }}>
                            {stat.value}
                          </div>
                          <div className="text-[9px] font-mono font-bold text-blue-400/70 mt-1 tracking-wider hud-stat-label">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
    
                </div>
              </div>
            </div>
    
            {/* MOBILE SKILL CARDS */}
            <div className="lg:hidden space-y-8 mt-8">
    
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-cyan-400">
                  <div className="w-10 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                  Tech Stack
                </h3>
    
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaHtml5 className="text-4xl text-orange-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">HTML5</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaCss3Alt className="text-4xl text-blue-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">CSS3</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaJs className="text-4xl text-yellow-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">JavaScript</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-600/50 hover:bg-blue-600/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <SiTypescript className="text-4xl text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">TypeScript</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaReact className="text-4xl text-cyan-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">React</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-black/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <SiNextdotjs className="text-4xl text-white mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Next.js</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-green-500/50 hover:bg-green-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaNodeJs className="text-4xl text-green-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Node.js</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-gray-400/50 hover:bg-gray-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <SiExpress className="text-4xl text-gray-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Express.js</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-blue-400/50 hover:bg-blue-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <SiMysql className="text-4xl text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">MySQL</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <SiTailwindcss className="text-4xl text-cyan-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Tailwind CSS</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-orange-600/50 hover:bg-orange-600/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaGitAlt className="text-4xl text-orange-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Git</p>
                  </div>
    
                  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 hover:-translate-y-1 skill-card">
                    <FaJava className="text-4xl text-red-500 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-xs text-center text-gray-300 font-medium">Java</p>
                  </div>
                </div>
              </div>
    
              <OtherSkills />
            </div>
    
            {/* QUOTE SECTION */}
            <SkillsQuote />

            <div className="mt-20">
              <ScrollToExplore href="#projects" />
            </div>
          </section>
  );
}