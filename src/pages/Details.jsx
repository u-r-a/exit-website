import { Link } from 'react-router-dom'
import './Details.css'

export default function Details() {
  return (
    <div className="details-page">
      <p className="page-eyebrow">Contest Information</p>
      <h1 className="page-title">Contest Details</h1>

      <section className="details-section">
        <h2>Format</h2>
        <p>
          EXIT consists of two rounds: an <strong>individual round</strong> and a{' '}
          <strong>team round</strong>. Participants may compete online or in person at
          Phillips Exeter Academy.
        </p>
      </section>

      <section className="details-section">
        <h2>Individual round</h2>
        <p>
          Each contestant works alone on a set of problems. Problems range in difficulty
          from introductory to challenging, covering topics in algorithms, data structures,
          and mathematical reasoning.
        </p>
      </section>

      <section className="details-section">
        <h2>Team round</h2>
        <p>
          Teams of up to 4 members collaborate on a set of problems. Communication and
          strategy matter as much as coding skill.
        </p>
      </section>

      <section className="details-section">
        <h2>Eligibility</h2>
        <p>
          Open to all middle school and high school students. No prior competitive
          programming experience is required.
        </p>
      </section>

      <section className="details-section">
        <h2>Scoring</h2>
        <p>
          Problems are scored based on correctness. Partial credit may be awarded.
          Individual and team scores are combined for overall standings.
        </p>
      </section>

      <section className="details-section">
        <h2>Prizes</h2>
        <p>
          Top individuals and teams will receive awards. Details on prizes will be
          announced closer to the event.
        </p>
      </section>

      <section className="details-section">
        <h2>Contact</h2>
        <p>
          For questions, email{' '}
          <a href="mailto:exeterecc@gmail.com">exeterecc@gmail.com</a> or use the
          social links in the site footer.
        </p>
      </section>
    </div>
  )
}
