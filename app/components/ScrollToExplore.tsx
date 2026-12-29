type ScrollToExploreProps = {
  href: string;
  label?: string;
};

export default function ScrollToExplore({
  href,
  label = "Scroll to Explore",
}: ScrollToExploreProps) {
  return (
    <a className="explore-scroll" href={href}>
      <span className="explore-scroll__label">{label}</span>

      <span className="explore-scroll__mouse" aria-hidden="true">
        <span className="explore-scroll__wheel" />
      </span>

      <span className="explore-scroll__chevrons" aria-hidden="true">
        <span />
        <span />
      </span>
    </a>
  );
}