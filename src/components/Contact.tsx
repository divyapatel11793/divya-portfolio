import { resume } from '../data/resume';
import Section from './Section';
import './Contact.css';

export default function Contact() {
    const phoneLink = `tel:${resume.phone.replace(/[\s-]/g, '')}`;

  return (
    <Section
      id="contact"
      label="06 — Contact"
      title="Let's build something great together."
    >
      <a className="contact__email" href={`mailto:${resume.email}`}>
        {resume.email}
      </a>

      <p className="contact__meta">
        {resume.location} ·{' '}
        <a href={phoneLink}>{resume.phone}</a>
      </p>

      <div className="contact__actions">
        <a
          className="btn btn--solid"
          href={resume.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="btn btn--outline"
          href={resume.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </Section>
  );
}