"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PortfolioBackground from "./components/layout/PortfolioBackground";
import Navbar from "./components/layout/Navbar";
import CertificateReturnScroll from "./components/CertificateReturnScroll";
import HeroSection from "./components/sections/HeroSection";
import StatsSection from "./components/sections/StatsSection";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ResearchSection from "./components/sections/ResearchSection";
import CertificatesSection from "./components/sections/CertificatesSection";
import ContactSection from "./components/sections/ContactSection";

// 👇 ADD AOS IMPORTS HERE
import AOS from 'aos';
import 'aos/dist/aos.css';

// Icon imports (keep all your existing ones)
import { FaLinkedin, FaGithub, FaInstagram, FaUsers, FaDownload, FaGraduationCap, FaLaptopCode, FaLightbulb, FaRocket, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaJava, FaExternalLinkAlt, FaStar, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaHeart, FaPaperPlane } from "react-icons/fa";
import { SiInfosys, SiNextdotjs, SiTypescript, SiTailwindcss, SiMysql, SiExpress } from "react-icons/si";
import { HiOutlineRocketLaunch, HiOutlineCodeBracket, HiOutlineGlobeAlt, HiOutlineAcademicCap } from "react-icons/hi2";
import { MdWorkOutline } from "react-icons/md";
import { PiCertificateBold } from "react-icons/pi";
import { useEffect, useRef } from "react"; // ✅ Already correct

export default function Home() {
  const router = useRouter();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    // ✅ No more red errors here!
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, observerOptions);

    // ✅ No more red errors here!
    const sections = document.querySelectorAll('.scroll-animate');
    sections.forEach(section => {
      observerRef.current?.observe(section);  // Optional chaining for safety
    });                                                                                                                                                                                                                                                        // Cleanup on unmount
    return () => {
      if (observerRef.current) {  // ✅ No more red errors here!
        observerRef.current.disconnect();
      }
    };
  }, []);

  // ==================== AOS INITIALIZATION USEEFFECT ====================
  useEffect(() => {
    if (typeof window !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 120,
      });
    }
  }, []);

  // ==================== HELPER FUNCTIONS ====================
  const scrollToNext = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  // ==================== DATA ARRAYS ====================
  const projects = [
    {
      title: "Smart AI Career Advisor",
      description: "A powered Platform that suggest career path based on skills and interest",
      image: "https://z-cdn-media.chatglm.cn/files/d058ecae-5b5e-4c20-b144-e1f2c4d9246a.png?auth_key=1878085922-0480a379e0264b71b049cd16268c13ef-0-f69a7dc7c67f47874ac65fae33d99934",
      tags: ["Node.js", "AI", "SQL"],
      link: "https://Smart-Career-Automation.vercel.app",
      category: "Web Apps"
    }
  ];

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
      icon: <span className="text-[9px] font-black tracking-tight text-cyan-200">ICISFT</span>,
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
      route: "/certificates/interfullstack"
    },
    {
      title: "Certificate of Completion of Employability Skills - JobReady",
      issuer: "Wadhwani Foundation",
      route: "/certificates/JobReady",
      date: "2025",
      badge: "",
      logoSrc: "/wadhwani-foundation-logo.png",
      icon: null,
      accent: "from-white to-sky-50",
      iconBg: "bg-white",
      iconText: "text-sky-600",
    },
  ];

  const activeFilter = "All";
  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const handleEmailRedirect = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    const yourEmail = 'Mrmindgamer40@gmail.com';

    const emailBody = `
👤 Name: ${name}

📧 Email: ${email}

📝 Message:
 ${message}

---
✨ Sent from Nishant Sharma's Portfolio Website
  `.trim();

    // ✅ FIXED: Extract to variable first
    const subjectText = subject || `Portfolio Contact from ${name}`;
    const encodedSubject = encodeURIComponent(subjectText);
    const encodedBody = encodeURIComponent(emailBody);

    window.location.href = `mailto:${yourEmail}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  // ==================== RETURN JSX ====================
  return (
    <main className="bg-[#0B0F1A] text-white min-h-screen relative overflow-x-hidden font-sans">


      <CertificateReturnScroll />
      <PortfolioBackground />

      <Navbar />

      <HeroSection />

      <StatsSection />

      <AboutSection />

      <SkillsSection />

      <ProjectsSection />

      <ExperienceSection />
      <ResearchSection />

      <CertificatesSection />

      <ContactSection />

      {/* CUSTOM ANIMATIONS */}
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

        @keyframes scroll-mouse {
          0% { transform: translateY(0px); }
          50% { transform: translateY(10px); }
          100% { transform: translateY(0px); }
        }
        
        .animate-scroll-mouse {
          animation: scroll-mouse 1.5s ease-in-out infinite;
        }

        @keyframes light-leak-1 {
          0% { transform: translate(0, 0) scale(1); opacity: 0.2; }
          50% { transform: translate(100px, 50px) scale(1.2); opacity: 0.3; }
          100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
        }

        .animate-light-leak-1 { animation: light-leak-1 15s infinite ease-in-out; }

        @keyframes light-leak-2 {
          0% { transform: translate(0, 0) scale(1.1); opacity: 0.2; }
          50% { transform: translate(-80px, -40px) scale(1); opacity: 0.25; }
          100% { transform: translate(0, 0) scale(1.1); opacity: 0.2; }
        }
        
        .animate-light-leak-2 { animation: light-leak-2 18s infinite ease-in-out; }

        @keyframes light-leak-3 {
          0% { transform: translate(-50%, -50%) rotate(0deg); opacity: 0.1; }
          50% { transform: translate(-40%, -60%) rotate(45deg); opacity: 0.15; }
          100% { transform: translate(-50%, -50%) rotate(0deg); opacity: 0.1; }
        }

        .animate-light-leak-3 { animation: light-leak-3 12s infinite ease-in-out; }

        @keyframes subtle-zoom {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        .animate-subtle-zoom {
          animation: subtle-zoom 20s infinite ease-in-out;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Initial state - hidden */
.scroll-animate {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), 
              transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Visible state - triggered by Intersection Observer */
.scroll-animate.animate-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Staggered delays for child elements */
.scroll-animate .stagger-1 { transition-delay: 100ms; }
.scroll-animate .stagger-2 { transition-delay: 200ms; }
.scroll-animate .stagger-3 { transition-delay: 300ms; }
.scroll-animate .stagger-4 { transition-delay: 400ms; }
.scroll-animate .stagger-5 { transition-delay: 500ms; }

/* Keep your existing fade-in-up-element for page-load animations */
.fade-in-up-element {
  opacity: 0;
  animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
        
        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in-down {
            animation: fadeInDown 1s ease-out forwards;
        }

        /* FUTURISTIC HUD RADAR ANIMATIONS */

        @keyframes radar-pulse-1 {
            0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.4; transform: translate(-50%, -50%) scale(1.02); }
        }
        .radar-pulse-1 { animation: radar-pulse-1 4s ease-in-out infinite; }

        @keyframes radar-pulse-2 {
            0%, 100% { opacity: 0.25; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.45; transform: translate(-50%, -50%) scale(1.03); }
        }
        .radar-pulse-2 { animation: radar-pulse-2 4.5s ease-in-out infinite; }

        @keyframes radar-pulse-3 {
            0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.5; transform: translate(-50%, -50%) scale(1.04); }
        }
        .radar-pulse-3 { animation: radar-pulse-3 5s ease-in-out infinite; }

        @keyframes core-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.3), inset 0 0 20px rgba(6, 182, 212, 0.1); }
            50% { box-shadow: 0 0 35px rgba(6, 182, 212, 0.5), inset 0 0 30px rgba(6, 182, 212, 0.2); }
        }
        .core-glow { animation: core-glow 2s ease-in-out infinite; }

        @keyframes core-text-glow {
            0%, 100% { text-shadow: 0 0 10px rgba(6, 182, 212, 0.5); }
            50% { text-shadow: 0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4); }
        }
        .core-text-glow { animation: core-text-glow 2s ease-in-out infinite; }

        @keyframes core-ring-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .core-ring-spin { animation: core-ring-spin 8s linear infinite; }

        @keyframes node-pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 10px currentColor; }
            50% { transform: scale(1.3); box-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
        }
        .node-pulse { animation: node-pulse 2s ease-in-out infinite; }
        .node-pulse-delay { animation: node-pulse 2s ease-in-out infinite 0.5s; }
        .node-pulse-2 { animation: node-pulse 2s ease-in-out infinite 1s; }
        .node-pulse-3 { animation: node-pulse 2s ease-in-out infinite 1.5s; }

        @keyframes line-dash { to { stroke-dashoffset: -20; } }
        .animate-line-dash { stroke-dasharray: 5, 5; animation: line-dash 1s linear infinite; }
        .animate-line-dash-delay { stroke-dasharray: 5, 5; animation: line-dash 1s linear infinite 0.25s; }
        .animate-line-dash-2 { stroke-dasharray: 5, 5; animation: line-dash 1s linear infinite 0.5s; }
        .animate-line-dash-3 { stroke-dasharray: 5, 5; animation: line-dash 1s linear infinite 0.75s; }

        @keyframes radar-scan-line {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .radar-scan-line { animation: radar-scan-line 4s linear infinite; }

        @keyframes binary-float-1 {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
            50% { transform: translateY(-8px) translateX(4px); opacity: 0.7; }
        }
        .binary-float-1 { animation: binary-float-1 3s ease-in-out infinite; }

        @keyframes binary-float-2 {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
            50% { transform: translateY(-10px) translateX(-4px); opacity: 0.7; }
        }
        .binary-float-2 { animation: binary-float-2 3.5s ease-in-out infinite; }

        @keyframes binary-float-3 {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
            50% { transform: translateY(-6px) translateX(5px); opacity: 0.7; }
        }
        .binary-float-3 { animation: binary-float-3 4s ease-in-out infinite; }

        @keyframes binary-float-4 {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
            50% { transform: translateY(-9px) translateX(-5px); opacity: 0.7; }
        }
        .binary-float-4 { animation: binary-float-4 3.2s ease-in-out infinite; }

        @keyframes corner-bracket {
            0%, 90%, 100% { opacity: 0.5; }
            95% { opacity: 1; }
        }
        .corner-bracket { animation: corner-bracket 3s ease-in-out infinite; }

        @keyframes status-blink {
            0%, 49% { opacity: 0.6; }
            50%, 100% { opacity: 0.3; }
        }
        .status-blink { animation: status-blink 1.5s steps(1) infinite; }

        @keyframes arc-fill {
            from { stroke-dashoffset: 942; }
            to { stroke-dashoffset: 235; }
        }
        .arc-fill-animation { animation: arc-fill 2.5s ease-out forwards; }

        @keyframes rocket-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }
        .rocket-float { animation: rocket-float 2s ease-in-out infinite; }

        /* FUTURISTIC HUD EXPERIENCE RADAR ANIMATIONS */

        @keyframes corner-bracket-hud {
            0%, 100% { 
                opacity: 0.7;
                border-color: rgba(34, 211, 238, 0.7);
                box-shadow: 0 0 5px rgba(34, 211, 238, 0.3);
            }
            50% { 
                opacity: 1;
                border-color: rgba(34, 211, 238, 1);
                box-shadow: 0 0 15px rgba(34, 211, 238, 0.6);
            }
        }
        .corner-bracket-hud {
            animation: corner-bracket-hud 3s ease-in-out infinite;
        }

        @keyframes corner-bracket-hud-delayed {
            0%, 100% { 
                opacity: 0.7;
                border-color: rgba(59, 130, 246, 0.7);
                box-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
            }
            50% { 
                opacity: 1;
                border-color: rgba(59, 130, 246, 1);
                box-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
            }
        }
        .corner-bracket-hud-delayed {
            animation: corner-bracket-hud-delayed 3s ease-in-out infinite 0.75s;
        }

        .scanlines-overlay {
            background: repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(34, 211, 238, 0.03) 2px,
                rgba(34, 211, 238, 0.03) 4px
            );
        }

        .hud-grid-pattern {
            background-image: 
                linear-gradient(rgba(34, 211, 238, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34, 211, 238, 0.05) 1px, transparent 1px);
            background-size: 20px 20px;
        }

        @keyframes hud-glow-top {
            0%, 100% { opacity: 0.4; transform: translateX(-50%) scaleY(1); }
            50% { opacity: 0.7; transform: translateX(-50%) scaleY(1.1); }
        }
        .hud-glow-top {
            animation: hud-glow-top 4s ease-in-out infinite;
        }

        @keyframes hud-glow-bottom {
            0%, 100% { opacity: 0.35; transform: translateX(-50%) scaleY(1); }
            50% { opacity: 0.65; transform: translateX(-50%) scaleY(1.15); }
        }
        .hud-glow-bottom {
            animation: hud-glow-bottom 4s ease-in-out infinite 1.5s;
        }

        @keyframes particle-float-1 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.7; }
            33% { transform: translate(12px, -18px) scale(1.3); opacity: 1; }
            66% { transform: translate(-6px, -28px) scale(0.9); opacity: 0.85; }
        }
        .particle-float-1 { animation: particle-float-1 7s ease-in-out infinite; }

        @keyframes particle-float-2 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.65; }
            50% { transform: translate(-14px, -22px) scale(1.4); opacity: 1; }
        }
        .particle-float-2 { animation: particle-float-2 6s ease-in-out infinite 0.8s; }

        @keyframes particle-float-3 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
            50% { transform: translate(10px, -20px) scale(1.25); opacity: 0.95; }
        }
        .particle-float-3 { animation: particle-float-3 8s ease-in-out infinite 1.5s; }

        @keyframes particle-float-4 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.7; }
            50% { transform: translate(-10px, -24px) scale(1.35); opacity: 1; }
        }
        .particle-float-4 { animation: particle-float-4 6.5s ease-in-out infinite 2s; }

        @keyframes hud-status-dot {
            0%, 100% { 
                box-shadow: 0 0 8px rgba(34, 211, 238, 0.9), 0 0 16px rgba(34, 211, 238, 0.5);
                transform: scale(1);
            }
            50% { 
                box-shadow: 0 0 14px rgba(34, 211, 238, 1), 0 0 28px rgba(34, 211, 238, 0.7);
                transform: scale(1.15);
            }
        }
        .hud-status-dot {
            animation: hud-status-dot 2s ease-in-out infinite;
        }

        @keyframes hud-status-dot-delayed {
            0%, 100% { 
                box-shadow: 0 0 8px rgba(59, 130, 246, 0.9), 0 0 16px rgba(59, 130, 246, 0.5);
                transform: scale(1);
            }
            50% { 
                box-shadow: 0 0 14px rgba(59, 130, 246, 1), 0 0 28px rgba(59, 130, 246, 0.7);
                transform: scale(1.15);
            }
        }
        .hud-status-dot-delayed {
            animation: hud-status-dot-delayed 2s ease-in-out infinite 0.5s;
        }

        @keyframes hud-title-glow {
            0%, 100% { text-shadow: 0 0 10px rgba(6, 182, 212, 0.6); }
            50% { text-shadow: 0 0 20px rgba(6, 182, 212, 0.9), 0 0 40px rgba(6, 182, 212, 0.4); }
        }
        .hud-title-glow {
            animation: hud-title-glow 3s ease-in-out infinite;
        }

        @keyframes hud-subtitle-line {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.8; }
        }
        .hud-subtitle-line {
            animation: hud-subtitle-line 2.5s ease-in-out infinite;
        }

        @keyframes hud-grid-pulse {
            0%, 100% { 
                stroke-opacity: 0.08;
                filter: drop-shadow(0 0 2px rgba(6, 182, 212, 0.2));
            }
            50% { 
                stroke-opacity: 0.15;
                filter: drop-shadow(0 0 6px rgba(6, 182, 212, 0.5));
            }
        }
        .hud-grid-pulse {
            animation: hud-grid-pulse 3.5s ease-in-out infinite;
        }

        @keyframes hud-axis-glow {
            0%, 100% { 
                stroke-opacity: 0.2;
                filter: drop-shadow(0 0 0px transparent);
            }
            50% { 
                stroke-opacity: 0.45;
                filter: drop-shadow(0 0 4px rgba(34, 211, 238, 0.5));
            }
        }
        .hud-axis-glow {
            animation: hud-axis-glow 2.5s ease-in-out infinite;
        }

        @keyframes hud-data-polygon {
            0% { 
                opacity: 0;
                filter: drop-shadow(0 0 0px transparent);
            }
            50%{
                opacity: 0.7;
            }
            100% { 
                opacity: 1;
                filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.7)) url(#hudGlow);
            }
        }
        .hud-data-polygon {
            animation: hud-data-polygon 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes hud-point-outer-ring {
            0%, 100% { 
                transform: scale(1);
                opacity: 0.5;
                stroke-width: 1.5;
            }
            50% { 
                transform: scale(1.2);
                opacity: 0.8;
                stroke-width: 2;
            }
        }
        .hud-point-outer-ring {
            animation: hud-point-outer-ring 2.5s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes hud-point-middle-ring {
            0%, 100% { 
                transform: scale(1) rotate(0deg);
                opacity: 0.65;
            }
            50% { 
                transform: scale(1.15) rotate(180deg);
                opacity: 0.95;
            }
        }
        .hud-point-middle-ring {
            animation: hud-point-middle-ring 3s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes hud-point-core {
            0%, 100% { 
                filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.8));
                transform: scale(1);
            }
            50% { 
                filter: drop-shadow(0 0 14px rgba(34, 211, 238, 1)) url(#intenseGlow);
                transform: scale(1.15);
            }
        }
        .hud-point-core {
            animation: hud-point-core 2s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes hud-label-fade {
            0% { 
                opacity: 0;
                transform: translateY(-8px);
                filter: drop-shadow(0 0 0px transparent);
            }
            100% { 
                opacity: 1;
                transform: translateY(0);
                filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.5));
            }
        }
        .hud-label-fade {
            animation: hud-label-fade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
        }

        @keyframes hud-sweep-line {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .hud-sweep-line {
            animation: hud-sweep-line 4s linear infinite;
        }

        @keyframes hud-center-core {
            0%, 100% { 
                filter: drop-shadow(0 0 15px rgba(34, 211, 238, 1)) url(#intenseGlow);
                transform: scale(1);
            }
            50% { 
                filter: drop-shadow(0 0 25px rgba(34, 211, 238, 1)) url(#intenseGlow);
                transform: scale(1.08);
            }
        }
        .hud-center-core {
            animation: hud-center-core 2.2s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes hud-center-inner {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(0.92); }
        }
        .hud-center-inner {
            animation: hud-center-inner 2s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes hud-stats-divider {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.7; }
        }
        .hud-stats-divider {
            animation: hud-stats-divider 3s ease-in-out infinite;
        }

        @keyframes hud-stat-value {
            0%, 100% { 
                text-shadow: 0 0 10px rgba(34, 211, 238, 0.6);
            }
            50% { 
                text-shadow: 0 0 18px rgba(34, 211, 238, 0.9), 0 0 36px rgba(34, 211, 238, 0.4);
            }
        }
        .hud-stat-value {
            animation: hud-stat-value 2.5s ease-in-out infinite;
        }

        /* COMING SOON CARD ANIMATIONS */
        @keyframes pulse-glow {
            0%, 100% {
                opacity: 0.3;
                transform: translate(-50%, -50%) scale(1);
            }
            50% {
                opacity: 0.6;
                transform: translate(-50%, -50%) scale(1.3);
            }
        }
        .pulse-glow {
            animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes rotate-ring {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }
        .rotate-ring {
            animation: rotate-ring 8s linear infinite;
        }

        @keyframes float-particle-1 {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.6;
            }
            25% {
                transform: translate(30px, -40px) scale(1.3);
                opacity: 1;
            }
            50% {
                transform: translate(60px, -20px) scale(0.9);
                opacity: 0.7;
            }
            75% {
                transform: translate(30px, 20px) scale(1.1);
                opacity: 0.9;
            }
        }
        .particle-1 {
            top: 20%;
            left: 15%;
            animation: float-particle-1 6s ease-in-out infinite;
        }

        @keyframes float-particle-2 {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.5;
            }
            33% {
                transform: translate(-40px, -30px) scale(1.4);
                opacity: 0.9;
            }
            66% {
                transform: translate(-20px, 30px) scale(0.8);
                opacity: 0.6;
            }
        }
        .particle-2 {
            top: 70%;
            right: 20%;
            animation: float-particle-2 7s ease-in-out infinite 1s;
        }

        @keyframes float-particle-3 {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.7;
            }
            50% {
                transform: translate(35px, 25px) scale(1.2);
                opacity: 1;
            }
        }
        .particle-3 {
            top: 30%;
            right: 25%;
            animation: float-particle-3 5s ease-in-out infinite 0.5s;
        }

        @keyframes float-particle-4 {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.6;
            }
            50% {
                transform: translate(-25px, -35px) scale(1.3);
                opacity: 0.95;
            }
        }
        .particle-4 {
            bottom: 25%;
            left: 20%;
            animation: float-particle-4 6.5s ease-in-out infinite 1.5s;
        }

        @keyframes float-particle-5 {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.8;
            }
            33% {
                transform: translate(20px, -25px) scale(1.15);
                opacity: 1;
            }
            66% {
                transform: translate(-15px, 15px) scale(0.95);
                opacity: 0.75;
            }
        }
        .particle-5 {
            top: 50%;
            left: 10%;
            animation: float-particle-5 5.5s ease-in-out infinite 2s;
        }

        @keyframes typing-cursor {
            0%, 100% {
                opacity: 1;
            }
            50% {
                opacity: 0;
            }
        }
        .typing-cursor {
            animation: typing-cursor 1s steps(1) infinite;
        }

        @keyframes orbit-dot-1 {
            0% {
                transform: rotate(0deg) translateX(45px) rotate(0deg);
            }
            100% {
                transform: rotate(360deg) translateX(45px) rotate(-360deg);
            }
        }
        .orbit-dot-1 {
            animation: orbit-dot-1 4s linear infinite;
        }

        @keyframes orbit-dot-2 {
            0% {
                transform: rotate(120deg) translateX(45px) rotate(-120deg);
            }
            100% {
                transform: rotate(480deg) translateX(45px) rotate(-480deg);
            }
        }
        .orbit-dot-2 {
            animation: orbit-dot-2 4s linear infinite;
        }

        @keyframes orbit-dot-3 {
            0% {
                transform: rotate(240deg) translateX(45px) rotate(-240deg);
            }
            100% {
                transform: rotate(600deg) translateX(45px) rotate(-600deg);
            }
        }
        .orbit-dot-3 {
            animation: orbit-dot-3 4s linear infinite;
        }

        @keyframes shimmer-effect {
            0% {
                background-position: -200% center;
            }
            100% {
                background-position: 200% center;
            }
        }
        .shimmer-text {
            background: linear-gradient(
                90deg,
                #06b6d4 0%,
                #22d3ee 25%,
                #67e8f9 50%,
                #22d3ee 75%,
                #06b6d4 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shimmer-effect 3s linear infinite;
        }

        @keyframes border-glow {
            0%, 100% {
                box-shadow: 0 0 15px rgba(34, 211, 238, 0.2), inset 0 0 15px rgba(34, 211, 238, 0.1);
            }
            50% {
                box-shadow: 0 0 25px rgba(34, 211, 238, 0.4), inset 0 0 25px rgba(34, 211, 238, 0.2);
            }
        }
        .coming-soon-card:hover {
            animation: border-glow 2s ease-in-out infinite;
        }

        @keyframes rocket-icon-bounce {
            0%, 100% {
                transform: translateY(0) scale(1);
            }
            50% {
                transform: translateY(-8px) scale(1.05);
            }
        }
        .rocket-icon-bounce {
            animation: rocket-icon-bounce 2s ease-in-out infinite;
        }

        /* 🆕 ANIMATED DOTTED CONNECTION LINE STYLES (SHIFTED RIGHT BY +35px) */

        @keyframes dotted-path-flow {
            0% {
                stroke-dashoffset: 0;
            }
            100% {
                stroke-dashoffset: -36;
            }
        }

        .dotted-path-base {
            animation: dotted-path-flow 3s linear infinite;
        }

        @keyframes dotted-path-glow-flow {
            0% {
                stroke-dashoffset: 0;
                opacity: 0.2;
            }
            50% {
                opacity: 0.5;
            }
            100% {
                stroke-dashoffset: -40;
                opacity: 0.2;
            }
        }

        .dotted-path-glow {
            animation: dotted-path-glow-flow 4s linear infinite;
        }

        /* Traveling dots along shifted-right path */
        @keyframes dot-travel {
            0% {
                offset-distance: 0%;
                opacity: 0;
                transform: scale(0.5);
            }
            10% {
                opacity: 1;
                transform: scale(1.2);
            }
            90% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                offset-distance: 100%;
                opacity: 0;
                transform: scale(0.5);
            }
        }

        /* 🔥 UPDATED: Path shifted RIGHT by +35px */
        .traveling-dot {
            offset-path: path('M 455 200 Q 632 152, 792 200');
            animation: dot-travel 4s ease-in-out infinite;
        }

        .dot-1 {
            animation-delay: 0s;
            animation-duration: 3.5s;
        }

        .dot-2 {
            animation-delay: 0.9s;
            animation-duration: 3.8s;
        }

        .dot-3 {
            animation-delay: 1.8s;
            animation-duration: 3.6s;
        }

        .dot-4 {
            animation-delay: 2.7s;
            animation-duration: 4s;
        }

        /* Endpoint pulse animations - Start point (Cyan) - SHIFTED */
        @keyframes endpoint-pulse-outer-anim {
            0%, 100% {
                r: 10;
                opacity: 0.15;
            }
            50% {
                r: 16;
                opacity: 0.25;
            }
        }

        .endpoint-pulse-outer {
            animation: endpoint-pulse-outer-anim 2.5s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes endpoint-pulse-middle-anim {
            0%, 100% {
                r: 6;
                opacity: 0.3;
            }
            50% {
                r: 9;
                opacity: 0.5;
            }
        }

        .endpoint-pulse-middle {
            animation: endpoint-pulse-middle-anim 2.5s ease-in-out infinite 0.3s;
            transform-origin: center;
        }

        @keyframes endpoint-core-anim {
            0%, 100% {
                r: 3;
                filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.8));
            }
            50% {
                r: 4;
                filter: drop-shadow(0 0 12px rgba(34, 211, 238, 1)) url(#endpointGlow);
            }
        }

        .endpoint-core {
            animation: endpoint-core-anim 2s ease-in-out infinite;
            transform-origin: center;
        }

        /* Endpoint pulse animations - End point (Purple) - SHIFTED */
        @keyframes endpoint-pulse-outer-end-anim {
            0%, 100% {
                r: 10;
                opacity: 0.15;
            }
            50% {
                r: 16;
                opacity: 0.25;
            }
        }

        .endpoint-pulse-outer-end {
            animation: endpoint-pulse-outer-end-anim 2.5s ease-in-out infinite 0.5s;
            transform-origin: center;
        }

        @keyframes endpoint-pulse-middle-end-anim {
            0%, 100% {
                r: 6;
                opacity: 0.3;
            }
            50% {
                r: 9;
                opacity: 0.5;
            }
        }

        .endpoint-pulse-middle-end {
            animation: endpoint-pulse-middle-end-anim 2.5s ease-in-out infinite 0.8s;
            transform-origin: center;
        }

        @keyframes endpoint-core-end-anim {
            0%, 100% {
                r: 3;
                filter: drop-shadow(0 0 6px rgba(192, 132, 252, 0.8));
            }
            50% {
                r: 4;
                filter: drop-shadow(0 0 12px rgba(192, 132, 252, 1)) url(#endpointGlow);
            }
        }

        .endpoint-core-end {
            animation: endpoint-core-end-anim 2s ease-in-out infinite 0.4s;
            transform-origin: center;
        }

        /* Connection line container hover effect */
        .connection-line-container:hover .dotted-path-base {
            opacity: 0.8;
            stroke-width: 3;
        }

        .connection-line-container:hover .traveling-dot {
            filter: drop-shadow(0 0 15px currentColor) url(#dotGlow);
        }
            /* ══════════════════════════════════════════════════════════ */
/* 🆕 EXTERNAL CONTACT ICON ANIMATIONS                      */
/* ══════════════════════════════════════════════════════════ */

/* Slow Ping Animation - Outer Ring */
@keyframes ping-slow {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.08;
  }
}

/* Pulse Ring Animation - Middle Ring */
@keyframes pulse-ring {
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.75;
    transform: scale(1.06);
  }
}

/* Floating Icon Animation - Core Circle */
@keyframes float-icon {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(4deg);
  }
}

/* Core Glow Pulse Effect */
@keyframes core-glow-pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.85;
  }
}

/* Glowing Icon Effect - Envelope Symbol */
@keyframes glow-icon {
  0%, 100% {
    filter: drop-shadow(0 0 12px rgba(34, 211, 238, 1)) drop-shadow(0 0 24px rgba(59, 130, 246, 0.7));
    opacity: 1;
  }
  50% {
    filter: drop-shadow(0 0 18px rgba(34, 211, 238, 1)) drop-shadow(0 0 36px rgba(59, 130, 246, 0.9));
    opacity: 0.88;
  }
}

/* Orbiting Dot 1 - Cyan (Top Position) */
@keyframes orbit-dot-1 {
  0% {
    transform: translate(-50%, -50%) rotate(0deg) translateX(40px) rotate(0deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg) translateX(40px) rotate(-360deg);
  }
}

/* Orbiting Dot 2 - Blue (Bottom Left) */
@keyframes orbit-dot-2 {
  0% {
    transform: translate(-25%, 40%) rotate(120deg) translateX(36px) rotate(-120deg);
  }
  100% {
    transform: translate(-25%, 40%) rotate(480deg) translateX(36px) rotate(-480deg);
  }
}

/* Orbiting Dot 3 - Violet (Right Side) */
@keyframes orbit-dot-3 {
  0% {
    transform: translate(45%, -50%) rotate(240deg) translateX(38px) rotate(-240deg);
  }
  100% {
    transform: translate(45%, -50%) rotate(600deg) translateX(38px) rotate(-600deg);
  }
}

/* Orbiting Dot 4 - White Tiny (Extra) */
@keyframes orbit-dot-4 {
  0% {
    transform: translate(12%, -15%) rotate(60deg) translateX(32px) rotate(-60deg);
  }
  100% {
    transform: translate(12%, -15%) rotate(420deg) translateX(32px) rotate(-420deg);
  }
}

/* Sparkle Effect 1 - Top Right */
@keyframes sparkle-1 {
  0%, 100% {
    opacity: 0;
    transform: scale(0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.3) rotate(180deg);
  }
}

/* Sparkle Effect 2 - Right Side */
@keyframes sparkle-2 {
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.1);
  }
}

/* Sparkle Effect 3 - Upper Right */
@keyframes sparkle-3 {
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.2);
  }
}

/* Sparkle Effect 4 - Bottom Left */
@keyframes sparkle-4 {
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 0.85;
    transform: scale(1);
  }
}
  /* ══════════════════════════════════════════════════════════ */
/* 🆕 RESPONSIVE ORBIT ANIMATIONS - WORKS ON EVERY SCREEN   */
/* ══════════════════════════════════════════════════════════ */

@keyframes orbit-dot-1-responsive {
  0% {
    transform: translate(-50%, -50%) rotate(0deg) translateX(clamp(18px, 4.5vw, 28px)) rotate(0deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg) translateX(clamp(18px, 4.5vw, 28px)) rotate(-360deg);
  }
}

@keyframes orbit-dot-2-responsive {
  0% {
    transform: translate(-25%, 40%) rotate(120deg) translateX(clamp(16px, 4vw, 26px)) rotate(-120deg);
  }
  100% {
    transform: translate(-25%, 40%) rotate(480deg) translateX(clamp(16px, 4vw, 26px)) rotate(-480deg);
  }
}

@keyframes orbit-dot-3-responsive {
  0% {
    transform: translate(45%, -50%) rotate(240deg) translateX(clamp(17px, 4.2vw, 27px)) rotate(-240deg);
  }
  100% {
    transform: translate(45%, -50%) rotate(600deg) translateX(clamp(17px, 4.2vw, 27px)) rotate(-600deg);
  }
}

@keyframes orbit-dot-4-responsive {
  0% {
    transform: translate(12%, -15%) rotate(60deg) translateX(clamp(14px, 3.5vw, 22px)) rotate(-60deg);
  }
  100% {
    transform: translate(12%, -15%) rotate(420deg) translateX(clamp(14px, 3.5vw, 22px)) rotate(-420deg);
  }
}
      `}</style>

    </main>
  );
}
