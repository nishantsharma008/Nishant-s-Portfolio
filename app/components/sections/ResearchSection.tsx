import {
  HiOutlineAcademicCap,
  HiOutlineArrowDownTray,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineChartBar,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineDocumentChartBar,
  HiOutlineDocumentText,
  HiOutlineGlobeAlt,
  HiOutlineMagnifyingGlass,
  HiOutlineSparkles,
  HiOutlineTag,
  HiOutlineUser,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import ScrollToExplore from "../ScrollToExplore";

const paperUrl =
  "/The_Convergence_of_AI_and_Network_Marketing_A_Framework_for_Intelligent_Growth.pdf";

const keywords = [
  { label: "Artificial Intelligence", icon: HiOutlineCpuChip },
  { label: "Machine Learning", icon: HiOutlineCircleStack },
  { label: "Network Marketing", icon: HiOutlineGlobeAlt },
  { label: "Growth Prediction", icon: HiOutlineChartBar },
  { label: "Sales Analysis", icon: HiOutlineDocumentChartBar },
  { label: "Anomaly Detection", icon: HiOutlineMagnifyingGlass },
];

const focusAreas = [
  {
    number: "01",
    title: "Predicting Growth",
    description:
      "Exploring how machine learning can support forecasting and informed growth strategies.",
    icon: HiOutlineChartBar,
    accent: "text-cyan-300",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/10",
  },
  {
    number: "02",
    title: "Understanding Sales",
    description:
      "Studying sales performance through data-driven analysis and meaningful patterns.",
    icon: HiOutlineDocumentChartBar,
    accent: "text-blue-300",
    border: "border-blue-400/20",
    background: "bg-blue-400/10",
  },
  {
    number: "03",
    title: "Detecting Anomalies",
    description:
      "Exploring ways to identify unusual patterns and potential errors in data.",
    icon: HiOutlineMagnifyingGlass,
    accent: "text-fuchsia-300",
    border: "border-fuchsia-400/20",
    background: "bg-fuchsia-400/10",
  },
];

export default function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-28 px-6 py-24"
    >
      {/* Section heading */}
      <div className="mb-12 md:mb-14">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2">
          <HiOutlineAcademicCap
            className="text-base text-cyan-300"
            aria-hidden="true"
          />
          <span className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            Research &amp; Innovation
          </span>
        </div>

        <h2
          id="research-heading"
          className="text-5xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          Research{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
            Paper
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">
          Exploring the intersection of artificial intelligence, data, and
          network marketing to envision more intelligent growth.
        </p>
      </div>

      {/* Main paper card */}
      <article className="relative overflow-hidden rounded-[30px] border border-cyan-400/20 bg-[#0a1121] shadow-[0_30px_100px_rgba(2,6,23,0.55)] sm:rounded-[36px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-400/[0.09] via-transparent to-purple-500/[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
        />

        <div className="relative p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)] lg:gap-12">
            {/* Paper details */}
            <div className="min-w-0">
              <div className="research-paper-badges mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-cyan-200">
                  <HiOutlineDocumentText
                    className="text-base"
                    aria-hidden="true"
                  />
                  Research Paper
                </span>

                <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-2 text-xs font-semibold text-emerald-100">
                  <span
                    className="relative flex h-2.5 w-2.5"
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                  </span>
                  December 2025
                </span>
              </div>

              <h3 className="text-3xl font-black leading-[1.16] tracking-tight text-white sm:text-4xl xl:text-5xl">
                The Convergence of AI and Network Marketing:{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-300 bg-clip-text text-transparent">
                  A Framework for Intelligent Growth
                </span>
              </h3>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
                A proposed AI and machine learning framework that explores how
                data can support growth prediction, sales performance analysis,
                and anomaly detection in network marketing.
              </p>

              {/* People */}
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
                  <div className="mb-3 flex items-center gap-2 text-cyan-300">
                    <HiOutlineUser
                      className="text-lg"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-bold uppercase tracking-[0.18em]">
                      Featured Author
                    </p>
                  </div>

                  <p className="text-lg font-bold text-white">
                    Nishant Sharma{" "}
                    <span
                      aria-hidden="true"
                      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/15 align-middle text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3 w-3"
                      >
                        <path
                          d="M4 8.2l2.5 2.5L12 5.3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/[0.05] p-5">
                  <div className="mb-3 flex items-center gap-2 text-fuchsia-300">
                    <HiOutlineUserGroup
                      className="text-lg"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-bold uppercase tracking-[0.18em]">
                      Supervisors
                    </p>
                  </div>

                  <p className="text-base font-semibold leading-relaxed text-white">
                    Rajddeep Kaur{" "}
                    <span
                      aria-hidden="true"
                      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/15 align-middle text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3 w-3"
                      >
                        <path
                          d="M4 8.2l2.5 2.5L12 5.3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <br />
                    Anshika Raj{" "}
                    <span
                      aria-hidden="true"
                      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/15 align-middle text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.35)]"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3 w-3"
                      >
                        <path
                          d="M4 8.2l2.5 2.5L12 5.3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm text-gray-400">
                Full author list is available in the paper.
              </p>

              {/* Paper actions */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_12px_35px_rgba(34,211,238,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_45px_rgba(34,211,238,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
                >
                  <HiOutlineDocumentText
                    className="text-xl"
                    aria-hidden="true"
                  />
                  Read Research Paper
                  <HiOutlineArrowTopRightOnSquare
                    className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

                <a
                  href={paperUrl}
                  download="The_Convergence_of_AI_and_Network_Marketing_A_Framework_for_Intelligent_Growth.pdf"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-300/50 hover:bg-white/10 hover:shadow-[0_12px_35px_rgba(192,132,252,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-300 motion-reduce:transform-none"
                >
                  <HiOutlineArrowDownTray
                    className="text-xl text-fuchsia-300"
                    aria-hidden="true"
                  />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Focus panel */}
            <div className="relative rounded-[26px] border border-white/10 bg-[#080e1c]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
                    Research Focus
                  </p>

                  <h4 className="mt-2 text-2xl font-bold text-white">
                    Intelligent Growth
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    Three ideas explored in the proposed framework.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.14)]">
                  <HiOutlineSparkles
                    className="text-2xl"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <ul className="space-y-3">
                {focusAreas.map(
                  ({
                    number,
                    title,
                    description,
                    icon: Icon,
                    accent,
                    border,
                    background,
                  }) => (
                    <li
                      key={title}
                      className={`relative flex gap-4 rounded-2xl border ${border} bg-white/[0.035] p-4 transition-colors duration-300 hover:bg-white/[0.07]`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${border} ${background} ${accent}`}
                      >
                        <Icon className="text-xl" aria-hidden="true" />
                      </div>

                      <div className="min-w-0 pr-5">
                        <h5 className="font-bold text-white">{title}</h5>
                        <p className="mt-1 text-sm leading-relaxed text-gray-400">
                          {description}
                        </p>
                      </div>

                      <span
                        className="absolute right-4 top-4 text-xs font-bold text-white/20"
                        aria-hidden="true"
                      >
                        {number}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Keywords */}
          <div className="mt-10 border-t border-white/10 pt-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-fuchsia-400/25 bg-fuchsia-400/10 text-fuchsia-300 shadow-[0_0_20px_rgba(192,132,252,0.12)]">
                <HiOutlineTag className="text-lg" aria-hidden="true" />
              </span>

              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
                Research Keywords
              </h4>
            </div>

            <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
              {keywords.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-2 text-[11px] font-medium leading-tight text-gray-300 transition-colors duration-300 hover:border-cyan-400/30 hover:text-cyan-200 sm:gap-2 sm:px-3.5 sm:text-sm"
                >
                  <Icon
                    className="shrink-0 text-base text-cyan-300"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <div className="mt-20 flex justify-center">
        <ScrollToExplore href="#certificates" />
      </div>
    </section>
  );
}