import { resume } from '../data/resume';
import './Hero.css';

export default function Hero() {
  const [first, ...rest] = resume.name.split(' ');

  return (
    <section className="hero" id="top">
      <div className="hero__text">
        {/* <p className="hero__eyebrow">{resume.location} · Open to opportunities</p> */}
        <h1 className="hero__name">
          {first}
          <br />
          {rest.join(' ')}
          <span>.</span>
        </h1>
        <p className="hero__role">{resume.role}</p>
        <p className="hero__tagline">
          {resume.yearsOfExperience} years building fast, accessible, responsive
          interfaces with React, Next.js, TypeScript and Sitecore.
        </p>
        <p className="hero__eyebrow">{resume.location}</p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#contact">
            Contact me
          </a>
          <a
            className="btn btn--outline"
            href="/Divya Patel - Senior Front-End Developer.pdf"
            target="_blank"
          >
            Download resume
          </a>
        </div>
      </div>

      <div className="hero__photo">
        <img
          src="/divya_patel.webp"
          alt="Portrait of Divya Patel"
          width={543}
          height={724}
        />
      </div>
    </section>
  );
}
