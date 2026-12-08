import { resume } from '../data/resume';
import Section from './Section';
import './About.css';

const stats = [
  { value: resume.yearsOfExperience, label: 'Years of experience' },
  { value: resume.experience.length, label: 'Companies' },
  { value: resume.projects.length, label: 'Global brand sites' },
];

export default function About() {
  return (
    <Section
      id="about"
      label="01 — About"
      title="Interfaces that are fast, accessible and built to last."
    >
      <p className="about__summary">{resume.summary}</p>

      <ul className="about__stats">
        {stats.map((stat) => (
          <li key={stat.label} className="about__stat">
            <span className="about__value">{stat.value}</span>
            <span className="about__caption">{stat.label}</span>
          </li>
        ))}
      </ul>

      <h3 className="about__subtitle">Core practices</h3>
      <ul className="about__practices">
        {resume.practices.map((practice) => (
          <li key={practice}>{practice}</li>
        ))}
      </ul>
    </Section>
  );
}
