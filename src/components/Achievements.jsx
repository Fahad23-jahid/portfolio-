const achievements = [
  {
    title: "2nd Runner-Up",
    competition: "EcoVision Ideathon",
    organizer: "Metropolitan University",
  },
  {
    title: "Top 10 Team",
    competition: "National Ideathon Competition",
    organizer: "CSE Society, Metropolitan University",
  },
  {
    title: "Ranked 14th of 81 Teams",
    competition: "IMUPC",
    organizer: "CSE Society, Metropolitan University",
  },
  {
    title: "Ranked 13th of 81 Teams",
    competition: "IMUJPC",
    organizer: "Software Innovation Forum, Metropolitan University",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <span className="section-kicker">04 / Achievements</span>
        <h2 className="section-heading">Competitive milestones.</h2>
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.competition}>
              <div className="achievement-mark" aria-hidden="true">
                ★
              </div>
              <div>
                <span className="achievement-title">{achievement.title}</span>
                <h3>{achievement.competition}</h3>
                <p>{achievement.organizer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
