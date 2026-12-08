import { resume } from '../data/resume';
import Section from './Section';
import './Experience.css';

export default function Experience() {
  return (
    <Section
      id="experience"
      label="03 — Experience"
      title="A career built one interface at a time."
    >
      <ol className="timeline">
        {resume.experience.map((job, index) => (
          <li
            key={`${job.company}-${job.start}`}
            className={`timeline__item${index === 0 ? ' timeline__item--current' : ''}`}
          >
            <p className="timeline__dates">
              {job.start} – {job.end}
            </p>

            <div className="timeline__card">
              <h3 className="timeline__role">{job.role}</h3>
              <p className="timeline__company">
                {job.company}
                {index === 0 && <span className="timeline__badge">Current</span>}
              </p>
              <ul className="timeline__bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
