import "./Events.css";
import {
  archiveEvents,
  eventHighlights,
  eventStats,
  upcomingPrograms,
} from "../data/eventsContent";

const SectionHeader = ({ kicker, title, description }) => (
  <div className="events-section-heading">
    <p className="events-kicker">{kicker}</p>
    <h2>{title}</h2>
    {description ? <p className="events-section-description">{description}</p> : null}
  </div>
);

const StatCard = ({ value, label }) => (
  <article className="events-stat-card">
    <strong>{value}</strong>
    <span>{label}</span>
  </article>
);

const EventCard = ({ title, body, meta, tag, emphasized = false }) => (
  <article className={`events-card ${emphasized ? "events-card-emphasis" : ""}`}>
    {tag ? <span className="events-chip">{tag}</span> : null}
    <h3>{title}</h3>
    <p>{body}</p>
    <small>{meta}</small>
  </article>
);

const HighlightCard = ({ title, body, meta }) => (
  <article className="events-highlight-card">
    <p className="events-highlight-meta">{meta}</p>
    <h3>{title}</h3>
    <p>{body}</p>
  </article>
);

const Events = () => {
  return (
    <div className="events-page">
      <section className="events-hero">
        <div className="events-hero-panel">
          <p className="events-kicker events-hero-kicker">Events</p>
          <h1 className="events-hero-title">Where student tech turns into action.</h1>
          <p className="events-hero-copy">
            The ITC ecosystem runs on workshops, flagship competitions, project
            programs, talk series, and community-led experiences. Across clubs,
            teams, and communities, students get opportunities to learn, build,
            compete, and participate throughout the year.
          </p>

          <div className="events-stat-row">
            {eventStats.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="events-section">
        <SectionHeader
          kicker="Upcoming"
          title="Recurring programs students can look forward to."
          description="These are flagship or recurring experiences drawn from official ITC body pages. They represent the kind of events that regularly shape the student technical calendar."
        />

        <div className="events-grid">
          {upcomingPrograms.map((event) => (
            <EventCard key={event.title} {...event} emphasized />
          ))}
        </div>
      </section>

      <section className="events-section">
        <SectionHeader
          kicker="Past Events"
          title="Archive highlights from the ITC ecosystem."
          description="Official event archives already show the range of experiences ITC bodies organize, from beginner-friendly introductions to deeper technical workshops and long-form coding programs."
        />

        <div className="events-grid">
          {archiveEvents.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </div>
      </section>

      <section className="events-section">
        <SectionHeader
          kicker="Recent Highlights"
          title="Moments that show the scale of ITC participation."
        />

        <div className="events-highlight-grid">
          {eventHighlights.map((item) => (
            <HighlightCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="events-cta-section">
        <div className="events-cta-card">
          <p className="events-kicker">Be Part Of It</p>
          <h2>From your first workshop to your biggest project, ITC has a place for you.</h2>
          <p className="events-cta-copy">
            Whether you are looking for a beginner-friendly event, a technical
            challenge, or a student community to grow with, the ITC calendar is
            built to help you start and keep going.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Events;
