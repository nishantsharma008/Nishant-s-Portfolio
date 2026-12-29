"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollToExplore from "../ScrollToExplore";
import {

  ArrowRight,
  ArrowUpRight,
  Code,
  GithubLogo,
  HandWaving,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";

export default function HeroSection() {
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = heroRef.current;
    if (!hero) return;

    const content = hero.querySelector<HTMLElement>(".hero__content");
    const visual = hero.querySelector<HTMLElement>(".hero__visual");
    const animations: Animation[] = [];

    if (content) {
      animations.push(
        content.animate(
          [
            { opacity: 0, translate: "0 22px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 800, easing: "ease-out" }
        )
      );
    }

    if (visual) {
      animations.push(
        visual.animate(
          [
            { opacity: 0, scale: "0.97" },
            { opacity: 1, scale: "1" },
          ],
          { duration: 900, delay: 100, easing: "ease-out", fill: "backwards" }
        )
      );
    }

    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero">
      <div className="hero__content">
        <p className="hero__availability">
          <span aria-hidden="true" />
          Available to learn and collaborate
        </p>

        <p className="hero__eyebrow">
          <span className="hero__greeting-icon" aria-hidden="true">
            <HandWaving size={21} weight="duotone" />
          </span>
          Hey, I&apos;m
        </p>

        <h1>
          Nishant <span>Sharma.</span>
        </h1>

        <h2>Full Stack Developer &amp; Problem Solver</h2>

        <p className="hero__description">
          I build fast, accessible and responsive digital experiences that turn
          ideas into real products.
        </p>

        <div className="hero__button-row">
          <div className="hero__actions">
            <a className="hero__primary" href="#projects">
              View my work
              <ArrowUpRight size={19} weight="bold" aria-hidden="true" />
            </a>

            <a className="hero__secondary" href="#contact">
              Let&apos;s talk
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__socials" aria-label="Social profiles">
            <a href="https://github.com/nishantsharma008" aria-label="GitHub">
              <GithubLogo size={21} weight="fill" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/nishantsharma066/"
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={21} weight="fill" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href="https://instagram.com/_nishant._sharma"
              aria-label="Instagram"
            >
              <InstagramLogo size={21} aria-hidden="true" />
              <span>Instagram</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__avatar-stage">
          <div className="hero__avatar-backdrop" aria-hidden="true" />
          <div className="hero__avatar-ring" aria-hidden="true" />

          <div className="hero__avatar-frame">
            <Image
              src="/avatar.png"
              alt="Portrait of Nishant Sharma"
              fill
              sizes="(min-width: 1280px) 350px, (min-width: 768px) 36vw, 80vw"
              className="hero__avatar-image"
              priority
            />

            <button
              type="button"
              className={`hero-welcome-trigger${welcomeOpen ? " is-open" : ""}`}
              aria-expanded={welcomeOpen}
              aria-controls="hero-welcome-message"
              aria-label={
                welcomeOpen
                  ? "Close welcome message"
                  : "Open welcome message"
              }
              onClick={() => setWelcomeOpen((open) => !open)}
            >
              <span className="hero-welcome-trigger__hint" aria-hidden="true">
                <HandWaving size={17} weight="duotone" />
                Say hello
              </span>
            </button>
          </div>

              <span
                id="hero-welcome-message"
                className="hero-welcome"
              >
                <span className="hero-welcome__eyebrow">
                  <span className="hero-welcome__dot" aria-hidden="true" />
                  A LITTLE HELLO
                </span>

                <span className="hero-welcome__title">
                  Hey, welcome! <span aria-hidden="true">👋</span>
                </span>

                <span className="hero-welcome__text">Glad you&apos;re here! Explore my work and get in touch for projects or freelance collaborations.</span>

                <span className="hero-welcome__footer">
                  Glad you&apos;re here <span aria-hidden="true">✦</span>
                </span>
              </span>

          <div className="hero__avatar-badge">
            <Code size={19} weight="bold" aria-hidden="true" />
            <span>Building with purpose</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <ScrollToExplore href="#about" label="Explore my journey" />
      </div>
    </section>
  );
}