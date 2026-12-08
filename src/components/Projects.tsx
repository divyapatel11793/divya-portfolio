import { resume } from '../data/resume';
import Section from './Section';
import './Projects.css';

function getDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, '');
}

export default function Projects() {
  return (
    <Section
      id="projects"
      label="04 — Projects"
      title="Live sites I've worked on."
    >
      <ul className="projects__list">
        {resume.projects.map((project, index) => (
          <li key={project.name}>
            <a
              className="projects__link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="projects__index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="projects__name">{project.name}</span>
              <span className="projects__domain">{getDomain(project.url)}</span>
              <span className="projects__arrow" aria-hidden="true">
                ↗
              </span>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}