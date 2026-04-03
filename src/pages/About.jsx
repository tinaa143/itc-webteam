import "./About.css";
import {
  aboutActivities,
  aboutEcosystem,
  aboutGoals,
  aboutHighlights,
} from "../data/aboutContent";

const SectionHeader = ({ kicker, title }) => (
  <div className="about-section-heading">
    <p className="about-page-kicker">{kicker}</p>
    <h2>{title}</h2>
  </div>
);

const StatCard = ({ value, label }) => (
  <article className="about-stat-card">
    <strong>{value}</strong>
    <span>{label}</span>
  </article>
);

const InfoCard = ({ title, text }) => (
  <article className="about-info-card">
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero-section">
        <div className="about-hero-panel">
          <h2 className="about-page-kicker about-hero-kicker">About ITC</h2>
          <h3 className="about-hero-title">
            Shaping the technical culture of IIT Bombay.
          </h3>
          <p className="about-hero-copy">
            The Institute Technical Council is at the forefront of nurturing
            student innovation, technical skills, and leadership at IIT Bombay.
            It provides students with the guidance, ecosystem, and opportunities
            needed to turn ideas into real projects, events, and long-term impact.
          </p>

          <div className="about-stat-grid">
            {aboutHighlights.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="about-mission-section">
        <SectionHeader
          kicker="Mission"
          title="Helping student ideas grow into technical impact."
        />

        <div className="about-mission-grid">
          <article className="about-feature-card about-feature-card-primary">
            <h3>What ITC stands for</h3>
            <p>
              ITC exists to make student tech at IIT Bombay more ambitious,
              collaborative, and accessible. It acts as the bridge between
              curiosity and execution by supporting technical bodies, enabling
              initiatives, and creating a culture where students can explore,
              build, and lead.
            </p>
          </article>

          <article className="about-feature-card">
            <h3>Why it matters</h3>
            <p>
              Student tech is one of the key pillars of IIT Bombay. By
              strengthening clubs, projects, competitions, and communities, ITC
              helps sustain a campus environment where innovation is visible,
              shared, and continuously evolving.
            </p>
          </article>
        </div>
      </section>

      <section className="about-goals-section">
        <SectionHeader
          kicker="Goals"
          title="What the council aims to do across the institute."
        />

        <div className="about-card-grid">
          {aboutGoals.map((goal) => (
            <InfoCard key={goal.title} {...goal} />
          ))}
        </div>
      </section>

      <section className="about-activities-section">
        <SectionHeader
          kicker="Activities"
          title="How ITC supports learning, building, and participation."
        />

        <div className="about-card-grid">
          {aboutActivities.map((activity) => (
            <InfoCard key={activity.title} {...activity} />
          ))}
        </div>
      </section>

      <section className="about-ecosystem-section">
        <SectionHeader
          kicker="Our Ecosystem"
          title="One council, many technical pathways."
        />

        <div className="about-card-grid about-card-grid-three">
          {aboutEcosystem.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="about-join-section">
        <div className="about-join-card">
          <p className="about-page-kicker">Get Involved</p>
          <h2>There is no single door into ITC, and that is the point.</h2>
          <p>
            Students can begin by participating in club events, workshops, and
            institute activities. Council recruitments happen yearly, while
            technical teams often recruit through their own cycles, making ITC
            an ecosystem you can enter through interest, initiative, and
            participation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
