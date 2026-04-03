import "./Home.css";
import { homeHighlights } from "../data/homeContent";

const HighlightCard = ({ title, description }) => (
  <div className="about-highlight">
    <span>{title}</span>
    <p>{description}</p>
  </div>
);

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-top">WELCOME TO</h1>

          <h1 className="hero-title">INSTITUTE TECHNICAL COUNCIL</h1>

          <p className="hero-tagline">" Turning caffeine into code "</p>
        </div>

        <div className="scroll-indicator">&darr; Scroll to explore more</div>
      </section>

      <section className="about-section">
        <div className="about-shell">
          <div className="about-right about-right-centered">
            <p className="about-kicker">Student Tech at IIT Bombay</p>
            <h2>Built By Students. Driven By Innovation.</h2>

            <p>
              The Institute Technical Council powers the technical heartbeat of
              IIT Bombay. We bring together ambitious builders, thriving student
              communities, and bold ideas to shape what innovation looks like on
              campus.
            </p>

            <p>
              From initiatives and events to club ecosystems and innovation-driven
              opportunities, ITC turns curiosity into action and student energy
              into lasting impact.
            </p>

            <div className="about-highlights">
              {homeHighlights.map((highlight) => (
                <HighlightCard key={highlight.title} {...highlight} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
