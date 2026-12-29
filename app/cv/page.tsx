"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaDownload,
  FaFileAlt,
  FaHeart,
  FaHome,
} from "react-icons/fa";

export default function CVPage() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const [scrollY, setScrollY] = useState(0);
  const [showEntrance, setShowEntrance] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    let secondFrame = 0;

    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setShowEntrance(true);
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  return (
    <main className="cv-page">
      {/* Background */}
      <div className="cv-background" aria-hidden="true">
        <div
          className="cv-background__image cv-background__image--primary"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${
              mousePosition.y * 0.02
            }px)`,
          }}
        >
          <Image
            src="/Screenshot 2026-05-10 162537.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="cv-background__photo"
          />
        </div>

        <div
          className="cv-background__image cv-background__image--secondary"
          style={{
            transform: `translate(${-mousePosition.x * 0.03}px, ${
              -mousePosition.y * 0.03
            }px) scale(1.08)`,
          }}
        >
          <Image
            src="/Screenshot 2026-05-10 162537.png"
            alt=""
            fill
            sizes="100vw"
            className="cv-background__photo"
          />
        </div>

        <div className="cv-background__grid" />
        <div className="cv-background__overlay" />

        <div
          className="cv-background__scroll-shade"
          style={{
            opacity: Math.min(scrollY / 500, 0.8),
          }}
        />
      </div>

      {/* Floating navigation */}
      <nav className="cv-nav" aria-label="CV page navigation">
        <div className="cv-nav__inner">
          <div className="cv-nav__left">
            <Link
              href="/#home"
              className="cv-nav__logo"
              aria-label="Nishant Sharma — home"
            >
              <Image
                src="/nishant-signature.png"
                alt=""
                width={1880}
                height={640}
                className="cv-nav__signature"
                priority
              />
            </Link>

            <Link href="/#about" className="cv-nav__back">
              <FaHome aria-hidden="true" />
              <span>Back to About</span>
            </Link>
          </div>

          <a href="#resume-preview" className="cv-nav__resume">
            <FaFileAlt aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>
      </nav>

      <section
        className={`cv-content${showEntrance ? " cv-content--enter" : ""}`}
      >
        <div className="cv-intro">
          <span className="cv-intro__eyebrow">
            <FaFileAlt aria-hidden="true" />
            PROFESSIONAL PROFILE
          </span>

          <h1>
            My <span>CV</span>
          </h1>

          <p>
            A comprehensive overview of my skills, experience &amp;
            professional achievements
          </p>

          <div className="cv-intro__line" aria-hidden="true" />
        </div>

        <div className="cv-card-wrap">
          <div className="cv-card" id="resume-preview">
            <div className="cv-card__header">
              <div>
                <h2>Nishant Sharma</h2>
                <p>Full Stack Developer</p>
              </div>

              <div className="cv-card__updated">
                <span aria-hidden="true" />
                Updated 2027
              </div>
            </div>

            {/* Resume image */}
            <div className="cv-preview">
              <Image
                src="/Nishant_Sharma_Resume.png"
                alt="Resume of Nishant Sharma"
                fill
                priority
                quality={95}
                sizes="(max-width: 640px) 90vw, 576px"
                className="cv-preview__image"
              />
            </div>

            <div className="cv-actions">
              <a
                href="/Nishant_Sharma_Resume.png"
                download="Nishant_Sharma_Resume.png"
                className="cv-actions__download"
              >
                <FaDownload aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <Link href="/#contact" className="cv-actions__contact">
                <svg
                  width="18"
                  height="18"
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
                <span>Contact Me</span>
              </Link>
            </div>

            <p className="cv-download-note">
              <span aria-hidden="true" />
              High-resolution CV ready for download
            </p>

            <div className="cv-stats">
              <div className="cv-stats__item">
                <strong>2+</strong>
                <span>Years Exp.</span>
              </div>

              <div className="cv-stats__item">
                <strong>3+</strong>
                <span>Projects</span>
              </div>

              <div className="cv-stats__item">
                <strong>MERN</strong>
                <span>Stack</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="cv-footer">
        <div className="cv-footer__inner">
          <p>
            &copy; 2026 Nishant Sharma. All Rights Reserved{" "}
            <FaHeart className="cv-footer__heart" aria-label="love" />
          </p>
        </div>
      </footer>
    </main>
  );
}