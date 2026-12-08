import { resume } from '../data/resume';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {resume.name}
      </p>
      <p>Built with React and TypeScript</p>
    </footer>
  );
}
