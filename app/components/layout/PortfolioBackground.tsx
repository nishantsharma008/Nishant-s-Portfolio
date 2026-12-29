export default function PortfolioBackground() {
  return (
    <div className="portfolio-background" aria-hidden="true">
      <div className="portfolio-background__image" style={{ backgroundImage: 'url("/Stargazer%20Coding.png")', filter: "brightness(0.5) contrast(1.1)" }} />
      <div className="portfolio-background__glow portfolio-background__glow--one" />
      <div className="portfolio-background__glow portfolio-background__glow--two" />
      <div className="portfolio-background__overlay" />
    </div>
  );
}