import ParticleField from './ParticleField';
import './Background.css';

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <span className="bg__blob bg__blob--1" />
      <span className="bg__blob bg__blob--2" />
      <span className="bg__blob bg__blob--3" />
      <div className="bg__grid" />
      <ParticleField />
    </div>
  );
}
