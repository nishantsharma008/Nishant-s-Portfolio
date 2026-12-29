"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Certificate,
  Code,
  DotsThree,
  House,
  SquaresFour,
  User,
  X,
  EnvelopeSimple,
} from "@phosphor-icons/react";

const links = [
  { label: "Home", href: "/#home", icon: House },
  { label: "About", href: "/#about", icon: User },
  { label: "Skills", href: "/#skills", icon: Code },
  { label: "Projects", href: "/#projects", icon: SquaresFour },
  { label: "Experience", href: "/#experience", icon: Briefcase },
  { label: "Research", href: "/#research", icon: BookOpen },
  { label: "Certificates", href: "/#certificates", icon: Certificate },
  { label: "Contact", href: "/#contact", icon: EnvelopeSimple },
];

const mobileMainLinks = links.filter((link) =>
  ["Home", "About", "Projects", "Contact"].includes(link.label)
);

const mobileMoreLinks = links.filter((link) =>
  ["Skills", "Experience", "Research", "Certificates"].includes(link.label)
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="portfolio-header">
        <nav className="portfolio-nav" aria-label="Main navigation">
          <a
            className="portfolio-nav__brand"
            href="/#home"
            aria-label="Nishant Sharma — home"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/nishant-signature.png"
              alt=""
              width={1880}
              height={640}
              className="portfolio-nav__signature"
              priority
            />
          </a>

          <div className="portfolio-nav__links">
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <a className="portfolio-nav__cta" href="/#contact">
            Let&apos;s talk
            <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
          </a>
        </nav>
      </header>

      <div className="mobile-navigation">
        {menuOpen && (
          <nav
            id="mobile-more-navigation"
            className="mobile-navigation__more"
            aria-label="More navigation links"
          >
            <div className="mobile-navigation__more-heading">
              <span>Explore more</span>

              <button
                type="button"
                aria-label="Close more navigation"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {mobileMoreLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-navigation__more-label">
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </span>

                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>
        )}

        <nav className="mobile-navigation__bar" aria-label="Mobile navigation">
          {mobileMainLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}

          <button
            type="button"
            className={menuOpen ? "is-open" : ""}
            aria-label={
              menuOpen ? "Close more navigation" : "Open more navigation"
            }
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-more-navigation" : undefined}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <DotsThree size={24} weight="bold" aria-hidden="true" />
            )}

            <span>More</span>
          </button>
        </nav>
      </div>
    </>
  );
}