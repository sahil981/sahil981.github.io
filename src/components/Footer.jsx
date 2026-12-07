import { GitHubIcon, LinkedInIcon, QuoraIcon, XIcon } from './Icons';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>&copy; {new Date().getFullYear()} {profile.name}</span>
      <div className="social-links" aria-label="Social links">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GitHubIcon size={18} />
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
        <a href={profile.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
          <XIcon />
        </a>
        <a href={profile.socials.quora} target="_blank" rel="noopener noreferrer" aria-label="Quora">
          <QuoraIcon />
        </a>
      </div>
    </footer>
  );
}
