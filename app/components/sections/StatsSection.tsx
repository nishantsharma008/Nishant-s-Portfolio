import {
  Briefcase,
  Certificate,
  Code,
  Users,
} from "@phosphor-icons/react/dist/ssr";
import ScrollToExplore from "../ScrollToExplore";

const stats = [
  {
    value: "3+",
    label: "Projects Completed",
    icon: Code,
    accent: "cyan",
  },
  {
    value: "2+",
    label: "Years Experience",
    icon: Briefcase,
    accent: "blue",
  },
  {
    value: "0+",
    label: "Clients — Coming Soon",
    icon: Users,
    accent: "purple",
  },
  {
    value: "5+",
    label: "Certifications",
    icon: Certificate,
    accent: "green",
  },
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      className="stats stats--premium"
      aria-label="Portfolio highlights"
    >
      <div className="stats__grid">
        {stats.map(({ value, label, icon: Icon, accent }) => (
          <div className={`stats__card stats__card--${accent}`} key={label}>
            <div className="stats__icon" aria-hidden="true">
              <Icon size={25} weight="duotone" />
            </div>

            <div className="stats__content">
              <p className="stats__value">{value}</p>
              <p className="stats__label">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <ScrollToExplore href="#about" />
    </section>
  );
}