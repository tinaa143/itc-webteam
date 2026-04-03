import "./Team.css";
import { cabinetMembers, clubLeadership } from "../data/teamContent";

const featuredManagerCount = clubLeadership.reduce(
  (total, club) => total + club.managers.length,
  0
);

const teamSnapshot = [
  {
    value: cabinetMembers.length,
    label: "Institute cabinet",
    detail: "Core council members featured from the institute-level ITC team.",
  },
  {
    value: clubLeadership.length,
    label: "ITC bodies",
    detail: "Clubs and communities featured from across the wider ITC ecosystem.",
  },
  {
    value: featuredManagerCount,
    label: "Featured managers",
    detail: "Named student leads highlighted from the featured club ecosystem.",
  },
];

const SectionHeader = ({ kicker, title, description }) => (
  <div className="team-section-heading">
    <h2 className="team-kicker">{kicker}</h2>
    <h3>{title}</h3>
    {description ? <p>{description}</p> : null}
  </div>
);

const StatCard = ({ value, label, detail }) => (
  <article className="team-stat-card">
    <span className="team-stat-label">{label}</span>
    <strong>{value}</strong>
    <p>{detail}</p>
  </article>
);

const CabinetCard = ({ name, role, email, note }) => (
  <article className="team-card">
    <div className="team-avatar" aria-hidden="true" />
    <div className="team-card-content">
      <p className="team-role-label">Cabinet</p>
      <h3>{name}</h3>
      <p className="team-role">{role}</p>
      <p>{note}</p>
      <a href={`mailto:${email}`}>{email}</a>
    </div>
  </article>
);

const Team = () => {
  return (
    <div className="team-page">
      <section className="team-hero">
        <div className="team-hero-panel">
          <h1>Meet The Team</h1>
          <p className="team-hero-copy">
            ITC runs through a network of student leaders who shape the
            institute's technical culture, support student ideas, and keep clubs
            and communities active across the year.
          </p>

          <div className="team-stat-row">
            {teamSnapshot.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>

        
        </div>
      </section>

      <section className="team-section">
        <SectionHeader
          kicker="ITC Cabinet"
          title="Leadership steering ITC at the institute level."
        />

        <div className="team-cabinet-grid">
          {cabinetMembers.map((member) => (
            <CabinetCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="team-section">
        <SectionHeader
          kicker="ITC Clubs"
          title="Clubs and communities across the ITC technical ecosystem."
        />

        <div className="team-club-grid">
          {clubLeadership.map((club) => (
            <article className="team-club-card" key={club.club}>
              <span className="team-club-tag">{club.tag}</span>
              <h3>
                <a
                  className="team-club-link"
                  href={club.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  {club.club}
                </a>
              </h3>
              <p className="team-club-description">{club.description}</p>

              {club.managers.length ? (
                <div className="team-manager-grid">
                  {club.managers.map((manager) => (
                    <div className="team-manager-card" key={manager}>
                      <div className="team-manager-avatar" aria-hidden="true" />
                      <div>
                        <strong>{manager}</strong>
                        <p>Manager</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="team-cta-section">
        <div className="team-cta-card">
          <p className="team-kicker">Leadership In Motion</p>
          <h2 className="team-cta-title">
            Behind every event, project, and initiative is a student team making it happen.
          </h2>
          <p>
            From institute-level coordination to club-level execution, ITC is
            powered by students who organize opportunities, guide communities,
            and keep technical culture moving forward.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Team;
