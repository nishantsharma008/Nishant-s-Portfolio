"use client";

import Image from "next/image";
import ScrollToExplore from "../ScrollToExplore";
import {
  ArrowUpRight,
  Brain,
  CloudSun,
  FilmSlate,
  ForkKnife,
  RocketLaunch,
  Sparkle,
} from "@phosphor-icons/react";

const projects = [
  {
    number: "01",
    title: "Smart AI Career Advisor",
    description:
      "A powered Platform that suggest career path based on skills and interest",
    image:
      "https://z-cdn-media.chatglm.cn/files/d058ecae-5b5e-4c20-b144-e1f2c4d9246a.png?auth_key=1878085922-0480a379e0264b71b049cd16268c13ef-0-f69a7dc7c67f47874ac65fae33d99934",
    tags: ["Node.js", "AI", "SQL"],
    link: "https://Smart-Career-Automation.vercel.app",
    category: "AI EXPERIENCE",
    color: "purple",
    Icon: Brain,
  },
  {
    number: "02",
    title: "Weather Forecast",
    description:
      "Real-time weather Web App with location-based forecasts and Quick Updates",
    image: "/wew.png",
    tags: ["Next.js", "Weather API", "Live Updates"],
    link: "https://ns-weather.vercel.app/",
    category: "WEATHER APP",
    color: "green",
    Icon: CloudSun,
  },
  {
    number: "03",
    title: "Nishant's Cinema",
    description:
      "Watch More. Wait Less. High-quality movies and TV shows, instantly available whenever you want.",
    image: "/cinema.png",
    tags: ["Next.js", "TMDB API", "Live Fetch", "Fast Player"],
    link: "https://nishant-cinema.pages.dev/",
    category: "ENTERTAINMENT",
    color: "orange",
    Icon: FilmSlate,
  },
  {
    number: "04",
    title: "Cheat Meal Finder",
    description:
      "Discover delicious cheat meal ideas whenever a craving hits.",
    image: "/Cheat-Meal-Finder.jpeg",
    tags: ["Next.js", "PostgreSQL", "Fast APIs"],
    link: "https://Cheat-Meal-Finder.vercel.app",
    category: "FOOD DISCOVERY",
    color: "rose",
    Icon: ForkKnife,
  },
] as const;

function ProjectWave({ row }: { row: "first" | "second" }) {
  const gradientId = `future-project-wave-gradient-${row}`;

  return (
    <div
      className={`future-projects__wave future-projects__wave--${row}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 100"
        preserveAspectRatio="none"
        className="future-projects__wave-svg"
      >
        <defs>
          <linearGradient id={gradientId}>
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>

        <path
          className="future-projects__wave-glow"
          d="M 12 66 Q 160 4 308 66"
          stroke={`url(#${gradientId})`}
        />
        <path
          className="future-projects__wave-path"
          d="M 12 66 Q 160 4 308 66"
          stroke={`url(#${gradientId})`}
        />

        <circle
          className="future-projects__wave-end future-projects__wave-end--start"
          cx="12"
          cy="66"
          r="5"
        />
        <circle
          className="future-projects__wave-end future-projects__wave-end--end"
          cx="308"
          cy="66"
          r="5"
        />
      </svg>

      <span className="future-projects__particle future-projects__particle--one" />
      <span className="future-projects__particle future-projects__particle--two" />
      <span className="future-projects__particle future-projects__particle--three" />


    </div>
  );
}

export default function ProjectsSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="future-projects relative z-10 mx-auto max-w-6xl px-6 py-24"
      aria-labelledby="future-projects-heading"
    >
      <div className="future-projects__header">
        <div className="future-projects__eyebrow">
          <RocketLaunch size={19} weight="bold" aria-hidden="true" />
          <span>MY WORK</span>
        </div>

        <h2 id="future-projects-heading" className="future-projects__title">
          Featured <span>Project</span>
        </h2>

        <p className="future-projects__intro">
          My flagship AI-powered career guidance platform.
          <br />
          Helping users discover their perfect career path.
        </p>

        <div className="future-projects__header-detail" aria-hidden="true">
          <span />
          <Sparkle size={15} weight="fill" />
          <span>BUILT WITH CURIOSITY</span>
        </div>
      </div>

      <div className="future-projects__grid">
        <ProjectWave row="first" />
        <ProjectWave row="second" />

        {projects.map((project) => {
          const Icon = project.Icon;

          return (
            <article
              key={project.number}
              className={`future-project-card future-project-card--${project.color}`}
            >
              <div className="future-project-card__image">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  unoptimized
                  className="future-project-card__image-element"
                />

                <div className="future-project-card__image-overlay" />

                <div className="future-project-card__image-top">
                  <span className="future-project-card__number">
                    PROJECT / {project.number}
                  </span>

                  <span
                    className="future-project-card__lights"
                    aria-hidden="true"
                  >
                    <i />
                    <i />
                    <i />
                  </span>
                </div>

                <div className="future-project-card__image-bottom">
                  <span className="future-project-card__category">
                    {project.category}
                  </span>
                  <span className="future-project-card__image-line" />
                </div>
              </div>

              <div className="future-project-card__body">
                <div className="future-project-card__heading">
                  <div className="future-project-card__icon" aria-hidden="true">
                    <Icon size={25} weight="duotone" />
                  </div>

                  <div>
                    <span className="future-project-card__label">
                      FEATURED WORK
                    </span>
                    <h3>{project.title}</h3>
                  </div>
                </div>

                <p className="future-project-card__description">
                  {project.description}
                </p>

                <div
                  className="future-project-card__tags"
                  aria-label="Technologies"
                >
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="future-project-card__footer">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="future-project-card__link"
                    aria-label={`View ${project.title} (opens in a new tab)`}
                  >
                    View Project
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </a>

                  <span
                    className="future-project-card__footer-mark"
                    aria-hidden="true"
                  >
                    // {project.number}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="future-projects__actions">
        <button
          type="button"
          onClick={scrollToProjects}
          className="future-projects__all"
        >
          
          <span>View All Projects</span>
          <RocketLaunch
            className="future-projects__all-rocket"
            size={23}
            weight="duotone"
            aria-hidden="true"
          />
        </button>

        <ScrollToExplore href="#experience" />
      </div>
    </section>
  );
}