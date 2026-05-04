import { Link } from 'react-router-dom'
import './About.css'

const directors = [
  'Aaryan Patel',
  'Gavin Zhao',
  'Aaditya Bilakanti',
  'Chris Spencer',
  'Ura Shi',
]

export default function About() {
  return (
    <div className="about-page">
      <p className="page-eyebrow">Phillips Exeter Academy</p>
      <h1 className="page-title">About EXIT</h1>
      <p className="about-intro">
        EXIT is the Exeter Informatics Tournament&mdash;a competitive programming event
        run by the <strong>Exeter Computing Club</strong>. We care about clear rules, fair
        judging, and a contest day that feels organized and welcoming for every team.
      </p>

      <section className="about-section">
        <h2>The club behind the contest</h2>
        <p>
          The Exeter Computing Club is PEA&apos;s hub for CS: machine learning reading
          groups, USACO-style practice, weekend builds, and hackathon crews. Whether
          you&apos;re new to code or already shipping projects, there is a seat at the
          table.
        </p>
        <p>
          Club members also ship tools for campus&mdash;see Exeter Course Map for 450+
          courses, prerequisites, and planning paths through the curriculum.
        </p>
      </section>

      <section className="about-section">
        <h2>Tournament directors</h2>
        <p>
          Organizing EXIT October 7, 2026. For questions, see the{' '}
          <Link to="/info">Contest details</Link> page or the site footer.
        </p>
        <div className="directors-grid">
          {directors.map((name) => (
            <div className="director-card" key={name}>
              <strong className="director-name">{name}</strong>
              <span className="director-role">Tournament Director</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
