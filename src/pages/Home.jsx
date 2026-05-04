import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="landing">
      <div className="landing-hero">
        <p className="landing-eyebrow">EXIT 2026</p>
        <h1 className="landing-name">Exeter Informatics Tournament</h1>
        <p className="landing-club">Exeter Computing Club</p>
        <div className="landing-meta-block" aria-label="Event date and format">
          <p className="landing-when">
            October 7, 2026 &middot; <strong>Online and in person</strong>
          </p>
          <p className="landing-where">Phillips Exeter Academy</p>
        </div>
        <p className="landing-hook">
          One day of problems, teamwork,
          <br />
          and momentum&mdash;built for curious
          <br />
          coders who like a real challenge.
        </p>
        <p className="landing-lead">
          Middle and high school students compete in an individual round and
          a team round, online or on campus, run by students at Phillips Exeter
          Academy.
        </p>
      </div>
      <div className="landing-actions">
        <Link className="link-button link-button-primary" to="/register">
          Register
        </Link>
        <Link className="link-button link-button-quiet" to="/info">
          How it works
        </Link>
      </div>
      <p className="landing-contact">
        Questions? Contact information is on the{' '}
        <Link to="/info">Contest details</Link> page and in the site footer.
      </p>
    </div>
  )
}
