import type { ReactNode } from 'react';
import './Section.css';

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, label, title, children }: SectionProps) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`} data-reveal>
      <p className="section__label">{label}</p>
      <h2 className="section__title" id={`${id}-title`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
