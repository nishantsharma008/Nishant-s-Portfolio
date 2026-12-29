"use client";

import Link from "next/link";
import ScrollToExplore from "../ScrollToExplore";
import {
  FaDownload,
  FaGraduationCap,
  FaLaptopCode,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";
import {
  CodeBlock as JourneyCode,
  GlobeHemisphereWest as JourneyGlobe,
  RocketLaunch as JourneyRocket,
  SquaresFour as JourneyProjects,
} from "@phosphor-icons/react";
import {
  Code,
  RocketLaunch,
  Brain,
  CalendarBlank,
} from "@phosphor-icons/react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative max-w-6xl mx-auto px-6 py-20 z-10 scroll-animate"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-cyan-200 to-white text-transparent bg-clip-text">
            Get to Know More
          </h2>

          <h2 className="text-6xl font-bold mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-200 mb-6 leading-relaxed">
            I&apos;m a passionate Full Stack Developer who loves building
            scalable web applications and solving real-world problems.
          </p>

          <div className="flex flex-col gap-3 mb-6">
            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:border-cyan-500/50 hover:bg-white/10 hover:shadow-lg cursor-default group">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <FaGraduationCap className="text-cyan-400 text-sm" />
              </div>
              <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
                B.Tech CSE Student
              </span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10 hover:shadow-lg cursor-default group">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <FaLaptopCode className="text-blue-400 text-sm" />
              </div>
              <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
                MERN Stack Developer
              </span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:border-green-500/50 hover:bg-white/10 hover:shadow-lg cursor-default group">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <FaLightbulb className="text-green-400 text-sm" />
              </div>
              <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
                Problem Solver
              </span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:border-yellow-500/50 hover:bg-white/10 hover:shadow-lg cursor-default group">
              <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                <FaRocket className="text-yellow-400 text-sm" />
              </div>
              <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
                Always Learning
              </span>
            </div>
          </div>

          <Link
  href="/cv"
  prefetch={false}
  className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-xl text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-cyan-500/20"
>
            <FaDownload aria-hidden="true" />
            Download CV
          </Link>
        </div>

        {/* Holographic developer core */}
        <div className="about-core-wrap">
          <div
            className="about-core"
            role="img"
            aria-label="Developer core: over 2 years of experience, over 3 projects, skills and growth."
          >
            <div className="about-core__halo" aria-hidden="true" />
            <div className="about-core__orbit about-core__orbit--outer" aria-hidden="true" />
            <div className="about-core__orbit about-core__orbit--middle" aria-hidden="true" />
            <div className="about-core__orbit about-core__orbit--inner" aria-hidden="true" />
            <div className="about-core__face" aria-hidden="true" />
            <div className="about-core__scan" aria-hidden="true" />

            <div className="about-core__center" aria-hidden="true">
              <Code size={27} weight="duotone" />
              <strong>2+</strong>
              <span>YEARS</span>
            </div>

            <div className="about-core__node about-core__node--top" aria-hidden="true">
              <Brain size={18} weight="duotone" />
              <span>SKILLS</span>
            </div>

            <div className="about-core__node about-core__node--right" aria-hidden="true">
              <Code size={18} weight="bold" />
              <span>3+ PROJECTS</span>
            </div>

            <div className="about-core__node about-core__node--bottom" aria-hidden="true">
              <RocketLaunch size={18} weight="fill" />
              <span>GROWTH</span>
            </div>

            <div className="about-core__node about-core__node--left" aria-hidden="true">
              <CalendarBlank size={18} weight="duotone" />
              <span>2+ YRS</span>
            </div>
          </div>

          <div className="about-core__caption">
            <span>2+</span> Years Experience
          </div>
        </div>
      </div>

      {/* Existing journey */}
      <div className="mt-24">
        <h3 className="text-2xl font-bold mb-12 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
          My Journey <span className="text-cyan-400">So Far</span>
        </h3>

        <div className="relative">
          <div className="hidden md:block absolute top-5 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-400/50 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            <div className="flex flex-col items-center text-center group">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border-2 border-cyan-500 flex items-center justify-center mb-4 z-10 group-hover:scale-110 transition-transform">
                <JourneyCode weight="duotone" aria-hidden="true" className="text-cyan-400" />
              </div>
              <h4 className="text-lg font-bold text-cyan-400">2022</h4>
              <p className="text-white font-medium mt-1 text-sm">Started Coding</p>
              <p className="text-gray-200 text-xs mt-2">
                Began my journey into the tech world.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border-2 border-blue-500 flex items-center justify-center mb-4 z-10 group-hover:scale-110 transition-transform">
                <JourneyGlobe weight="duotone" aria-hidden="true" className="text-blue-400" />
              </div>
              <h4 className="text-lg font-bold text-blue-400">2023</h4>
              <p className="text-white font-medium mt-1 text-sm">Exploring Web Dev</p>
              <p className="text-gray-200 text-xs mt-2">
                Dived deep into frontend &amp; frameworks.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border-2 border-green-500 flex items-center justify-center mb-4 z-10 group-hover:scale-110 transition-transform">
                <JourneyRocket weight="duotone" aria-hidden="true" className="text-green-400" />
              </div>
              <h4 className="text-lg font-bold text-green-400">2024</h4>
              <p className="text-white font-medium mt-1 text-sm">Implementation</p>
              <p className="text-gray-200 text-xs mt-2">
                Started building real projects effectively.
              </p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border-2 border-yellow-500 flex items-center justify-center mb-4 z-10 group-hover:scale-110 transition-transform">
                <JourneyProjects weight="duotone" aria-hidden="true" className="text-yellow-400" />
              </div>
              <h4 className="text-lg font-bold text-yellow-400">2025</h4>
              <p className="text-white font-medium mt-1 text-sm">
                Building Strong Projects
              </p>
              <p className="text-gray-200 text-xs mt-2">
                Deploying new projects and web apps now!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <ScrollToExplore href="#skills" />
      </div>
    </section>
  );
}
