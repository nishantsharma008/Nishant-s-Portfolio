"use client";

import VisitorCounter from "../VisitorCounter";
import {
  FaEnvelope,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaHeart,
} from "react-icons/fa";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineBriefcase,
} from "react-icons/hi2";

export default function ContactSection() {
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
  return (
    <section id="contact" className="relative max-w-6xl mx-auto px-6 py-24 z-10">
        {/* Background Glows */}
        <div className="absolute inset-x-0 top-10 mx-auto h-80 max-w-5xl rounded-full bg-violet-600/10 blur-3xl"></div>
        <div className="absolute right-4 top-20 h-64 w-64 rounded-full bg-blue-500/12 blur-3xl"></div>
        <div className="absolute left-4 bottom-24 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl"></div>

        {/* Main Grid Layout */}
        <div className="relative z-10 grid gap-10 text-left lg:grid-cols-[0.95fr_1.05fr] lg:items-start">

          {/* LEFT COLUMN - Contact Info */}
          <div className="justify-self-start">
            <button
              type="button"
              className="mb-4 inline-flex items-center justify-center rounded-lg border border-blue-300/35 bg-blue-500/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-100 shadow-[0_0_22px_rgba(59,130,246,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200/80 hover:bg-blue-500/25 hover:text-white hover:shadow-[0_0_18px_rgba(96,165,250,0.9),0_0_44px_rgba(37,99,235,0.62)] focus:outline-none focus:ring-2 focus:ring-blue-300/60"
            >
              Get In Touch
            </button>

            <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
              Contact <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">Me</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>

            {/* Contact Details */}
            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-4">
                <HiOutlineEnvelope className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">Email</p>
                  <p className="mt-1 text-sm text-slate-300">Mrmindgamer40@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <HiOutlinePhone className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">Phone</p>
                  <p className="mt-1 text-sm text-slate-300">+91 76508 06943</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <HiOutlineMapPin className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">Location</p>
                  <p className="mt-1 text-sm text-slate-300">Himachal Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <HiOutlineBriefcase className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">Availability</p>
                  <p className="mt-1 text-sm text-slate-300">Available for freelance, and Learning </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Wrapper for Form + External Icon */}
          <div className="relative w-full max-w-[25.5rem] justify-self-center pt-16 lg:justify-self-end lg:pt-20">

            {/* ============================================== */}
            {/* 🆕 ANIMATED ICON - OUTSIDE CARD, UPPER RIGHT  */}
            {/* ============================================== */}

            {/* ✅ FIX 1: Responsive Positioning */}
            <div
              className="absolute -right-2 sm:-right-4 md:-right-6 lg:-right-8 z-30 pointer-events-none"
              style={{
                top: '0px',
                transform: 'translateZ(0)'
              }}
            >

              {/* ✅ FIX 2: Outer Ring - Responsive Size */}
              <div
                className="absolute inset-0 w-14 sm:w-16 md:w-18 lg:w-20 h-14 sm:h-16 md:h-18 lg:h-20 rounded-full border-2 border-cyan-400/25"
                style={{
                  animation: 'contact-original-ping-slow 2.5s ease-in-out infinite'
                }}
              ></div>

              {/* ✅ FIX 3: Middle Ring - Responsive Size */}
              <div
                className="absolute inset-[4px] sm:inset-[5px] md:inset-[6px] w-11 sm:w-14 md:w-[72px] lg:w-[72px] h-11 sm:h-14 md:h-[72px] lg:h-[72px] rounded-full border border-blue-400/35"
                style={{
                  animation: 'contact-original-pulse-ring 2s ease-in-out infinite'
                }}
              ></div>

              {/* ✅ FIX 4: Inner Core - Responsive Size */}
              <div
                className="relative w-12 sm:w-14 md:w-16 lg:w-16 h-12 sm:h-14 md:h-16 lg:h-16 rounded-full bg-gradient-to-br from-cyan-500/25 via-blue-600/20 to-violet-600/25 backdrop-blur-md border-2 border-cyan-400/50 flex items-center justify-center shadow-[0_0_25px_sm:[0_0_30px]_md:[0_0_35px]_rgba(34,211,238,0.7),0_0_50px_sm:[0_0_60px]_md:[0_0_70px]_rgba(59,130,246,0.4),inset_0_0_10px_sm:[inset_0_0_12px]_md:[inset_0_0_15px]_rgba(34,211,238,0.15)"
                style={{
                  animation: 'contact-original-float-icon 3s ease-in-out infinite'
                }}
              >
                <div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/10 to-transparent opacity-60"
                  style={{ animation: 'contact-original-core-glow-pulse 2s ease-in-out infinite' }}
                ></div>

                {/* ✅ FIX 5: Icon Text Size */}
                <FaEnvelope
                  className="relative text-lg sm:text-xl md:text-2xl text-cyan-200 z-10"
                  style={{
                    filter: 'drop-shadow(0 0_8px_sm:[0_0_10px]_md:[0_0_12px]_rgba(34,211,238,1)) drop-shadow(0 0_16px_sm:[0_0_20px]_md:[0_0_24px]_rgba(59,130,246,0.7))',
                    animation: 'contact-original-glow-icon 2.5s ease-in-out infinite'
                  }}
                />
              </div>

              {/* ✅ FIX 6: Orbit Container - Responsive */}
              <div className="absolute inset-0 w-14 sm:w-16 md:w-18 lg:w-20 h-14 sm:h-16 md:h-18 lg:h-20">

                {/* Dot 1 - Using NEW responsive animation */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-cyan-300 rounded-full shadow-[0_0_8px_sm:[0_0_12px]_rgba(103,232,245,1),0_0_16px_sm:[0_0_24px]_rgba(34,211,238,0.7)]"
                  style={{ animation: 'contact-original-orbit-dot-1-responsive 4s linear infinite' }}
                ></div>

                {/* Dot 2 */}
                <div
                  className="absolute bottom-1 sm:bottom-2 left-0 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-400 rounded-full shadow-[0_0_6px_sm:[0_0_10px]_rgba(59,130,246,1),0_0_12px_sm:[0_0_20px]_rgba(59,130,246,0.6)]"
                  style={{ animation: 'contact-original-orbit-dot-2-responsive 4s linear infinite 0.8s' }}
                ></div>

                {/* Dot 3 */}
                <div
                  className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-violet-400 rounded-full shadow-[0_0_6px_sm:[0_0_10px]_rgba(167,139,250,1),0_0_12px_sm:[0_0_20px]_rgba(139,92,246,0.6)]"
                  style={{ animation: 'contact-original-orbit-dot-3-responsive 4s linear infinite 1.6s' }}
                ></div>

                {/* Dot 4 */}
                <div
                  className="absolute top-2 sm:top-3 right-1 sm:right-2 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full shadow-[0_0_5px_sm:[0_0_8px]_rgba(255,255,255,0.9)]"
                  style={{ animation: 'contact-original-orbit-dot-4-responsive 5s linear infinite 2.2s' }}
                ></div>
              </div>

              {/* Sparkles - Already good, minor tweaks */}
              <div
                className="absolute -top-1 -right-0.5 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full"
                style={{
                  animation: 'contact-original-sparkle-1 2s ease-in-out infinite',
                  boxShadow: '0 0 6px rgba(255,255,255,0.9)'
                }}
              ></div>
              <div
                className="absolute top-1 -right-2 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-cyan-200 rounded-full"
                style={{
                  animation: 'contact-original-sparkle-2 2.5s ease-in-out infinite 0.5s',
                  boxShadow: '0 0 5px rgba(165,243,252,0.8)'
                }}
              ></div>
              <div
                className="absolute -top-1.5 right-2 w-0.5 h-0.5 bg-blue-200 rounded-full"
                style={{
                  animation: 'contact-original-sparkle-3 3s ease-in-out infinite 1s',
                  boxShadow: '0 0 4px rgba(191,219,254,0.8)'
                }}
              ></div>
              <div
                className="absolute bottom-0.5 -left-1.5 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-violet-200 rounded-full"
                style={{
                  animation: 'contact-original-sparkle-4 2.8s ease-in-out infinite 1.5s',
                  boxShadow: '0 0 5px rgba(196,181,253,0.8)'
                }}
              ></div>

            </div>
            {/* END OF EXTERNAL ANIMATED ICON */}
            {/* Contact Form Card Container */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1324]/92 p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-md sm:p-5">

              {/* Background Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/8 via-transparent to-blue-500/10"></div>

              {/* Contact Form - Gmail Redirect Enabled */}
              <form
                onSubmit={handleEmailRedirect}
                className="relative space-y-3"
              >
                {/* Name Field */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-white" htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-md border border-white/10 bg-[#070d1b]/82 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-violet-400/70"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-white" htmlFor="contact-email">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-md border border-white/10 bg-[#070d1b]/82 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-violet-400/70"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-white" htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What's this about?"
                    required
                    className="w-full rounded-md border border-white/10 bg-[#070d1b]/82 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-violet-400/70"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-white" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    placeholder="Tell me about your project..."
                    required
                    className="w-full resize-none rounded-md border border-white/10 bg-[#070d1b]/82 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-violet-400/70"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-violet-600 via-purple-600 to-blue-500 px-6 py-3 text-sm font-extrabold text-white shadow-[0_18px_42px_rgba(124,58,237,0.36)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(37,99,235,0.55)] hover:brightness-110 active:scale-[0.98]"
                >
                  Send Message
                  <FaPaperPlane className="text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="relative z-16 mt-16 border-t border-white/10 pt-8 relative">
          <div className="absolute right-0 top-12">
            <VisitorCounter />
          </div>
          {/* Let's Connect - Left Aligned */}
          <div className="flex flex-col items-start justify-center gap-5 mb-6">
            <div>
              <p className="mb-4 text-xs font-bold text-white">Let&apos;s connect</p>
              <div className="flex items-center justify-start gap-4 flex-wrap w-full">
                <a href="https://github.com/nishantsharma008" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/14">
                  <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/nishantsharma066/" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-blue-500/12">
                  <FaLinkedin />
                </a>
                <a href="https://instagram.com/_nishant._sharma" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-pink-300 transition-all duration-300 hover:-translate-y-1 hover:border-pink-300/40 hover:bg-pink-500/12">
                  <FaInstagram />
                </a>
                
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-white/10 mb-2"></div>

          {/* Copyright - Centered */}
          <div className="flex justify-center">
            
            <div className="text-center">
              <p className="text-xs text-slate-400">
              &copy; 2026 Nishant Sharma. All Rights Reserved <FaHeart className="ml-1 inline text-red-500" />
            </p>
            </div>
            
          </div>
        </footer>
      </section>
  );
}
