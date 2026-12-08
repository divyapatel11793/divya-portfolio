import { resume } from '../data/resume';
import Section from './Section';
import './Recognition.css';

export default function Recognition() {
  return (
    <Section
      id="education"
      label="05 — Education and awards"
      title="Learning and recognition."
    >
      <div className="recognition__grid">
        <article className="recognition__card">
          <h3 className="recognition__heading">Education</h3>
          <p className="recognition__main">{resume.education.degree}</p>
          <p className="recognition__sub">{resume.education.school}</p>
          <p className="recognition__year">{resume.education.year}</p>
        </article>

        <article className="recognition__card">
          <h3 className="recognition__heading">Awards</h3>
          <ul className="recognition__awards">
            {resume.awards.map((award) => (
              <li key={`${award.title}-${award.year}`}>
                <span>{award.title}</span>
                <span className="recognition__year">{award.year}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
