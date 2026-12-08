import { resume } from '../data/resume';
import Section from './Section';
import './Skills.css';

export default function Skills() {
  return (
    <Section
      id="skills"
      label="02 — Skills"
      title="The tools I use to ship polished front ends."
    >
      <div className="skills__grid">
        {resume.skills.map((group) => (
          <article key={group.title} className="skills__card">
            <h3 className="skills__group">{group.title}</h3>
            <ul className="skills__chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
